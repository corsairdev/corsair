// https://developer.cisco.com/meraki/api-v1/
export const routes = {
	'organizations.list': {
		path: '/organizations',
		method: 'GET',
		description: 'List the organizations that the user has privileges on.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.create': {
		path: '/organizations',
		method: 'POST',
		description: 'Create a new organization.',
		riskLevel: 'destructive',
		empty: false,
	},
	'devices.get': {
		path: '/devices/{serial}',
		method: 'GET',
		description:
			'Return a single device. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'devices.update': {
		path: '/devices/{serial}',
		method: 'PUT',
		description:
			'Update a device. Changing AP tags can enable or disable wireless networks. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.get': {
		path: '/networks/{networkId}',
		method: 'GET',
		description: 'Return a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.update': {
		path: '/networks/{networkId}',
		method: 'PUT',
		description:
			'Update a network. Tag changes can grant or revoke administrator access. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.delete': {
		path: '/networks/{networkId}',
		method: 'DELETE',
		description:
			'Delete a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.get': {
		path: '/organizations/{organizationId}',
		method: 'GET',
		description:
			'Return an organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.update': {
		path: '/organizations/{organizationId}',
		method: 'PUT',
		description:
			'Update an organization. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'devices.reboot': {
		path: '/devices/{serial}/reboot',
		method: 'POST',
		description: 'Reboot a device. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'devices.listClients': {
		path: '/devices/{serial}/clients',
		method: 'GET',
		description:
			'List the clients of a device, up to a maximum of a month ago. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'devices.listLldpCdp': {
		path: '/devices/{serial}/lldpCdp',
		method: 'GET',
		description:
			'List LLDP and CDP information for a device. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.bind': {
		path: '/networks/{networkId}/bind',
		method: 'POST',
		description:
			'Bind a network to a template. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.split': {
		path: '/networks/{networkId}/split',
		method: 'POST',
		description:
			'Split a combined network into individual networks for each type of device. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.listEvents': {
		path: '/networks/{networkId}/events',
		method: 'GET',
		description:
			'List the events for the network. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.unbind': {
		path: '/networks/{networkId}/unbind',
		method: 'POST',
		description:
			'Unbind a network from a template. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.listClients': {
		path: '/networks/{networkId}/clients',
		method: 'GET',
		description:
			'List the clients that have used this network in the timespan. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.getNetflow': {
		path: '/networks/{networkId}/netflow',
		method: 'GET',
		description:
			'Return the NetFlow traffic reporting settings for a network. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateNetflow': {
		path: '/networks/{networkId}/netflow',
		method: 'PUT',
		description:
			'Update the NetFlow traffic reporting settings for a network. OAuth needs dashboard:general:telemetry:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getTraffic': {
		path: '/networks/{networkId}/traffic',
		method: 'GET',
		description:
			'Return the traffic analysis data for this network. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.getSettings': {
		path: '/networks/{networkId}/settings',
		method: 'GET',
		description:
			'Return the settings for a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateSettings': {
		path: '/networks/{networkId}/settings',
		method: 'PUT',
		description:
			'Update the settings for a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.listVlanProfiles': {
		path: '/networks/{networkId}/vlanProfiles',
		method: 'GET',
		description:
			'List VLAN profiles for a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.createVlanProfile': {
		path: '/networks/{networkId}/vlanProfiles',
		method: 'POST',
		description:
			'Create a VLAN profile for a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'networks.listGroupPolicies': {
		path: '/networks/{networkId}/groupPolicies',
		method: 'GET',
		description:
			'List the group policies in a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.createGroupPolicy': {
		path: '/networks/{networkId}/groupPolicies',
		method: 'POST',
		description:
			'Create a group policy. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'devices.getManagementInterface': {
		path: '/devices/{serial}/managementInterface',
		method: 'GET',
		description:
			'Return the management interface settings for a device. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'devices.updateManagementInterface': {
		path: '/devices/{serial}/managementInterface',
		method: 'PUT',
		description:
			'Update the management interface settings for a device. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getTrafficAnalysis': {
		path: '/networks/{networkId}/trafficAnalysis',
		method: 'GET',
		description:
			'Return the traffic analysis settings for a network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateTrafficAnalysis': {
		path: '/networks/{networkId}/trafficAnalysis',
		method: 'PUT',
		description:
			'Update the traffic analysis settings for a network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.listBluetoothClients': {
		path: '/networks/{networkId}/bluetoothClients',
		method: 'GET',
		description:
			'List the Bluetooth clients seen by APs in this network. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.getFirmwareUpgrades': {
		path: '/networks/{networkId}/firmwareUpgrades',
		method: 'GET',
		description:
			'Get firmware upgrade information for a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateFirmwareUpgrades': {
		path: '/networks/{networkId}/firmwareUpgrades',
		method: 'PUT',
		description:
			'Update firmware upgrade information for a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.listAdmins': {
		path: '/organizations/{organizationId}/admins',
		method: 'GET',
		description:
			'List the dashboard administrators in this organization. OAuth needs dashboard:iam:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.createAdmin': {
		path: '/organizations/{organizationId}/admins',
		method: 'POST',
		description:
			'Create a new dashboard administrator. OAuth needs dashboard:iam:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'devices.getLossAndLatencyHistory': {
		path: '/devices/{serial}/lossAndLatencyHistory',
		method: 'GET',
		description:
			'Get the uplink loss percentage and latency in milliseconds, and goodput in kilobits per second for MX, MG and Z devices. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listDevices': {
		path: '/organizations/{organizationId}/devices',
		method: 'GET',
		description:
			'List the devices in an organization that have been assigned to a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.listNetworks': {
		path: '/organizations/{organizationId}/networks',
		method: 'GET',
		description:
			'List the networks that the user has privileges on in an organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.createNetwork': {
		path: '/organizations/{organizationId}/networks',
		method: 'POST',
		description:
			'Create a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.listConfigTemplates': {
		path: '/organizations/{organizationId}/configTemplates',
		method: 'GET',
		description:
			'List the configuration templates for this organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'devices.getCellularSims': {
		path: '/devices/{serial}/cellular/sims',
		method: 'GET',
		description:
			'Return the SIM and APN configurations for a cellular device. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'devices.updateCellularSims': {
		path: '/devices/{serial}/cellular/sims',
		method: 'PUT',
		description:
			'Updates the SIM and APN configurations for a cellular device. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.claimDevices': {
		path: '/networks/{networkId}/devices/claim',
		method: 'POST',
		description:
			'Claim devices into a network. (Note: for recently claimed devices, it may take a few minutes for API requests against that device to succeed). OAuth needs dashboard:licensing:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getAlertsHistory': {
		path: '/networks/{networkId}/alerts/history',
		method: 'GET',
		description:
			'Return the alert history for this network. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.removeDevices': {
		path: '/networks/{networkId}/devices/remove',
		method: 'POST',
		description:
			'Remove a single device. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'networks.getAlertsSettings': {
		path: '/networks/{networkId}/alerts/settings',
		method: 'GET',
		description:
			'Return the alert configuration for this network. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateAlertsSettings': {
		path: '/networks/{networkId}/alerts/settings',
		method: 'PUT',
		description:
			'Update the alert configuration for this network. OAuth needs dashboard:general:telemetry:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getClientsOverview': {
		path: '/networks/{networkId}/clients/overview',
		method: 'GET',
		description:
			'Return overview statistics for network clients. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.provisionClients': {
		path: '/networks/{networkId}/clients/provision',
		method: 'POST',
		description:
			'Provisions a client with a name and policy. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.listEventsEventTypes': {
		path: '/networks/{networkId}/events/eventTypes',
		method: 'GET',
		description:
			'List the event type to human-readable description. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.getClient': {
		path: '/networks/{networkId}/clients/{clientId}',
		method: 'GET',
		description:
			'Return the client associated with the given identifier. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.listTopologyLinkLayer': {
		path: '/networks/{networkId}/topology/linkLayer',
		method: 'GET',
		description:
			'List the LLDP and CDP information for all discovered devices and connections in a network. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.getVlanProfile': {
		path: '/networks/{networkId}/vlanProfiles/{iname}',
		method: 'GET',
		description:
			'Get an existing VLAN profile of a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateVlanProfile': {
		path: '/networks/{networkId}/vlanProfiles/{iname}',
		method: 'PUT',
		description:
			'Update an existing VLAN profile of a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.deleteVlanProfile': {
		path: '/networks/{networkId}/vlanProfiles/{iname}',
		method: 'DELETE',
		description:
			'Delete a VLAN profile of a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'networks.getClientsUsageHistories': {
		path: '/networks/{networkId}/clients/usageHistories',
		method: 'GET',
		description:
			'Return the usage histories for clients. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.getClientsApplicationUsage': {
		path: '/networks/{networkId}/clients/applicationUsage',
		method: 'GET',
		description:
			'Return the application usage data for clients. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.createFirmwareUpgradesRollback': {
		path: '/networks/{networkId}/firmwareUpgrades/rollbacks',
		method: 'POST',
		description:
			'Rollback a Firmware Upgrade For A Network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getClientsBandwidthUsageHistory': {
		path: '/networks/{networkId}/clients/bandwidthUsageHistory',
		method: 'GET',
		description:
			'Returns a timeseries of total traffic consumption rates for all clients on a network within a given timespan, in megabits per second. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.getGroupPolicy': {
		path: '/networks/{networkId}/groupPolicies/{groupPolicyId}',
		method: 'GET',
		description:
			'Display a group policy. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateGroupPolicy': {
		path: '/networks/{networkId}/groupPolicies/{groupPolicyId}',
		method: 'PUT',
		description:
			'Update a group policy. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.deleteGroupPolicy': {
		path: '/networks/{networkId}/groupPolicies/{groupPolicyId}',
		method: 'DELETE',
		description:
			'Delete a group policy. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'networks.getNetworkHealthChannelUtilization': {
		path: '/networks/{networkId}/networkHealth/channelUtilization',
		method: 'GET',
		description:
			'Get the channel utilization over each radio for all APs in a network. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.getTrafficShapingDscpTaggingOptions': {
		path: '/networks/{networkId}/trafficShaping/dscpTaggingOptions',
		method: 'GET',
		description:
			'Returns the available DSCP tagging options for your traffic shaping rules. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.getBluetoothClient': {
		path: '/networks/{networkId}/bluetoothClients/{bluetoothClientId}',
		method: 'GET',
		description:
			'Return a Bluetooth client. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.getTrafficShapingApplicationCategories': {
		path: '/networks/{networkId}/trafficShaping/applicationCategories',
		method: 'GET',
		description:
			'Returns the application categories for traffic shaping rules. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.vmxDevicesClaim': {
		path: '/networks/{networkId}/devices/claim/vmx',
		method: 'POST',
		description:
			'Claim a vMX into a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getClientPolicy': {
		path: '/networks/{networkId}/clients/{clientId}/policy',
		method: 'GET',
		description:
			'Return the policy assigned to a client on the network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateClientPolicy': {
		path: '/networks/{networkId}/clients/{clientId}/policy',
		method: 'PUT',
		description:
			'Update the policy assigned to a client on the network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getFirmwareUpgradesStagedEvents': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/events',
		method: 'GET',
		description:
			'Get the Staged Upgrade Event from a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.createFirmwareUpgradesStagedEvent': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/events',
		method: 'POST',
		description:
			'Create a Staged Upgrade Event for a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.updateFirmwareUpgradesStagedEvents': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/events',
		method: 'PUT',
		description:
			'Update the Staged Upgrade Event for a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.listFirmwareUpgradesStagedGroups': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/groups',
		method: 'GET',
		description:
			'List of Staged Upgrade Groups in a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.createFirmwareUpgradesStagedGroup': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/groups',
		method: 'POST',
		description:
			'Create a Staged Upgrade Group for a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getFirmwareUpgradesStagedStages': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/stages',
		method: 'GET',
		description:
			'Order of Staged Upgrade Groups in a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateFirmwareUpgradesStagedStages': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/stages',
		method: 'PUT',
		description:
			'Assign Staged Upgrade Group order in the sequence. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getClientUsageHistory': {
		path: '/networks/{networkId}/clients/{clientId}/usageHistory',
		method: 'GET',
		description:
			"Return the client's daily usage history. OAuth needs dashboard:general:telemetry:read.",
		riskLevel: 'read',
		empty: false,
	},
	'networks.getClientTrafficHistory': {
		path: '/networks/{networkId}/clients/{clientId}/trafficHistory',
		method: 'GET',
		description:
			"Return the client's network traffic data over time. OAuth needs dashboard:general:telemetry:read.",
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.getVlanProfilesAssignmentsByDevice': {
		path: '/networks/{networkId}/vlanProfiles/assignments/byDevice',
		method: 'GET',
		description:
			'Get the assigned VLAN Profiles for devices in a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'networks.reassignVlanProfilesAssignments': {
		path: '/networks/{networkId}/vlanProfiles/assignments/reassign',
		method: 'POST',
		description:
			'Update the assigned VLAN Profile for devices in a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'devices.revokeCertificate': {
		path: '/devices/{serial}/certificates/{certificateSerial}/revoke',
		method: 'POST',
		description:
			'Revoke a device certificate. OAuth needs dashboard:iam:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.deferFirmwareUpgradesStagedEvents': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/events/defer',
		method: 'POST',
		description:
			'Postpone by 1 week all pending staged upgrade stages for a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.rollbacksFirmwareUpgradesStagedEvents': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/events/rollbacks',
		method: 'POST',
		description:
			'Rollback a Staged Upgrade Event for a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.getFirmwareUpgradesStagedGroup': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/groups/{groupId}',
		method: 'GET',
		description:
			'Get a Staged Upgrade Group from a network. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'networks.updateFirmwareUpgradesStagedGroup': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/groups/{groupId}',
		method: 'PUT',
		description:
			'Update a Staged Upgrade Group for a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'networks.deleteFirmwareUpgradesStagedGroup': {
		path: '/networks/{networkId}/firmwareUpgrades/staged/groups/{groupId}',
		method: 'DELETE',
		description:
			'Delete a Staged Upgrade Group. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.listPolicyObjects': {
		path: '/organizations/{organizationId}/policyObjects',
		method: 'GET',
		description:
			'Lists Policy Objects belonging to the organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.createPolicyObject': {
		path: '/organizations/{organizationId}/policyObjects',
		method: 'POST',
		description:
			'Creates a new Policy Object outside any group. To add it to a group, which changes the rules that use the group, use organizations.updatePolicyObjectsGroup. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'switch.listDevicePorts': {
		path: '/devices/{serial}/switch/ports',
		method: 'GET',
		description:
			'List the switch ports for a switch. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.getNetworkMtu': {
		path: '/networks/{networkId}/switch/mtu',
		method: 'GET',
		description:
			'Return the MTU configuration. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkMtu': {
		path: '/networks/{networkId}/switch/mtu',
		method: 'PUT',
		description:
			'Update the MTU configuration. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkStp': {
		path: '/networks/{networkId}/switch/stp',
		method: 'GET',
		description: 'Returns STP settings. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkStp': {
		path: '/networks/{networkId}/switch/stp',
		method: 'PUT',
		description: 'Updates STP settings. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getDeviceStatus': {
		path: '/devices/{serial}/wireless/status',
		method: 'GET',
		description:
			'Return the SSID statuses of an access point. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.getDeviceWarmSpare': {
		path: '/devices/{serial}/switch/warmSpare',
		method: 'GET',
		description:
			'Return warm spare configuration for a switch. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateDeviceWarmSpare': {
		path: '/devices/{serial}/switch/warmSpare',
		method: 'PUT',
		description:
			'Update warm spare configuration for a switch. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.listNetworkStacks': {
		path: '/networks/{networkId}/switch/stacks',
		method: 'GET',
		description:
			'List the switch stacks in a network. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.createNetworkStack': {
		path: '/networks/{networkId}/switch/stacks',
		method: 'POST',
		description: 'Create a switch stack. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.listNetworkSsids': {
		path: '/networks/{networkId}/wireless/ssids',
		method: 'GET',
		description:
			'List the MR SSIDs in a network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listNetworkPorts': {
		path: '/networks/{networkId}/appliance/ports',
		method: 'GET',
		description:
			'List per-port VLAN settings for all ports of a secure router or security appliance. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listNetworkSsids': {
		path: '/networks/{networkId}/appliance/ssids',
		method: 'GET',
		description:
			'List the MX SSIDs in a network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listNetworkVlans': {
		path: '/networks/{networkId}/appliance/vlans',
		method: 'GET',
		description:
			'List the VLANs for a Security Appliance network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.createNetworkVlan': {
		path: '/networks/{networkId}/appliance/vlans',
		method: 'POST',
		description: 'Add a VLAN. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.listNetworkQosRules': {
		path: '/networks/{networkId}/switch/qosRules',
		method: 'GET',
		description:
			'List quality of service rules. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.createNetworkQosRule': {
		path: '/networks/{networkId}/switch/qosRules',
		method: 'POST',
		description:
			'Add a quality of service rule. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkSettings': {
		path: '/networks/{networkId}/switch/settings',
		method: 'GET',
		description:
			'Returns the switch network settings. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkSettings': {
		path: '/networks/{networkId}/switch/settings',
		method: 'PUT',
		description:
			'Update switch network settings. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkBilling': {
		path: '/networks/{networkId}/wireless/billing',
		method: 'GET',
		description:
			'Return the billing settings of this network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkBilling': {
		path: '/networks/{networkId}/wireless/billing',
		method: 'PUT',
		description:
			'Update the billing settings. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getDevicePerformance': {
		path: '/devices/{serial}/appliance/performance',
		method: 'GET',
		description:
			'Return the performance score for a single Secure Appliance or Secure Router. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.getDeviceLatencyStats': {
		path: '/devices/{serial}/wireless/latencyStats',
		method: 'GET',
		description:
			'Aggregated latency info for a given AP on this network. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.getNetworkSettings': {
		path: '/networks/{networkId}/wireless/settings',
		method: 'GET',
		description:
			'Return the wireless settings for a network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkSettings': {
		path: '/networks/{networkId}/wireless/settings',
		method: 'PUT',
		description:
			'Update the wireless settings for a network. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkSettings': {
		path: '/networks/{networkId}/appliance/settings',
		method: 'GET',
		description:
			'Return the appliance settings for a network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkSettings': {
		path: '/networks/{networkId}/appliance/settings',
		method: 'PUT',
		description:
			'Update the appliance settings for a network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkSingleLan': {
		path: '/networks/{networkId}/appliance/singleLan',
		method: 'GET',
		description:
			'Return single LAN configuration. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkSingleLan': {
		path: '/networks/{networkId}/appliance/singleLan',
		method: 'PUT',
		description:
			'Update single LAN configuration. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkWarmSpare': {
		path: '/networks/{networkId}/appliance/warmSpare',
		method: 'GET',
		description:
			'Return MX warm spare settings. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkWarmSpare': {
		path: '/networks/{networkId}/appliance/warmSpare',
		method: 'PUT',
		description:
			'Update MX warm spare settings. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkStormControl': {
		path: '/networks/{networkId}/switch/stormControl',
		method: 'GET',
		description:
			'Return the storm control configuration for a switch network. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkStormControl': {
		path: '/networks/{networkId}/switch/stormControl',
		method: 'PUT',
		description:
			'Update the storm control configuration for a switch network. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.listNetworkAirMarshal': {
		path: '/networks/{networkId}/wireless/airMarshal',
		method: 'GET',
		description:
			'List Air Marshal scan results from a network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.listNetworkRfProfiles': {
		path: '/networks/{networkId}/wireless/rfProfiles',
		method: 'GET',
		description:
			'List RF profiles for this network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.createNetworkRfProfile': {
		path: '/networks/{networkId}/wireless/rfProfiles',
		method: 'POST',
		description:
			'Creates new RF profile for this network. OAuth needs wireless:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'wireless.getDeviceConnectionStats': {
		path: '/devices/{serial}/wireless/connectionStats',
		method: 'GET',
		description:
			'Aggregated connectivity info for a given AP on this network. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listNetworkRfProfiles': {
		path: '/networks/{networkId}/appliance/rfProfiles',
		method: 'GET',
		description:
			'List the RF profiles for this network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.createNetworkRfProfile': {
		path: '/networks/{networkId}/appliance/rfProfiles',
		method: 'POST',
		description:
			'Creates new RF profile for this network. OAuth needs sdwan:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'switch.listNetworkPortSchedules': {
		path: '/networks/{networkId}/switch/portSchedules',
		method: 'GET',
		description: 'List switch port schedules. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.createNetworkPortSchedule': {
		path: '/networks/{networkId}/switch/portSchedules',
		method: 'POST',
		description: 'Add a switch port schedule. OAuth needs switch:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'switch.listNetworkAccessPolicies': {
		path: '/networks/{networkId}/switch/accessPolicies',
		method: 'GET',
		description:
			'List the access policies for a switch network. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.createNetworkAccessPolicy': {
		path: '/networks/{networkId}/switch/accessPolicies',
		method: 'POST',
		description:
			'Create an access policy for a switch network. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkLatencyStats': {
		path: '/networks/{networkId}/wireless/latencyStats',
		method: 'GET',
		description:
			'Aggregated latency info for this network. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.listNetworkMeshStatuses': {
		path: '/networks/{networkId}/wireless/meshStatuses',
		method: 'GET',
		description:
			'List wireless mesh statuses for repeaters. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getNetworkUsageHistory': {
		path: '/networks/{networkId}/wireless/usageHistory',
		method: 'GET',
		description:
			'Return AP usage over time for a device or network client. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listNetworkStaticRoutes': {
		path: '/networks/{networkId}/appliance/staticRoutes',
		method: 'GET',
		description:
			'List the static routes for an MX or teleworker network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.createNetworkStaticRoute': {
		path: '/networks/{networkId}/appliance/staticRoutes',
		method: 'POST',
		description:
			'Add a static route for an MX or teleworker network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkDhcpServerPolicy': {
		path: '/networks/{networkId}/switch/dhcpServerPolicy',
		method: 'GET',
		description:
			'Return the DHCP server settings. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkDhcpServerPolicy': {
		path: '/networks/{networkId}/switch/dhcpServerPolicy',
		method: 'PUT',
		description:
			'Update the DHCP server settings. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.listNetworkLinkAggregations': {
		path: '/networks/{networkId}/switch/linkAggregations',
		method: 'GET',
		description:
			'List link aggregation groups. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.createNetworkLinkAggregation': {
		path: '/networks/{networkId}/switch/linkAggregations',
		method: 'POST',
		description:
			'Create a link aggregation group. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkLatencyHistory': {
		path: '/networks/{networkId}/wireless/latencyHistory',
		method: 'GET',
		description:
			'Return average wireless latency over time for a network, device, or network client. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.getNetworkTrafficShaping': {
		path: '/networks/{networkId}/appliance/trafficShaping',
		method: 'GET',
		description:
			'Display the traffic shaping settings for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkTrafficShaping': {
		path: '/networks/{networkId}/appliance/trafficShaping',
		method: 'PUT',
		description:
			'Update the traffic shaping settings for an MX network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkDscpToCosMappings': {
		path: '/networks/{networkId}/switch/dscpToCosMappings',
		method: 'GET',
		description:
			'Return the DSCP to CoS mappings. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkDscpToCosMappings': {
		path: '/networks/{networkId}/switch/dscpToCosMappings',
		method: 'PUT',
		description:
			'Update the DSCP to CoS mappings. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkConnectionStats': {
		path: '/networks/{networkId}/wireless/connectionStats',
		method: 'GET',
		description:
			'Aggregated connectivity info for this network. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.getNetworkDataRateHistory': {
		path: '/networks/{networkId}/wireless/dataRateHistory',
		method: 'GET',
		description:
			'Return PHY data rates over time for a network, device, or network client. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getClientsSearch': {
		path: '/organizations/{organizationId}/clients/search',
		method: 'GET',
		description:
			'Return the client details in an organization. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.createNetworkMove': {
		path: '/organizations/{organizationId}/networks/moves',
		method: 'POST',
		description:
			'Move networks from one organization to another. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getNetworkMoves': {
		path: '/organizations/{organizationId}/networks/moves',
		method: 'GET',
		description:
			'Return a list of network move operations in the organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getDeviceElectronicShelfLabel': {
		path: '/devices/{serial}/wireless/electronicShelfLabel',
		method: 'GET',
		description:
			'Return the ESL settings of a device. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateDeviceElectronicShelfLabel': {
		path: '/devices/{serial}/wireless/electronicShelfLabel',
		method: 'PUT',
		description:
			'Update the ESL settings of a device. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkAccessControlLists': {
		path: '/networks/{networkId}/switch/accessControlLists',
		method: 'GET',
		description:
			'Return the access control lists for a MS network. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkAccessControlLists': {
		path: '/networks/{networkId}/switch/accessControlLists',
		method: 'PUT',
		description:
			'Update the access control lists for a MS network. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.listAlertsProfiles': {
		path: '/organizations/{organizationId}/alerts/profiles',
		method: 'GET',
		description:
			'List all organization-wide alert configurations. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.createAlertsProfile': {
		path: '/organizations/{organizationId}/alerts/profiles',
		method: 'POST',
		description:
			'Create an organization-wide alert configuration. OAuth needs sdwan:telemetry:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.claimIntoOrganizationInventory': {
		path: '/organizations/{organizationId}/inventory/claim',
		method: 'POST',
		description:
			'Claim a list of devices, licenses, and/or orders into an organization inventory. OAuth needs dashboard:licensing:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.listNetworksGroups': {
		path: '/organizations/{organizationId}/networks/groups',
		method: 'GET',
		description:
			'List the network groups in an organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.createNetworksGroup': {
		path: '/organizations/{organizationId}/networks/groups',
		method: 'POST',
		description:
			'Create a network group. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'appliance.getNetworkContentFiltering': {
		path: '/networks/{networkId}/appliance/contentFiltering',
		method: 'GET',
		description:
			'Return the content filtering settings for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkContentFiltering': {
		path: '/networks/{networkId}/appliance/contentFiltering',
		method: 'PUT',
		description:
			'Update the content filtering settings for an MX network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.listNetworkFailedConnections': {
		path: '/networks/{networkId}/wireless/failedConnections',
		method: 'GET',
		description:
			'List of all failed client connection events on this network in a given time range. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.updateAdmin': {
		path: '/organizations/{organizationId}/admins/{adminId}',
		method: 'PUT',
		description:
			'Update an administrator. OAuth needs dashboard:iam:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.deleteAdmin': {
		path: '/organizations/{organizationId}/admins/{adminId}',
		method: 'DELETE',
		description:
			'Revoke all access for a dashboard administrator within this organization. OAuth needs dashboard:iam:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.getClientsOverview': {
		path: '/organizations/{organizationId}/clients/overview',
		method: 'GET',
		description:
			'Return summary information around client data usage in MiB across the given organization. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.combineNetworks': {
		path: '/organizations/{organizationId}/networks/combine',
		method: 'POST',
		description:
			'Combine multiple networks into a single network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.listUplinksStatuses': {
		path: '/organizations/{organizationId}/uplinks/statuses',
		method: 'GET',
		description:
			'List the uplink status of every Meraki MX, MG and Z series devices in the organization. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getNetworkClientCountHistory': {
		path: '/networks/{networkId}/wireless/clientCountHistory',
		method: 'GET',
		description:
			'Return wireless client counts over time for a network, device, or network client. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getFirmwareUpgrades': {
		path: '/organizations/{organizationId}/firmware/upgrades',
		method: 'GET',
		description:
			'Get firmware upgrade information for an organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.getInventoryDevices': {
		path: '/organizations/{organizationId}/inventory/devices',
		method: 'GET',
		description:
			'Return the device inventory for an organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.releaseFromOrganizationInventory': {
		path: '/organizations/{organizationId}/inventory/release',
		method: 'POST',
		description:
			'Release a list of claimed devices from an organization. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkElectronicShelfLabel': {
		path: '/networks/{networkId}/wireless/electronicShelfLabel',
		method: 'GET',
		description:
			'Return the ESL settings of a wireless network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkElectronicShelfLabel': {
		path: '/networks/{networkId}/wireless/electronicShelfLabel',
		method: 'PUT',
		description:
			'Update the ESL settings of a wireless network. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkSignalQualityHistory': {
		path: '/networks/{networkId}/wireless/signalQualityHistory',
		method: 'GET',
		description:
			'Return signal quality (SNR/RSSI) over time for a device or network client. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listEarlyAccessFeatures': {
		path: '/organizations/{organizationId}/earlyAccess/features',
		method: 'GET',
		description:
			'List the available early access features for organization. OAuth needs dashboard:iam:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listPolicyObjectsGroups': {
		path: '/organizations/{organizationId}/policyObjects/groups',
		method: 'GET',
		description:
			'Lists Policy Object Groups belonging to the organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.createPolicyObjectsGroup': {
		path: '/organizations/{organizationId}/policyObjects/groups',
		method: 'POST',
		description:
			'Creates a new Policy Object Group. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'organizations.listDevicesAvailabilities': {
		path: '/organizations/{organizationId}/devices/availabilities',
		method: 'GET',
		description:
			'List the availability information for devices in an organization. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getNetworkChannelUtilizationHistory': {
		path: '/networks/{networkId}/wireless/channelUtilizationHistory',
		method: 'GET',
		description:
			'Return AP channel utilization over time for a device or network client. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.getNetworkAlternateManagementInterface': {
		path: '/networks/{networkId}/switch/alternateManagementInterface',
		method: 'GET',
		description:
			'Return the switch alternate management interface for the network. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkAlternateManagementInterface': {
		path: '/networks/{networkId}/switch/alternateManagementInterface',
		method: 'PUT',
		description:
			'Update the switch alternate management interface for the network. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkAlternateManagementInterface': {
		path: '/networks/{networkId}/wireless/alternateManagementInterface',
		method: 'GET',
		description:
			'Return alternate management interface and devices with IP assigned. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkAlternateManagementInterface': {
		path: '/networks/{networkId}/wireless/alternateManagementInterface',
		method: 'PUT',
		description:
			'Update alternate management interface and device static IP. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getClientsBandwidthUsageHistory': {
		path: '/organizations/{organizationId}/clients/bandwidthUsageHistory',
		method: 'GET',
		description:
			'Return data usage (in megabits per second) over time for all clients in the given organization within a given time range. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getDevicesUplinksLossAndLatency': {
		path: '/organizations/{organizationId}/devices/uplinksLossAndLatency',
		method: 'GET',
		description:
			'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getPolicyObject': {
		path: '/organizations/{organizationId}/policyObjects/{policyObjectId}',
		method: 'GET',
		description:
			'Shows details of a Policy Object. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.updatePolicyObject': {
		path: '/organizations/{organizationId}/policyObjects/{policyObjectId}',
		method: 'PUT',
		description:
			'Updates a Policy Object. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.deletePolicyObject': {
		path: '/organizations/{organizationId}/policyObjects/{policyObjectId}',
		method: 'DELETE',
		description:
			'Deletes a Policy Object. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'appliance.getNetworkConnectivityMonitoringDestinations': {
		path: '/networks/{networkId}/appliance/connectivityMonitoringDestinations',
		method: 'GET',
		description:
			'Return the connectivity testing destinations for an MX network. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkConnectivityMonitoringDestinations': {
		path: '/networks/{networkId}/appliance/connectivityMonitoringDestinations',
		method: 'PUT',
		description:
			'Update the connectivity testing destinations for an MX network. OAuth needs sdwan:telemetry:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getConfigTemplate': {
		path: '/organizations/{organizationId}/configTemplates/{configTemplateId}',
		method: 'GET',
		description:
			'Return a single configuration template. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.updateConfigTemplate': {
		path: '/organizations/{organizationId}/configTemplates/{configTemplateId}',
		method: 'PUT',
		description:
			'Update a configuration template. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'organizations.deleteConfigTemplate': {
		path: '/organizations/{organizationId}/configTemplates/{configTemplateId}',
		method: 'DELETE',
		description:
			'Remove a configuration template. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'switch.getDevicePortsStatuses': {
		path: '/devices/{serial}/switch/ports/statuses',
		method: 'GET',
		description:
			'Return the status for all the ports of a switch. OAuth needs switch:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.getDevicePort': {
		path: '/devices/{serial}/switch/ports/{portId}',
		method: 'GET',
		description: 'Return a switch port. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateDevicePort': {
		path: '/devices/{serial}/switch/ports/{portId}',
		method: 'PUT',
		description: 'Update a switch port. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getDeviceDhcpSubnets': {
		path: '/devices/{serial}/appliance/dhcp/subnets',
		method: 'GET',
		description:
			'Return the DHCP subnet information for an appliance. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkSsidsOwe': {
		path: '/networks/{networkId}/wireless/ssids/owe',
		method: 'PUT',
		description:
			'Update the OWE transition pairs for a network. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getDeviceRadioSettings': {
		path: '/devices/{serial}/wireless/radio/settings',
		method: 'GET',
		description:
			'Return the manually configured radio settings overrides of a device, which take precedence over RF profiles. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateDeviceRadioSettings': {
		path: '/devices/{serial}/wireless/radio/settings',
		method: 'PUT',
		description:
			'Update 2.4 GHz and 5 GHz radio settings (channel, channel width, power) that override RF profiles. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkRoutingOspf': {
		path: '/networks/{networkId}/switch/routing/ospf',
		method: 'GET',
		description:
			'Return layer 3 OSPF routing configuration. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkRoutingOspf': {
		path: '/networks/{networkId}/switch/routing/ospf',
		method: 'PUT',
		description:
			'Update layer 3 OSPF routing configuration. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getDeviceRadioSettings': {
		path: '/devices/{serial}/appliance/radio/settings',
		method: 'GET',
		description:
			'Return the radio settings of an appliance. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateDeviceRadioSettings': {
		path: '/devices/{serial}/appliance/radio/settings',
		method: 'PUT',
		description:
			'Update the radio settings of an appliance. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.listDeviceRoutingInterfaces': {
		path: '/devices/{serial}/switch/routing/interfaces',
		method: 'GET',
		description:
			'List layer 3 interfaces for a switch. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.createDeviceRoutingInterface': {
		path: '/devices/{serial}/switch/routing/interfaces',
		method: 'POST',
		description:
			'Create a layer 3 interface for a switch. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkQosRulesOrder': {
		path: '/networks/{networkId}/switch/qosRules/order',
		method: 'GET',
		description:
			'Return the quality of service rule IDs by order in which they will be processed by the switch. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkQosRulesOrder': {
		path: '/networks/{networkId}/switch/qosRules/order',
		method: 'PUT',
		description:
			'Update the order in which the rules should be processed by the switch. Replaces the current configuration. Include all settings to keep. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getDeviceUplinksSettings': {
		path: '/devices/{serial}/appliance/uplinks/settings',
		method: 'GET',
		description:
			'Return the uplink settings for a secure router or security appliance. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateDeviceUplinksSettings': {
		path: '/devices/{serial}/appliance/uplinks/settings',
		method: 'PUT',
		description:
			'Update the uplink settings for a secure router or security appliance. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.listDeviceRoutingStaticRoutes': {
		path: '/devices/{serial}/switch/routing/staticRoutes',
		method: 'GET',
		description:
			'List layer 3 static routes for a switch. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.createDeviceRoutingStaticRoute': {
		path: '/devices/{serial}/switch/routing/staticRoutes',
		method: 'POST',
		description:
			'Create a layer 3 static route for a switch. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getDeviceBluetoothSettings': {
		path: '/devices/{serial}/wireless/bluetooth/settings',
		method: 'GET',
		description:
			'Return the bluetooth settings for a wireless device. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateDeviceBluetoothSettings': {
		path: '/devices/{serial}/wireless/bluetooth/settings',
		method: 'PUT',
		description:
			'Update the bluetooth settings for a wireless device. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkSsid': {
		path: '/networks/{networkId}/wireless/ssids/{number}',
		method: 'GET',
		description: 'Return a single MR SSID. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkSsid': {
		path: '/networks/{networkId}/wireless/ssids/{number}',
		method: 'PUT',
		description:
			'Update the attributes of an MR SSID. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getDevicePrefixesDelegated': {
		path: '/devices/{serial}/appliance/prefixes/delegated',
		method: 'GET',
		description:
			'Return current delegated IPv6 prefixes on an appliance. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.getNetworkPort': {
		path: '/networks/{networkId}/appliance/ports/{portId}',
		method: 'GET',
		description:
			'Return per-port VLAN settings for a single secure router or security appliance port. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkPort': {
		path: '/networks/{networkId}/appliance/ports/{portId}',
		method: 'PUT',
		description:
			'Update the per-port VLAN settings for a single secure router or security appliance port. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkSsid': {
		path: '/networks/{networkId}/appliance/ssids/{number}',
		method: 'GET',
		description: 'Return a single MX SSID. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkSsid': {
		path: '/networks/{networkId}/appliance/ssids/{number}',
		method: 'PUT',
		description:
			'Update the attributes of an MX SSID. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkVlansSettings': {
		path: '/networks/{networkId}/appliance/vlans/settings',
		method: 'GET',
		description:
			'Returns the enabled status of VLANs for the network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkVlansSettings': {
		path: '/networks/{networkId}/appliance/vlans/settings',
		method: 'PUT',
		description:
			'Enable/Disable VLANs for the given network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkVlan': {
		path: '/networks/{networkId}/appliance/vlans/{vlanId}',
		method: 'GET',
		description: 'Return a VLAN. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkVlan': {
		path: '/networks/{networkId}/appliance/vlans/{vlanId}',
		method: 'PUT',
		description: 'Update a VLAN. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.deleteNetworkVlan': {
		path: '/networks/{networkId}/appliance/vlans/{vlanId}',
		method: 'DELETE',
		description:
			'Delete a VLAN from a network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'appliance.swapNetworkWarmSpare': {
		path: '/networks/{networkId}/appliance/warmSpare/swap',
		method: 'POST',
		description:
			'Swap MX primary and warm spare appliances. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkRoutingMulticast': {
		path: '/networks/{networkId}/switch/routing/multicast',
		method: 'GET',
		description:
			'Return multicast settings for a network. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkRoutingMulticast': {
		path: '/networks/{networkId}/switch/routing/multicast',
		method: 'PUT',
		description:
			'Update multicast settings for a network. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.listNetworkSecurityEvents': {
		path: '/networks/{networkId}/appliance/security/events',
		method: 'GET',
		description:
			'List the security events for a network. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'appliance.listNetworkSecurityMalware': {
		path: '/networks/{networkId}/appliance/security/malware',
		method: 'GET',
		description:
			'Returns all supported malware settings for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkSecurityMalware': {
		path: '/networks/{networkId}/appliance/security/malware',
		method: 'PUT',
		description:
			'Set the supported malware settings for an MX network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkFirewallSettings': {
		path: '/networks/{networkId}/appliance/firewall/settings',
		method: 'GET',
		description:
			'Return the firewall settings for this network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkFirewallSettings': {
		path: '/networks/{networkId}/appliance/firewall/settings',
		method: 'PUT',
		description:
			'Update the firewall settings for this network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkQosRule': {
		path: '/networks/{networkId}/switch/qosRules/{qosRuleId}',
		method: 'GET',
		description:
			'Return a quality of service rule. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.deleteNetworkQosRule': {
		path: '/networks/{networkId}/switch/qosRules/{qosRuleId}',
		method: 'DELETE',
		description:
			'Delete a quality of service rule. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'switch.updateNetworkQosRule': {
		path: '/networks/{networkId}/switch/qosRules/{qosRuleId}',
		method: 'PUT',
		description:
			'Update a quality of service rule. Replaces the current configuration. Include all settings to keep. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkBluetoothSettings': {
		path: '/networks/{networkId}/wireless/bluetooth/settings',
		method: 'GET',
		description:
			'Return the Bluetooth settings for a network. Bluetooth settings must be enabled on the network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkBluetoothSettings': {
		path: '/networks/{networkId}/wireless/bluetooth/settings',
		method: 'PUT',
		description:
			'Update the Bluetooth settings for a network. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.updateNetworkDevicesRedundancy': {
		path: '/networks/{networkId}/appliance/devices/redundancy',
		method: 'PUT',
		description:
			'Update MX warm spare settings. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.listNetworkSecurityIntrusion': {
		path: '/networks/{networkId}/appliance/security/intrusion',
		method: 'GET',
		description:
			'Returns all supported intrusion settings for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkSecurityIntrusion': {
		path: '/networks/{networkId}/appliance/security/intrusion',
		method: 'PUT',
		description:
			'Set the supported intrusion settings for an MX network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.updateNetworkAirMarshalSettings': {
		path: '/networks/{networkId}/wireless/airMarshal/settings',
		method: 'PUT',
		description:
			'Updates Air Marshal settings. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.updateNetworkStack': {
		path: '/networks/{networkId}/switch/stacks/{switchStackId}',
		method: 'PUT',
		description: 'Update a switch stack. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getNetworkStack': {
		path: '/networks/{networkId}/switch/stacks/{switchStackId}',
		method: 'GET',
		description: 'Show a switch stack. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.deleteNetworkStack': {
		path: '/networks/{networkId}/switch/stacks/{switchStackId}',
		method: 'DELETE',
		description: 'Delete a stack. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'wireless.getNetworkClientsLatencyStats': {
		path: '/networks/{networkId}/wireless/clients/latencyStats',
		method: 'GET',
		description:
			'Aggregated latency info for this network, grouped by clients. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.getNetworkDevicesLatencyStats': {
		path: '/networks/{networkId}/wireless/devices/latencyStats',
		method: 'GET',
		description:
			'Aggregated latency info for this network, grouped by node. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkTrafficShapingRules': {
		path: '/networks/{networkId}/appliance/trafficShaping/rules',
		method: 'PUT',
		description:
			'Update the traffic shaping settings rules for a Security Appliance or Secure Router network. Replaces the current configuration. Include all settings to keep. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkTrafficShapingRules': {
		path: '/networks/{networkId}/appliance/trafficShaping/rules',
		method: 'GET',
		description:
			'Display the traffic shaping settings rules for a Security Appliance or Secure Router network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.getNetworkUplinksUsageHistory': {
		path: '/networks/{networkId}/appliance/uplinks/usageHistory',
		method: 'GET',
		description:
			'Get the sent and received bytes for each uplink of a network. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.cloneOrganizationDevices': {
		path: '/organizations/{organizationId}/switch/devices/clone',
		method: 'POST',
		description:
			'Clone port-level and some switch-level configuration settings from a source switch to one or more target switches. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.listOrganizationPortsBy': {
		path: '/organizations/{organizationId}/switch/ports/bySwitch',
		method: 'GET',
		description:
			'List the switchports in an organization by switch. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'switch.getOrganizationPortsOverview': {
		path: '/organizations/{organizationId}/switch/ports/overview',
		method: 'GET',
		description:
			'Returns the counts of all active ports for the requested timespan, grouped by speed. OAuth needs switch:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkSdwanInternetPolicies': {
		path: '/networks/{networkId}/appliance/sdwan/internetPolicies',
		method: 'PUT',
		description:
			'Update SDWAN internet traffic preferences for an MX network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkClientsConnectionStats': {
		path: '/networks/{networkId}/wireless/clients/connectionStats',
		method: 'GET',
		description:
			'Aggregated connectivity info for this network, grouped by clients. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.getNetworkDevicesConnectionStats': {
		path: '/networks/{networkId}/wireless/devices/connectionStats',
		method: 'GET',
		description:
			'Aggregated connectivity info for this network, grouped by node. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkRfProfile': {
		path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
		method: 'PUT',
		description:
			'Updates specified RF profile for this network. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.deleteNetworkRfProfile': {
		path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
		method: 'DELETE',
		description: 'Delete a RF Profile. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'wireless.getNetworkRfProfile': {
		path: '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
		method: 'GET',
		description: 'Return a RF profile. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.getOrganizationSsidsProfiles': {
		path: '/organizations/{organizationId}/wireless/ssids/profiles',
		method: 'GET',
		description:
			'Returns the SSID profiles for an organization. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.listOrganizationZigbeeDevices': {
		path: '/organizations/{organizationId}/wireless/zigbee/devices',
		method: 'GET',
		description:
			'List the Zigbee wireless devices for an organization or the supplied network(s). OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'appliance.getNetworkFirewallL3FirewallRules': {
		path: '/networks/{networkId}/appliance/firewall/l3FirewallRules',
		method: 'GET',
		description:
			'Return the L3 firewall rules for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkFirewallL3FirewallRules': {
		path: '/networks/{networkId}/appliance/firewall/l3FirewallRules',
		method: 'PUT',
		description:
			'Update the L3 firewall rules of an MX network. Replaces the current configuration. Include all settings to keep. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.listNetworkFirewallL7FirewallRules': {
		path: '/networks/{networkId}/appliance/firewall/l7FirewallRules',
		method: 'GET',
		description:
			'List the MX L7 firewall rules for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkFirewallL7FirewallRules': {
		path: '/networks/{networkId}/appliance/firewall/l7FirewallRules',
		method: 'PUT',
		description:
			'Update the MX L7 firewall rules for an MX network. Replaces the current configuration. Include all settings to keep. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.updateNetworkRfProfile': {
		path: '/networks/{networkId}/appliance/rfProfiles/{rfProfileId}',
		method: 'PUT',
		description:
			'Updates specified RF profile for this network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.deleteNetworkRfProfile': {
		path: '/networks/{networkId}/appliance/rfProfiles/{rfProfileId}',
		method: 'DELETE',
		description: 'Delete a RF Profile. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'appliance.getNetworkRfProfile': {
		path: '/networks/{networkId}/appliance/rfProfiles/{rfProfileId}',
		method: 'GET',
		description: 'Return a RF profile. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkSecurityHttpsInspection': {
		path: '/networks/{networkId}/appliance/security/httpsInspection',
		method: 'PUT',
		description:
			'Update HTTPS inspection configuration for a network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkFirewallOneToOneNatRules': {
		path: '/networks/{networkId}/appliance/firewall/oneToOneNatRules',
		method: 'GET',
		description:
			'Return the 1:1 NAT mapping rules for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkFirewallOneToOneNatRules': {
		path: '/networks/{networkId}/appliance/firewall/oneToOneNatRules',
		method: 'PUT',
		description:
			'Set the 1:1 NAT mapping rules for an MX network. Replaces the current configuration. Include all settings to keep. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.listOrganizationSecurityEvents': {
		path: '/organizations/{organizationId}/appliance/security/events',
		method: 'GET',
		description:
			'List the security events for an organization. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'appliance.httpsiOrganizationSecurity': {
		path: '/organizations/{organizationId}/appliance/security/httpsi',
		method: 'GET',
		description:
			'Retrieve the HTTPS Inspection state for all security appliances in an organization. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listOrganizationUplinkStatuses': {
		path: '/organizations/{organizationId}/appliance/uplink/statuses',
		method: 'GET',
		description:
			'List the uplink status of every Meraki MX appliance, Z series appliance, and Secure Router in the organization. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.getDevicesStatusesOverview': {
		path: '/organizations/{organizationId}/devices/statuses/overview',
		method: 'GET',
		description:
			'Return an overview of current device statuses. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getIntegrationsXdrNetworks': {
		path: '/organizations/{organizationId}/integrations/xdr/networks',
		method: 'GET',
		description:
			'Returns the networks in the organization that have XDR enabled. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.updateNetworksGroup': {
		path: '/organizations/{organizationId}/networks/groups/{groupId}',
		method: 'PUT',
		description:
			'Update a network group. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'organizations.deleteNetworksGroup': {
		path: '/organizations/{organizationId}/networks/groups/{groupId}',
		method: 'DELETE',
		description:
			'Delete a network group. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'wireless.getOrganizationAirMarshalRules': {
		path: '/organizations/{organizationId}/wireless/airMarshal/rules',
		method: 'GET',
		description:
			'Returns the current Air Marshal rules for this organization. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getOrganizationZigbeeByNetwork': {
		path: '/organizations/{organizationId}/wireless/zigbee/byNetwork',
		method: 'GET',
		description:
			'Return list of Zigbee configs. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getOrganizationZigbeeDoorLocks': {
		path: '/organizations/{organizationId}/wireless/zigbee/doorLocks',
		method: 'GET',
		description:
			'Return the list of door locks for a network. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'appliance.getNetworkFirewallOneToManyNatRules': {
		path: '/networks/{networkId}/appliance/firewall/oneToManyNatRules',
		method: 'GET',
		description:
			'Return the 1:Many NAT mapping rules for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkFirewallOneToManyNatRules': {
		path: '/networks/{networkId}/appliance/firewall/oneToManyNatRules',
		method: 'PUT',
		description:
			'Set the 1:Many NAT mapping rules for an MX network. Replaces the current configuration. Include all settings to keep. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getFirmwareUpgradesByDevice': {
		path: '/organizations/{organizationId}/firmware/upgrades/byDevice',
		method: 'GET',
		description:
			'Get firmware upgrade status for the filtered devices. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.getInventoryDevice': {
		path: '/organizations/{organizationId}/inventory/devices/{serial}',
		method: 'GET',
		description:
			'Return a single device from the inventory of an organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listNetworkContentFilteringCategories': {
		path: '/networks/{networkId}/appliance/contentFiltering/categories',
		method: 'GET',
		description:
			'List all available content filtering categories for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listNetworkFirewallFirewalledServices': {
		path: '/networks/{networkId}/appliance/firewall/firewalledServices',
		method: 'GET',
		description:
			'List the appliance services and their accessibility rules. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.deleteNetworkPortSchedule': {
		path: '/networks/{networkId}/switch/portSchedules/{portScheduleId}',
		method: 'DELETE',
		description:
			'Delete a switch port schedule. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'switch.updateNetworkPortSchedule': {
		path: '/networks/{networkId}/switch/portSchedules/{portScheduleId}',
		method: 'PUT',
		description:
			'Update a switch port schedule. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.listEarlyAccessFeaturesOptIns': {
		path: '/organizations/{organizationId}/earlyAccess/features/optIns',
		method: 'GET',
		description:
			'List the early access feature opt-ins for an organization. OAuth needs dashboard:iam:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.createEarlyAccessFeaturesOptIn': {
		path: '/organizations/{organizationId}/earlyAccess/features/optIns',
		method: 'POST',
		description:
			'Create a new early access feature opt-in for an organization. OAuth needs dashboard:iam:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.listOrganizationRoutingStaticRoutes': {
		path: '/organizations/{organizationId}/switch/routing/staticRoutes',
		method: 'GET',
		description:
			'List layer 3 static routes for switches in an organization. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.updateDeviceAlternateManagementInterfaceIpv6': {
		path: '/devices/{serial}/wireless/alternateManagementInterface/ipv6',
		method: 'PUT',
		description:
			'Update alternate management interface IPv6 address. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.updateNetworkFirewallMulticastForwarding': {
		path: '/networks/{networkId}/appliance/firewall/multicastForwarding',
		method: 'PUT',
		description:
			'Update static multicast forward rules for a network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkFirewallPortForwardingRules': {
		path: '/networks/{networkId}/appliance/firewall/portForwardingRules',
		method: 'GET',
		description:
			'Return the port forwarding rules for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkFirewallPortForwardingRules': {
		path: '/networks/{networkId}/appliance/firewall/portForwardingRules',
		method: 'PUT',
		description:
			'Update the port forwarding rules for an MX network. Replaces the current configuration. Include all settings to keep. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkStaticRoute': {
		path: '/networks/{networkId}/appliance/staticRoutes/{staticRouteId}',
		method: 'GET',
		description:
			'Return a static route for an MX or teleworker network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkStaticRoute': {
		path: '/networks/{networkId}/appliance/staticRoutes/{staticRouteId}',
		method: 'PUT',
		description:
			'Update a static route for an MX or teleworker network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.deleteNetworkStaticRoute': {
		path: '/networks/{networkId}/appliance/staticRoutes/{staticRouteId}',
		method: 'DELETE',
		description:
			'Delete a static route from an MX or teleworker network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'appliance.listOrganizationSecurityIntrusion': {
		path: '/organizations/{organizationId}/appliance/security/intrusion',
		method: 'GET',
		description:
			'Returns all supported intrusion settings for an organization. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateOrganizationSecurityIntrusion': {
		path: '/organizations/{organizationId}/appliance/security/intrusion',
		method: 'PUT',
		description:
			'Sets supported intrusion settings for an organization. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkFirewallInboundFirewallRules': {
		path: '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
		method: 'GET',
		description:
			'Return the inbound firewall rules for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listDevicesProvisioningStatuses': {
		path: '/organizations/{organizationId}/devices/provisioning/statuses',
		method: 'GET',
		description:
			'List the provisioning statuses information for devices in an organization. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'appliance.getNetworkFirewallCellularFirewallRules': {
		path: '/networks/{networkId}/appliance/firewall/cellularFirewallRules',
		method: 'GET',
		description:
			'Return the cellular firewall rules for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkFirewallCellularFirewallRules': {
		path: '/networks/{networkId}/appliance/firewall/cellularFirewallRules',
		method: 'PUT',
		description:
			'Update the cellular firewall rules of an MX network. Replaces the current configuration. Include all settings to keep. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkTrafficShapingUplinkBandwidth': {
		path: '/networks/{networkId}/appliance/trafficShaping/uplinkBandwidth',
		method: 'GET',
		description:
			'Returns the uplink bandwidth limits for your MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkTrafficShapingUplinkBandwidth': {
		path: '/networks/{networkId}/appliance/trafficShaping/uplinkBandwidth',
		method: 'PUT',
		description:
			'Updates the uplink bandwidth settings for your MX network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getNetworkTrafficShapingUplinkSelection': {
		path: '/networks/{networkId}/appliance/trafficShaping/uplinkSelection',
		method: 'GET',
		description:
			'Show uplink selection settings for an MX or Secure Router network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkTrafficShapingUplinkSelection': {
		path: '/networks/{networkId}/appliance/trafficShaping/uplinkSelection',
		method: 'PUT',
		description:
			'Update uplink selection settings for an MX or Secure Router network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.updateAlertsProfile': {
		path: '/organizations/{organizationId}/alerts/profiles/{alertConfigId}',
		method: 'PUT',
		description:
			'Update an organization-wide alert config. OAuth needs sdwan:telemetry:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.deleteAlertsProfile': {
		path: '/organizations/{organizationId}/alerts/profiles/{alertConfigId}',
		method: 'DELETE',
		description:
			'Removes an organization-wide alert config. OAuth needs sdwan:telemetry:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'switch.getNetworkAccessPolicy': {
		path: '/networks/{networkId}/switch/accessPolicies/{accessPolicyNumber}',
		method: 'GET',
		description:
			'Return a specific access policy for a switch network. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateNetworkAccessPolicy': {
		path: '/networks/{networkId}/switch/accessPolicies/{accessPolicyNumber}',
		method: 'PUT',
		description:
			'Update an access policy for a switch network. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.deleteNetworkAccessPolicy': {
		path: '/networks/{networkId}/switch/accessPolicies/{accessPolicyNumber}',
		method: 'DELETE',
		description:
			'Delete an access policy for a switch network. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'switch.updateNetworkLinkAggregation': {
		path: '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
		method: 'PUT',
		description:
			'Update a link aggregation group. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.deleteNetworkLinkAggregation': {
		path: '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
		method: 'DELETE',
		description:
			'Split a link aggregation group into separate ports. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.listDevicesAvailabilitiesChangeHistory': {
		path: '/organizations/{organizationId}/devices/availabilities/changeHistory',
		method: 'GET',
		description:
			'List the availability history information for devices in an organization. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'appliance.getNetworkFirewallInboundCellularFirewallRules': {
		path: '/networks/{networkId}/appliance/firewall/inboundCellularFirewallRules',
		method: 'GET',
		description:
			'Return the inbound cellular firewall rules for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateNetworkFirewallInboundCellularFirewallRules': {
		path: '/networks/{networkId}/appliance/firewall/inboundCellularFirewallRules',
		method: 'PUT',
		description:
			'Update the inbound cellular firewall rules of an MX network. Replaces the current configuration. Include all settings to keep. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkElectronicShelfLabelConfiguredDevices': {
		path: '/networks/{networkId}/wireless/electronicShelfLabel/configuredDevices',
		method: 'GET',
		description:
			'Get a list of all ESL eligible devices of a network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listNetworkTrafficShapingCustomPerformanceClasses': {
		path: '/networks/{networkId}/appliance/trafficShaping/customPerformanceClasses',
		method: 'GET',
		description:
			'List all custom performance classes for an MX network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.createNetworkTrafficShapingCustomPerformanceClass': {
		path: '/networks/{networkId}/appliance/trafficShaping/customPerformanceClasses',
		method: 'POST',
		description:
			'Add a custom performance class for an MX network. OAuth needs sdwan:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'organizations.getPolicyObjectsGroup': {
		path: '/organizations/{organizationId}/policyObjects/groups/{policyObjectGroupId}',
		method: 'GET',
		description:
			'Shows details of a Policy Object Group. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.updatePolicyObjectsGroup': {
		path: '/organizations/{organizationId}/policyObjects/groups/{policyObjectGroupId}',
		method: 'PUT',
		description:
			'Updates a Policy Object Group. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.deletePolicyObjectsGroup': {
		path: '/organizations/{organizationId}/policyObjects/groups/{policyObjectGroupId}',
		method: 'DELETE',
		description:
			'Deletes a Policy Object Group. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'switch.getDevicePortsStatusesPackets': {
		path: '/devices/{serial}/switch/ports/statuses/packets',
		method: 'GET',
		description:
			'Return the packet counters for all the ports of a switch. OAuth needs switch:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.listNetworkEthernetPortsProfiles': {
		path: '/networks/{networkId}/wireless/ethernet/ports/profiles',
		method: 'GET',
		description:
			'List the AP port profiles for this network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.createNetworkEthernetPortsProfile': {
		path: '/networks/{networkId}/wireless/ethernet/ports/profiles',
		method: 'POST',
		description:
			'Create an AP port profile. OAuth needs wireless:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'appliance.createNetworkDevicesRedundancySwap': {
		path: '/networks/{networkId}/appliance/devices/redundancy/swap',
		method: 'POST',
		description:
			'Swap MX primary and warm spare appliances. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.addNetworkStack': {
		path: '/networks/{networkId}/switch/stacks/{switchStackId}/add',
		method: 'POST',
		description: 'Add a switch to a stack. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkSsidHotspot20': {
		path: '/networks/{networkId}/wireless/ssids/{number}/hotspot20',
		method: 'GET',
		description:
			'Return the Hotspot 2.0 settings for an SSID. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkSsidHotspot20': {
		path: '/networks/{networkId}/wireless/ssids/{number}/hotspot20',
		method: 'PUT',
		description:
			'Update the Hotspot 2.0 settings of an SSID. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.getNetworkSsidOverrides': {
		path: '/networks/{networkId}/wireless/ssids/{number}/overrides',
		method: 'GET',
		description:
			'Display the overrides for this SSID. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkSsidOverrides': {
		path: '/networks/{networkId}/wireless/ssids/{number}/overrides',
		method: 'PUT',
		description:
			'Update the overrides for this SSID. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.listNetworkSsidSchedules': {
		path: '/networks/{networkId}/wireless/ssids/{number}/schedules',
		method: 'GET',
		description:
			'List the outage schedule for the SSID. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkSsidSchedules': {
		path: '/networks/{networkId}/wireless/ssids/{number}/schedules',
		method: 'PUT',
		description:
			'Update the outage schedule for the SSID. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getDeviceRoutingInterface': {
		path: '/devices/{serial}/switch/routing/interfaces/{interfaceId}',
		method: 'GET',
		description:
			'Return a layer 3 interface for a switch. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateDeviceRoutingInterface': {
		path: '/devices/{serial}/switch/routing/interfaces/{interfaceId}',
		method: 'PUT',
		description:
			'Update a layer 3 interface for a switch. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.deleteDeviceRoutingInterface': {
		path: '/devices/{serial}/switch/routing/interfaces/{interfaceId}',
		method: 'DELETE',
		description:
			'Delete a layer 3 interface from the switch. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'wireless.getNetworkSsidEapOverride': {
		path: '/networks/{networkId}/wireless/ssids/{number}/eapOverride',
		method: 'GET',
		description:
			'Return the EAP overridden parameters for an SSID. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkSsidEapOverride': {
		path: '/networks/{networkId}/wireless/ssids/{number}/eapOverride',
		method: 'PUT',
		description:
			'Update the EAP overridden parameters for an SSID. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.updateNetworkSsidOpenRoaming': {
		path: '/networks/{networkId}/wireless/ssids/{number}/openRoaming',
		method: 'PUT',
		description:
			'Update the OpenRoaming setting for the SSID. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getSummaryTopSsidsByUsage': {
		path: '/organizations/{organizationId}/summary/top/ssids/byUsage',
		method: 'GET',
		description:
			"Return metrics for organization's top 10 ssids by data usage over given time range. OAuth needs dashboard:general:telemetry:read.",
		riskLevel: 'read',
		empty: false,
	},
	'appliance.listNetworkPrefixesDelegatedStatics': {
		path: '/networks/{networkId}/appliance/prefixes/delegated/statics',
		method: 'GET',
		description:
			'List static delegated prefixes for a network. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.createNetworkPrefixesDelegatedStatic': {
		path: '/networks/{networkId}/appliance/prefixes/delegated/statics',
		method: 'POST',
		description:
			'Add a static delegated prefix from a network. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.removeNetworkStack': {
		path: '/networks/{networkId}/switch/stacks/{switchStackId}/remove',
		method: 'POST',
		description:
			'Remove a switch from a stack. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getOrganizationDnsLocalRecords': {
		path: '/organizations/{organizationId}/appliance/dns/local/records',
		method: 'GET',
		description:
			'Fetch the DNS records used in local DNS profiles. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.createOrganizationDnsLocalRecord': {
		path: '/organizations/{organizationId}/appliance/dns/local/records',
		method: 'POST',
		description:
			'Create a new local DNS record. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getSummaryTopClientsByUsage': {
		path: '/organizations/{organizationId}/summary/top/clients/byUsage',
		method: 'GET',
		description:
			"Return metrics for organization's top 10 clients by data usage (in mb) over given time range. OAuth needs dashboard:general:telemetry:read.",
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getSummaryTopDevicesByUsage': {
		path: '/organizations/{organizationId}/summary/top/devices/byUsage',
		method: 'GET',
		description:
			"Return metrics for organization's top 10 devices sorted by data usage over given time range. OAuth needs dashboard:general:telemetry:read.",
		riskLevel: 'read',
		empty: false,
	},
	'appliance.getOrganizationDnsLocalProfiles': {
		path: '/organizations/{organizationId}/appliance/dns/local/profiles',
		method: 'GET',
		description:
			'Fetch the local DNS profiles used in the organization. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.createOrganizationDnsLocalProfile': {
		path: '/organizations/{organizationId}/appliance/dns/local/profiles',
		method: 'POST',
		description:
			'Create a new local DNS profile. OAuth needs sdwan:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'appliance.getOrganizationDnsSplitProfiles': {
		path: '/organizations/{organizationId}/appliance/dns/split/profiles',
		method: 'GET',
		description:
			'Fetch the split DNS profiles used in the organization. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.createOrganizationDnsSplitProfile': {
		path: '/organizations/{organizationId}/appliance/dns/split/profiles',
		method: 'POST',
		description:
			'Create a new split DNS profile. OAuth needs sdwan:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'organizations.createInventoryDevicesSwapsBulk': {
		path: '/organizations/{organizationId}/inventory/devices/swaps/bulk',
		method: 'POST',
		description:
			'Swap the devices identified by devices.old with a devices.new, then perform the :afterAction on the devices.old. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getOrganizationSummaryPowerHistory': {
		path: '/organizations/{organizationId}/summary/switch/power/history',
		method: 'GET',
		description:
			'Returns the total PoE power draw for all switch ports in the organization over the requested timespan (by default the last 24 hours). OAuth needs switch:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.listOrganizationRadioRrmByNetwork': {
		path: '/organizations/{organizationId}/wireless/radio/rrm/byNetwork',
		method: 'GET',
		description:
			'List the AutoRF settings of an organization by network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getOrganizationSsidsOweByNetwork': {
		path: '/organizations/{organizationId}/wireless/ssids/owe/byNetwork',
		method: 'GET',
		description:
			'Returns an array of objects, each containing OWE transition pairs for the corresponding network. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.updateOrganizationSsidsProfile': {
		path: '/organizations/{organizationId}/wireless/ssids/profiles/{id}',
		method: 'PUT',
		description: 'Update this SSID profile. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.getDeviceRoutingStaticRoute': {
		path: '/devices/{serial}/switch/routing/staticRoutes/{staticRouteId}',
		method: 'GET',
		description:
			'Return a layer 3 static route for a switch. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.updateDeviceRoutingStaticRoute': {
		path: '/devices/{serial}/switch/routing/staticRoutes/{staticRouteId}',
		method: 'PUT',
		description:
			'Update a layer 3 static route for a switch. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'switch.deleteDeviceRoutingStaticRoute': {
		path: '/devices/{serial}/switch/routing/staticRoutes/{staticRouteId}',
		method: 'DELETE',
		description:
			'Delete a layer 3 static route for a switch. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'organizations.listSummaryTopNetworksByStatus': {
		path: '/organizations/{organizationId}/summary/top/networks/byStatus',
		method: 'GET',
		description:
			'List the client and status overview information for the networks in an organization. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getOrganizationClientsUsageBySsid': {
		path: '/organizations/{organizationId}/wireless/clients/usage/bySsid',
		method: 'GET',
		description:
			'Returns client usage details for SSIDs within an organization. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'appliance.getDevicePrefixesDelegatedVlanAssignments': {
		path: '/devices/{serial}/appliance/prefixes/delegated/vlanAssignments',
		method: 'GET',
		description:
			'Return prefixes assigned to all IPv6 enabled VLANs on an appliance. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.getNetworkClientLatencyStats': {
		path: '/networks/{networkId}/wireless/clients/{clientId}/latencyStats',
		method: 'GET',
		description:
			'Aggregated latency info for a given client on this network. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.listDevicesCellularDataProfiles': {
		path: '/organizations/{organizationId}/devices/cellular/data/profiles',
		method: 'GET',
		description:
			'List cellular data management profiles in this organization. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.getInventoryDevicesEoxOverview': {
		path: '/organizations/{organizationId}/inventory/devices/eox/overview',
		method: 'GET',
		description:
			'Fetch the EOX summary for an organization, including counts of devices that are end-of-sale, end-of-support, and end-of-support-soon. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.listOrganizationPortsStatusesBy': {
		path: '/organizations/{organizationId}/switch/ports/statuses/bySwitch',
		method: 'GET',
		description:
			'List the switchports in an organization. OAuth needs switch:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'switch.listNetworkRoutingMulticastRendezvousPoints': {
		path: '/networks/{networkId}/switch/routing/multicast/rendezvousPoints',
		method: 'GET',
		description:
			'List multicast rendezvous points. OAuth needs switch:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'switch.createNetworkRoutingMulticastRendezvousPoint': {
		path: '/networks/{networkId}/switch/routing/multicast/rendezvousPoints',
		method: 'POST',
		description:
			'Create a multicast rendezvous point. OAuth needs switch:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.listNetworkSsidBonjourForwarding': {
		path: '/networks/{networkId}/wireless/ssids/{number}/bonjourForwarding',
		method: 'GET',
		description:
			'List the Bonjour forwarding setting and rules for the SSID. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.updateNetworkSsidBonjourForwarding': {
		path: '/networks/{networkId}/wireless/ssids/{number}/bonjourForwarding',
		method: 'PUT',
		description:
			'Update the bonjour forwarding setting and rules for the SSID. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getOrganizationRoutingVrfsSettings': {
		path: '/organizations/{organizationId}/appliance/routing/vrfs/settings',
		method: 'GET',
		description:
			'Return the VRF setting for an organization. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.updateOrganizationRoutingVrfsSettings': {
		path: '/organizations/{organizationId}/appliance/routing/vrfs/settings',
		method: 'PUT',
		description:
			'Update the VRF setting for an organization. OAuth needs sdwan:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.getOrganizationUplinksNatByNetwork': {
		path: '/organizations/{organizationId}/appliance/uplinks/nat/byNetwork',
		method: 'GET',
		description:
			'Fetch uplink NAT settings of each network in the organization. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getNetworkClientLatencyHistory': {
		path: '/networks/{networkId}/wireless/clients/{clientId}/latencyHistory',
		method: 'GET',
		description:
			'Return the latency history for a client. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.enableIntegrationsXdrNetworks': {
		path: '/organizations/{organizationId}/integrations/xdr/networks/enable',
		method: 'POST',
		description:
			'Enable XDR on networks. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.listNetworksGroupsOverviewByGroup': {
		path: '/organizations/{organizationId}/networks/groups/overview/byGroup',
		method: 'GET',
		description:
			'List the client and status overview information for the network groups in an organization. OAuth needs dashboard:general:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.getSummaryTopApplicationsByUsage': {
		path: '/organizations/{organizationId}/summary/top/applications/byUsage',
		method: 'GET',
		description:
			'Return the top applications sorted by data usage over given time range. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.getOrganizationClientsUsageByNetwork': {
		path: '/organizations/{organizationId}/wireless/clients/usage/byNetwork',
		method: 'GET',
		description:
			'Returns client usage details for wireless networks within an organization. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.listOrganizationSsidsStatusesByDevice': {
		path: '/organizations/{organizationId}/wireless/ssids/statuses/byDevice',
		method: 'GET',
		description:
			'List status information of all BSSIDs in your organization. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.getNetworkClientConnectionStats': {
		path: '/networks/{networkId}/wireless/clients/{clientId}/connectionStats',
		method: 'GET',
		description:
			'Aggregated connectivity info for a given client on this network. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'appliance.getOrganizationUplinksUsageByNetwork': {
		path: '/organizations/{organizationId}/appliance/uplinks/usage/byNetwork',
		method: 'GET',
		description:
			'Get the sent and received bytes for each uplink of all MX and Z networks within an organization. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.disableIntegrationsXdrNetworks': {
		path: '/organizations/{organizationId}/integrations/xdr/networks/disable',
		method: 'POST',
		description:
			'Disable XDR on networks. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'appliance.listOrganizationSecurityIntrusionRules': {
		path: '/organizations/{organizationId}/appliance/security/intrusion/rules',
		method: 'GET',
		description:
			'List the rules that belong to a security policy. OAuth needs sdwan:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.listDevicesUplinksAddressesByDevice': {
		path: '/organizations/{organizationId}/devices/uplinks/addresses/byDevice',
		method: 'GET',
		description:
			'List the current uplink addresses for devices in an organization. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.getSummaryTopSwitchesByEnergyUsage': {
		path: '/organizations/{organizationId}/summary/top/switches/byEnergyUsage',
		method: 'GET',
		description:
			"Return metrics for organization's top 10 switches by energy usage over given time range. OAuth needs switch:telemetry:read.",
		riskLevel: 'read',
		empty: false,
	},
	'wireless.listOrganizationClientsOverviewByDevice': {
		path: '/organizations/{organizationId}/wireless/clients/overview/byDevice',
		method: 'GET',
		description:
			'List access point client count at the moment in an organization. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.listOrganizationDevicesEthernetStatuses': {
		path: '/organizations/{organizationId}/wireless/devices/ethernet/statuses',
		method: 'GET',
		description:
			'List the most recent Ethernet link speed, duplex, aggregation and power mode and status information for wireless devices. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'appliance.getOrganizationUplinksStatusesOverview': {
		path: '/organizations/{organizationId}/appliance/uplinks/statuses/overview',
		method: 'GET',
		description:
			'Returns an overview of uplink statuses. OAuth needs dashboard:general:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.listOrganizationSsidsProfilesAssignments': {
		path: '/organizations/{organizationId}/wireless/ssids/profiles/assignments',
		method: 'GET',
		description:
			'List the SSID profile assignments in an organization. OAuth needs wireless:config:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'wireless.createOrganizationSsidsProfilesAssignment': {
		path: '/organizations/{organizationId}/wireless/ssids/profiles/assignments',
		method: 'POST',
		description:
			'Assigns an SSID profile to an SSID in the organization. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wireless.deleteOrganizationSsidsProfilesAssignments': {
		path: '/organizations/{organizationId}/wireless/ssids/profiles/assignments',
		method: 'DELETE',
		description:
			'Unassigns the SSID profile assigned to an SSID. OAuth needs wireless:config:write.',
		riskLevel: 'destructive',
		empty: true,
	},
	'wireless.listNetworkClientConnectivityEvents': {
		path: '/networks/{networkId}/wireless/clients/{clientId}/connectivityEvents',
		method: 'GET',
		description:
			'List the wireless connectivity events for a client within a network in the timespan. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'organizations.bulkNetworksGroupAssign': {
		path: '/organizations/{organizationId}/networks/groups/{groupId}/bulkAssign',
		method: 'POST',
		description:
			'Add networks to a network group. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.getSummaryTopAppliancesByUtilization': {
		path: '/organizations/{organizationId}/summary/top/appliances/byUtilization',
		method: 'GET',
		description:
			'Return the top 10 appliances sorted by utilization over given time range. OAuth needs sdwan:telemetry:read.',
		riskLevel: 'read',
		empty: false,
	},
	'wireless.getOrganizationDevicesPacketLossByDevice': {
		path: '/organizations/{organizationId}/wireless/devices/packetLoss/byDevice',
		method: 'GET',
		description:
			'Get average packet loss for the given timespan for all devices in the organization. OAuth needs wireless:telemetry:read.',
		riskLevel: 'read',
		empty: false,
		paginated: true,
	},
	'devices.editDetails': {
		path: '/devices/{serial}',
		method: 'PUT',
		description:
			'Edit the name, notes or street address. Use devices.update to change tags. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'networks.editDetails': {
		path: '/networks/{networkId}',
		method: 'PUT',
		description:
			'Edit the name or notes. Use networks.update to change tags. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
	'organizations.copyConfigTemplate': {
		path: '/organizations/{organizationId}/configTemplates',
		method: 'POST',
		description:
			'Create a configuration template from the selected network, including its settings. OAuth needs dashboard:general:config:write.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizations.createConfigTemplate': {
		path: '/organizations/{organizationId}/configTemplates',
		method: 'POST',
		description:
			'Create an unused configuration template without copying a network. OAuth needs dashboard:general:config:write.',
		riskLevel: 'write',
		empty: false,
	},
} as const;
