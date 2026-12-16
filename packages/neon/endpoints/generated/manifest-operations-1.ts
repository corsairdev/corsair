// Generated from Neon's OpenAPI v2 (neon.com/api_spec/release/v2.json). Run the Neon generator (corsair-brain kits/plugin-gen/neon) to update.
// Entries are NeonOperationSpec values; manifest.ts reads them.
export const operationData1: Record<string, () => unknown> = {
	'projects.listSharedProjects': () => ({
		id: 'projects.listSharedProjects',
		method: 'GET',
		path: '/projects/shared',
		request: 'none',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['search', 'query', 'search'],
			['timeout', 'query', 'timeout'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					description:
						'Specify the cursor value from the previous response to get the next batch of projects.',
				},
				limit: {
					minimum: 1,
					maximum: 400,
					type: 'integer',
					description:
						'Specify a value from 1 to 400 to limit number of projects in the response.',
				},
				search: { type: 'string', description: 'Search query by name or id.' },
				timeout: {
					minimum: 100,
					maximum: 30000,
					type: 'integer',
					description:
						'Specify an explicit timeout in milliseconds to limit response delay. After timing out, the incomplete list of project data fetched so far will be returned. Projects still being fetched when the timeout occurred are listed in the "unavailable" attribute of the response. If not specified, an implicit implementation defined timeout is chosen with the same behaviour as above',
				},
			},
			required: [],
		},
		output: {
			allOf: [{ $ref: 'ProjectsResponse' }, { $ref: 'PaginationResponse' }],
		},
	}),
	'projects.recoverProject': () => ({
		id: 'projects.recoverProject',
		method: 'POST',
		path: '/projects/{project_id}/recover',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
			},
			required: ['project_id'],
		},
		output: { $ref: 'ProjectRecoverResponse' },
	}),
	'projects.removeProjectMemberRole': () => ({
		id: 'projects.removeProjectMemberRole',
		method: 'DELETE',
		path: '/projects/{project_id}/members/{member_id}/role',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['member_id', 'path', 'member_id'],
			['confirm_self_lockout', 'query', 'confirm_self_lockout'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
				member_id: { format: 'uuid', type: 'string' },
				confirm_self_lockout: { type: 'boolean' },
			},
			required: ['member_id', 'project_id'],
		},
		output: { $ref: 'ProjectMemberRoleResponse' },
	}),
	'projects.revokePermissionFromProject': () => ({
		id: 'projects.revokePermissionFromProject',
		method: 'DELETE',
		path: '/projects/{project_id}/permissions/{permission_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['permission_id', 'path', 'permission_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
				permission_id: { type: 'string' },
			},
			required: ['permission_id', 'project_id'],
		},
		output: { $ref: 'ProjectPermission' },
	}),
	'projects.setProjectMemberRole': () => ({
		id: 'projects.setProjectMemberRole',
		method: 'PUT',
		path: '/projects/{project_id}/members/{member_id}/role',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['member_id', 'path', 'member_id'],
			['confirm_self_demotion', 'query', 'confirm_self_demotion'],
			['role', 'body', 'role'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: { pattern: '^[a-z0-9-]{1,60}$', type: 'string' },
				member_id: { format: 'uuid', type: 'string' },
				confirm_self_demotion: { type: 'boolean' },
				role: { $ref: 'ProjectRole' },
			},
			required: ['member_id', 'project_id', 'role'],
		},
		output: { $ref: 'ProjectMemberRoleResponse' },
	}),
	'projects.updateProject': () => ({
		id: 'projects.updateProject',
		method: 'PATCH',
		path: '/projects/{project_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['project', 'body', 'project'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				project: {
					type: 'object',
					properties: {
						settings: {
							description:
								'Project-level settings, for example `quota`, `allowed_ips`, `enable_logical_replication`, and `maintenance_window`.',
							$ref: 'ProjectSettingsData',
						},
						name: {
							description: 'The project name',
							minLength: 1,
							maxLength: 256,
							type: 'string',
						},
						default_endpoint_settings: { $ref: 'DefaultEndpointSettings' },
						history_retention_seconds: {
							format: 'int32',
							description:
								'History window (point-in-time restore range) for all branches, in seconds. `0` disables it. Default 1 day (Free: 6 hours). Maximum depends on plan: Free 6 hours (21600), Launch 7 days (604800), Scale 30 days (2592000).',
							minimum: 0,
							maximum: 2592000,
							type: 'integer',
						},
					},
				},
			},
			required: ['project', 'project_id'],
		},
		output: {
			allOf: [
				{ $ref: 'ProjectResponse' },
				{ $ref: 'OperationsResponse' },
				{
					type: 'object',
					properties: {
						failed_restart_endpoint_ids: {
							description:
								'IDs of compute endpoints whose restarts could not be scheduled.',
							type: 'array',
							items: { type: 'string' },
						},
					},
				},
			],
		},
	}),
	'realtime.disableProjectBranchRealtime': () => ({
		id: 'realtime.disableProjectBranchRealtime',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/realtime',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'realtime.enableProjectBranchRealtime': () => ({
		id: 'realtime.enableProjectBranchRealtime',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/realtime',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['allowed_origins', 'body', 'allowed_origins'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				allowed_origins: {
					description:
						'The browser origins allowed to connect, each `http` or `https` with a host and optional port and no path. An empty list, or `*` alone, allows any origin. Omitted keeps the current or inherited value.',
					maxItems: 16,
					type: 'array',
					items: {
						minLength: 1,
						maxLength: 2048,
						pattern: '^(\\*|https?://[^/?#@,*\\s]+)$',
						type: 'string',
					},
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'realtime.getProjectBranchRealtime': () => ({
		id: 'realtime.getProjectBranchRealtime',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/realtime',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'Realtime' },
	}),
	'realtime.getProjectBranchRealtimeSecret': () => ({
		id: 'realtime.getProjectBranchRealtimeSecret',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/realtime/secret',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'RealtimeSecret' },
	}),
	'realtime.rotateProjectBranchRealtimeSecret': () => ({
		id: 'realtime.rotateProjectBranchRealtimeSecret',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/realtime/rotate_secret',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'regions.getActiveRegions': () => ({
		id: 'regions.getActiveRegions',
		method: 'GET',
		path: '/regions',
		request: 'none',
		fields: [['org_id', 'query', 'org_id']],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description:
						'Organization ID. When provided, returns only regions available to this organization. Recommended for accurate region availability.',
				},
			},
			required: [],
		},
		output: { $ref: 'ActiveRegionsResponse' },
	}),
	'roles.createProjectBranchRole': () => ({
		id: 'roles.createProjectBranchRole',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/roles',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['role', 'body', 'role'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				role: {
					description:
						'Properties of the role to create. Omitted membership_roles defaults to ["neon_superuser"]. To set attributes, explicitly send membership_roles: [].',
					required: ['name'],
					type: 'object',
					properties: {
						name: {
							description: 'The role name. Cannot exceed 63 bytes in length.',
							type: 'string',
						},
						no_login: {
							description: 'Whether to create a role that cannot login.',
							type: 'boolean',
						},
					},
				},
			},
			required: ['branch_id', 'project_id', 'role'],
		},
		output: { $ref: 'RoleOperations' },
	}),
	'roles.deleteProjectBranchRole': () => ({
		id: 'roles.deleteProjectBranchRole',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/roles/{role_name}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['role_name', 'path', 'role_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				role_name: { type: 'string', description: 'The role name' },
			},
			required: ['branch_id', 'project_id', 'role_name'],
		},
		output: {
			anyOf: [
				{ $ref: 'RoleOperations' },
				{ type: 'object', description: 'No content.' },
			],
		},
	}),
	'roles.getProjectBranchRole': () => ({
		id: 'roles.getProjectBranchRole',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/roles/{role_name}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['role_name', 'path', 'role_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				role_name: { type: 'string', description: 'The role name' },
			},
			required: ['branch_id', 'project_id', 'role_name'],
		},
		output: { $ref: 'RoleResponse' },
	}),
	'roles.getProjectBranchRolePassword': () => ({
		id: 'roles.getProjectBranchRolePassword',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/roles/{role_name}/reveal_password',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['role_name', 'path', 'role_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				role_name: { type: 'string', description: 'The role name' },
			},
			required: ['branch_id', 'project_id', 'role_name'],
		},
		output: { $ref: 'RolePasswordResponse' },
	}),
	'roles.listProjectBranchRoles': () => ({
		id: 'roles.listProjectBranchRoles',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/roles',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'RolesResponse' },
	}),
	'roles.resetProjectBranchRolePassword': () => ({
		id: 'roles.resetProjectBranchRolePassword',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/roles/{role_name}/reset_password',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['role_name', 'path', 'role_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				role_name: { type: 'string', description: 'The role name' },
			},
			required: ['branch_id', 'project_id', 'role_name'],
		},
		output: { $ref: 'RoleOperations' },
	}),
	'roles.updateProjectBranchRole': () => ({
		id: 'roles.updateProjectBranchRole',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/roles/{role_name}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['role_name', 'path', 'role_name'],
			['idempotency_key', 'header', 'X-Neon-Idempotency-Key'],
			['role', 'body', 'role'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				role_name: { type: 'string', description: 'The role name' },
				idempotency_key: {
					minLength: 1,
					maxLength: 100,
					type: 'string',
					description:
						'Reuse this key when retrying the same authentication switch.',
				},
				role: {
					description:
						'Properties of the role to update. Omitted attributes and membership_roles remain unchanged. Attributes can only be set without neon_superuser membership; send membership_roles: [] to remove that membership in the same request.',
					minProperties: 1,
					additionalProperties: false,
					type: 'object',
					properties: {
						type: {
							description:
								'Use oidc for token authentication or password for a new password.',
							enum: ['password', 'oidc'],
							type: 'string',
						},
					},
				},
			},
			required: ['branch_id', 'project_id', 'role', 'role_name'],
		},
		output: { $ref: 'RoleOperations' },
	}),
	'snapshots.createSnapshot': () => ({
		id: 'snapshots.createSnapshot',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/snapshot',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['lsn', 'query', 'lsn'],
			['timestamp', 'query', 'timestamp'],
			['name', 'query', 'name'],
			['expires_at', 'query', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				lsn: {
					type: 'string',
					description:
						'The target Log Sequence Number (LSN) to take the snapshot from. Must fall within the restore window. Cannot be used with `timestamp`',
				},
				timestamp: {
					type: 'string',
					description:
						'The target timestamp for the snapshot. Must fall within the restore window. RFC 3339 format. Cannot be used with `lsn`.',
				},
				name: { type: 'string', description: 'A name for the snapshot.' },
				expires_at: {
					type: 'string',
					description:
						'The time at which the snapshot will be automatically deleted. RFC 3339 format.',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: {
			required: ['snapshot', 'operations'],
			type: 'object',
			properties: {
				snapshot: { $ref: 'Snapshot' },
				operations: { type: 'array', items: { $ref: 'Operation' } },
			},
		},
	}),
	'snapshots.deleteSnapshot': () => ({
		id: 'snapshots.deleteSnapshot',
		method: 'DELETE',
		path: '/projects/{project_id}/snapshots/{snapshot_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['snapshot_id', 'path', 'snapshot_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				snapshot_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The snapshot ID',
				},
			},
			required: ['project_id', 'snapshot_id'],
		},
		output: { $ref: 'OperationsResponse' },
	}),
	'snapshots.getSnapshotSchedule': () => ({
		id: 'snapshots.getSnapshotSchedule',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/backup_schedule',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'BackupSchedule' },
	}),
	'snapshots.listSnapshots': () => ({
		id: 'snapshots.listSnapshots',
		method: 'GET',
		path: '/projects/{project_id}/snapshots',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
			},
			required: ['project_id'],
		},
		output: {
			required: ['snapshots'],
			type: 'object',
			properties: { snapshots: { type: 'array', items: { $ref: 'Snapshot' } } },
		},
	}),
	'snapshots.restoreSnapshot': () => ({
		id: 'snapshots.restoreSnapshot',
		method: 'POST',
		path: '/projects/{project_id}/snapshots/{snapshot_id}/restore',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['snapshot_id', 'path', 'snapshot_id'],
			['name', 'query', 'name'],
			['body_name', 'body', 'name'],
			['target_branch_id', 'body', 'target_branch_id'],
			['finalize_restore', 'body', 'finalize_restore'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				snapshot_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The snapshot ID',
				},
				name: {
					type: 'string',
					description:
						'Deprecated. Use the `name` field in the request body instead. Removal scheduled for November 29, 2025. A name for the newly restored branch. If omitted, a default name will be generated.',
				},
				body_name: {
					description:
						'A name for the newly restored branch. If not provided, the server generates a unique name for the branch automatically.',
					type: 'string',
				},
				target_branch_id: {
					description:
						"ID of the branch to restore the snapshot into. Defaults to the snapshot's source branch (`snapshot.source_branch_id`); fails if that cannot be determined.",
					type: 'string',
				},
				finalize_restore: {
					description:
						'Set to `true` to finalize the restore operation immediately. This will complete the restore and move any associated computes to the new branch, similar to the `finalizeRestoreBranch` operation. Defaults to `false` to allow previewing the restored snapshot data first.',
					type: 'boolean',
				},
			},
			required: ['project_id', 'snapshot_id'],
		},
		output: {
			allOf: [
				{ $ref: 'BranchResponse' },
				{ $ref: 'EndpointsOptionalResponse' },
				{ $ref: 'OperationsResponse' },
			],
		},
	}),
	'snapshots.setSnapshotSchedule': () => ({
		id: 'snapshots.setSnapshotSchedule',
		method: 'PUT',
		path: '/projects/{project_id}/branches/{branch_id}/backup_schedule',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['schedule', 'body', 'schedule'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The branch ID',
				},
				schedule: {
					description:
						'List of schedule entries defining the backup frequency. At least one entry is required.',
					type: 'array',
					items: { $ref: 'BackupScheduleItem' },
				},
			},
			required: ['branch_id', 'project_id', 'schedule'],
		},
		output: { $ref: 'EmptyResponse' },
	}),
	'snapshots.updateSnapshot': () => ({
		id: 'snapshots.updateSnapshot',
		method: 'PATCH',
		path: '/projects/{project_id}/snapshots/{snapshot_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['snapshot_id', 'path', 'snapshot_id'],
			['snapshot', 'body', 'snapshot'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				snapshot_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The snapshot ID',
				},
				snapshot: {
					description:
						'Fields to update on the snapshot. Updatable fields include `name` and `expires_at`.',
					type: 'object',
					properties: {
						name: {
							description: 'Human-readable label for the snapshot.',
							type: 'string',
						},
						expires_at: {
							format: 'date-time',
							nullable: true,
							description:
								'The date and time when the snapshot will expire. Omit to leave the current expiration unchanged. Send `null` to clear the expiration so the snapshot never expires. A future timestamp sets the absolute expiration.',
							type: 'string',
						},
					},
				},
			},
			required: ['project_id', 'snapshot', 'snapshot_id'],
		},
		output: {
			required: ['snapshot'],
			type: 'object',
			properties: { snapshot: { $ref: 'Snapshot' } },
		},
	}),
	'storage.createProjectBranchBucket': () => ({
		id: 'storage.createProjectBranchBucket',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/buckets',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['name', 'body', 'name'],
			['access_level', 'body', 'access_level'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				name: {
					description: 'The bucket name.',
					minLength: 1,
					maxLength: 255,
					type: 'string',
				},
				access_level: {
					description:
						'Access level for the bucket. Defaults to `private`. Set to `public_read` to allow anonymous `GetObject`/`HeadObject` on objects in this bucket. For organizations on the per-project role model, creating a `public_read` bucket requires the project Admin role or an organization API key.',
					enum: ['private', 'public_read'],
					type: 'string',
				},
			},
			required: ['branch_id', 'name', 'project_id'],
		},
		output: { $ref: 'BucketResponse' },
	}),
	'storage.deleteProjectBranchBucket': () => ({
		id: 'storage.deleteProjectBranchBucket',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/buckets/{bucket_name}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['bucket_name', 'path', 'bucket_name'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				bucket_name: {
					minLength: 1,
					maxLength: 255,
					type: 'string',
					description: 'The bucket name',
				},
			},
			required: ['branch_id', 'bucket_name', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'storage.deleteProjectBranchBucketObject': () => ({
		id: 'storage.deleteProjectBranchBucketObject',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/buckets/{bucket_name}/objects/{object_key}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['bucket_name', 'path', 'bucket_name'],
			['object_key', 'path', 'object_key'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				bucket_name: {
					minLength: 1,
					maxLength: 255,
					type: 'string',
					description: 'The bucket name',
				},
				object_key: {
					minLength: 1,
					maxLength: 1024,
					type: 'string',
					description:
						'The object key. Keys may contain `/`; the `/` characters of nested keys must be percent-encoded (`%2F`) in the path segment.',
				},
			},
			required: ['branch_id', 'bucket_name', 'object_key', 'project_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'storage.deleteProjectBranchBucketObjectsByPrefix': () => ({
		id: 'storage.deleteProjectBranchBucketObjectsByPrefix',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/buckets/{bucket_name}/objects-by-prefix',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['bucket_name', 'path', 'bucket_name'],
			['prefix', 'query', 'prefix'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				bucket_name: {
					minLength: 1,
					maxLength: 255,
					type: 'string',
					description: 'The bucket name',
				},
				prefix: {
					minLength: 1,
					maxLength: 1024,
					type: 'string',
					description:
						'The key prefix (folder) to delete. Must be non-empty and end with `/`. Every object on this branch whose key starts with this prefix is soft-deleted.',
				},
			},
			required: ['branch_id', 'bucket_name', 'prefix', 'project_id'],
		},
		output: { $ref: 'BucketObjectsDeletePrefixResponse' },
	}),
	'storage.getProjectBranchBucketObject': () => ({
		id: 'storage.getProjectBranchBucketObject',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/buckets/{bucket_name}/objects/{object_key}/download',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['bucket_name', 'path', 'bucket_name'],
			['object_key', 'path', 'object_key'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				bucket_name: {
					minLength: 1,
					maxLength: 255,
					type: 'string',
					description: 'The bucket name',
				},
				object_key: {
					minLength: 1,
					maxLength: 1024,
					type: 'string',
					description:
						'The object key. Keys may contain `/`; the `/` characters of nested keys must be percent-encoded (`%2F`) in the path segment.',
				},
			},
			required: ['branch_id', 'bucket_name', 'object_key', 'project_id'],
		},
		output: { type: 'string', description: 'The object contents.' },
	}),
	'storage.getProjectBranchStorage': () => ({
		id: 'storage.getProjectBranchStorage',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/storage',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'BranchStorage' },
	}),
	'storage.listProjectBranchBucketObjects': () => ({
		id: 'storage.listProjectBranchBucketObjects',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/buckets/{bucket_name}/objects',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['bucket_name', 'path', 'bucket_name'],
			['prefix', 'query', 'prefix'],
			['delimiter', 'query', 'delimiter'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				bucket_name: {
					minLength: 1,
					maxLength: 255,
					type: 'string',
					description: 'The bucket name',
				},
				prefix: {
					type: 'string',
					description: 'Only list objects whose key starts with this prefix.',
				},
				delimiter: {
					type: 'string',
					description:
						'Collapse keys sharing a common prefix up to the first occurrence of this delimiter (typically `/`) into the `folders` array.',
				},
				cursor: {
					type: 'string',
					description:
						'Opaque pagination cursor returned as `next_cursor` by a previous call. Resume listing after the last item of the previous page.',
				},
				limit: {
					format: 'int32',
					minimum: 1,
					maximum: 1000,
					type: 'integer',
					description: 'Maximum number of items (objects + folders) to return.',
				},
			},
			required: ['branch_id', 'bucket_name', 'project_id'],
		},
		output: { $ref: 'BucketObjectsListResponse' },
	}),
	'storage.listProjectBranchBuckets': () => ({
		id: 'storage.listProjectBranchBuckets',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/buckets',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'BucketsListResponse' },
	}),
	'storage.presignProjectBranchBucketObject': () => ({
		id: 'storage.presignProjectBranchBucketObject',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/buckets/{bucket_name}/objects/{object_key}/presign',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['bucket_name', 'path', 'bucket_name'],
			['object_key', 'path', 'object_key'],
			['operation', 'body', 'operation'],
			['content_type', 'body', 'content_type'],
			['expires_in_seconds', 'body', 'expires_in_seconds'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				bucket_name: {
					minLength: 1,
					maxLength: 255,
					type: 'string',
					description: 'The bucket name',
				},
				object_key: {
					minLength: 1,
					maxLength: 1024,
					type: 'string',
					description:
						'The object key. Keys may contain `/`; the `/` characters of nested keys must be percent-encoded (`%2F`) in the path segment.',
				},
				operation: {
					description:
						'The transfer direction. `upload` returns a presigned `PUT` URL; `download` returns a presigned `GET` URL.',
					enum: ['upload', 'download'],
					type: 'string',
				},
				content_type: {
					description:
						'The `Content-Type` to bind into the signed request. Only meaningful for `upload`: when set, the caller MUST send the same `Content-Type` header on the `PUT`, and the value is echoed back in the response `headers`. Ignored for `download`.',
					type: 'string',
				},
				expires_in_seconds: {
					format: 'int64',
					description:
						'How long the presigned URL stays valid, in seconds. Defaults to 900 (15 minutes); capped at 604800 (7 days).',
					minimum: 1,
					maximum: 604800,
					type: 'integer',
				},
			},
			required: [
				'branch_id',
				'bucket_name',
				'object_key',
				'operation',
				'project_id',
			],
		},
		output: { $ref: 'PresignResponse' },
	}),
	'triggers.createProjectBranchTrigger': () => ({
		id: 'triggers.createProjectBranchTrigger',
		method: 'POST',
		path: '/projects/{project_id}/branches/{branch_id}/triggers',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['type', 'body', 'type'],
			['function_slug', 'body', 'function_slug'],
			['name', 'body', 'name'],
			['function_path', 'body', 'function_path'],
			['schedule', 'body', 'schedule'],
			['enabled', 'body', 'enabled'],
			['storage_object_created', 'body', 'storage_object_created'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				type: {
					anyOf: [
						{
							description: 'Trigger type discriminator.',
							enum: ['schedule'],
							type: 'string',
						},
						{
							description: 'Trigger type discriminator.',
							enum: ['storage_object_created'],
							type: 'string',
						},
					],
				},
				function_slug: {
					description: 'The branch-local Function slug to invoke.',
					pattern: '^[a-z0-9]{1,20}$',
					type: 'string',
				},
				name: {
					description:
						'Human-readable name, unique among triggers visible on the branch.',
					minLength: 1,
					maxLength: 256,
					type: 'string',
				},
				function_path: {
					description: 'Path passed to the target Function. Defaults to `/`.',
					minLength: 1,
					maxLength: 2048,
					type: 'string',
				},
				schedule: { $ref: 'FunctionTriggerSchedule' },
				enabled: {
					anyOf: [
						{
							description: 'Whether future occurrences should be scheduled.',
							type: 'boolean',
						},
						{
							description:
								'Whether successful matching uploads should invoke the Function.',
							type: 'boolean',
						},
					],
				},
				storage_object_created: { $ref: 'FunctionTriggerStorageObjectCreated' },
			},
			required: ['branch_id', 'function_slug', 'name', 'project_id', 'type'],
		},
		output: { $ref: 'TriggerResponse' },
	}),
	'triggers.deleteProjectBranchTrigger': () => ({
		id: 'triggers.deleteProjectBranchTrigger',
		method: 'DELETE',
		path: '/projects/{project_id}/branches/{branch_id}/triggers/{trigger_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['trigger_id', 'path', 'trigger_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				trigger_id: {
					$ref: 'TriggerID',
					description: 'The opaque, project-wide trigger ID',
				},
			},
			required: ['branch_id', 'project_id', 'trigger_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'triggers.getProjectBranchTrigger': () => ({
		id: 'triggers.getProjectBranchTrigger',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/triggers/{trigger_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['trigger_id', 'path', 'trigger_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				trigger_id: {
					$ref: 'TriggerID',
					description: 'The opaque, project-wide trigger ID',
				},
			},
			required: ['branch_id', 'project_id', 'trigger_id'],
		},
		output: { $ref: 'TriggerResponse' },
	}),
	'triggers.listProjectBranchTriggers': () => ({
		id: 'triggers.listProjectBranchTriggers',
		method: 'GET',
		path: '/projects/{project_id}/branches/{branch_id}/triggers',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
			},
			required: ['branch_id', 'project_id'],
		},
		output: { $ref: 'TriggersListResponse' },
	}),
	'triggers.updateProjectBranchTrigger': () => ({
		id: 'triggers.updateProjectBranchTrigger',
		method: 'PATCH',
		path: '/projects/{project_id}/branches/{branch_id}/triggers/{trigger_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['branch_id', 'path', 'branch_id'],
			['trigger_id', 'path', 'trigger_id'],
			['type', 'body', 'type'],
			['function_slug', 'body', 'function_slug'],
			['name', 'body', 'name'],
			['function_path', 'body', 'function_path'],
			['schedule', 'body', 'schedule'],
			['enabled', 'body', 'enabled'],
			['storage_object_created', 'body', 'storage_object_created'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				branch_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon branch ID',
				},
				trigger_id: {
					$ref: 'TriggerID',
					description: 'The opaque, project-wide trigger ID',
				},
				type: {
					anyOf: [
						{
							description:
								'Trigger type discriminator; it does not change the trigger type.',
							enum: ['schedule'],
							type: 'string',
						},
						{
							description:
								'Trigger type discriminator; it does not change the trigger type.',
							enum: ['storage_object_created'],
							type: 'string',
						},
					],
				},
				function_slug: {
					description: 'Replacement branch-local Function slug.',
					pattern: '^[a-z0-9]{1,20}$',
					type: 'string',
				},
				name: { minLength: 1, maxLength: 256, type: 'string' },
				function_path: { minLength: 1, maxLength: 2048, type: 'string' },
				schedule: { $ref: 'FunctionTriggerSchedule' },
				enabled: {
					anyOf: [
						{
							description: 'True enables and false disables future scheduling.',
							type: 'boolean',
						},
						{
							description:
								'True enables and false disables future matching uploads.',
							type: 'boolean',
						},
					],
				},
				storage_object_created: { $ref: 'FunctionTriggerStorageObjectCreated' },
			},
			required: ['branch_id', 'project_id', 'trigger_id', 'type'],
		},
		output: { $ref: 'TriggerResponse' },
	}),
	'users.getCurrentUserInfo': () => ({
		id: 'users.getCurrentUserInfo',
		method: 'GET',
		path: '/users/me',
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'CurrentUserInfoResponse' },
	}),
	'users.getCurrentUserOrganizations': () => ({
		id: 'users.getCurrentUserOrganizations',
		method: 'GET',
		path: '/users/me/organizations',
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'OrganizationsResponse' },
	}),
	'vpc.assignOrganizationVPCEndpoint': () => ({
		id: 'vpc.assignOrganizationVPCEndpoint',
		method: 'POST',
		path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
		request: 'json',
		fields: [
			['org_id', 'path', 'org_id'],
			['region_id', 'path', 'region_id'],
			['vpc_endpoint_id', 'path', 'vpc_endpoint_id'],
			['label', 'body', 'label'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				region_id: {
					type: 'string',
					description:
						'The Neon region ID. Azure regions are currently not supported.',
				},
				vpc_endpoint_id: { type: 'string', description: 'The VPC endpoint ID' },
				label: {
					description:
						'Human-readable name for the VPC endpoint assignment, used to identify it within the organization.',
					type: 'string',
				},
			},
			required: ['label', 'org_id', 'region_id', 'vpc_endpoint_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'vpc.assignProjectVPCEndpoint': () => ({
		id: 'vpc.assignProjectVPCEndpoint',
		method: 'POST',
		path: '/projects/{project_id}/vpc_endpoints/{vpc_endpoint_id}',
		request: 'json',
		fields: [
			['project_id', 'path', 'project_id'],
			['vpc_endpoint_id', 'path', 'vpc_endpoint_id'],
			['label', 'body', 'label'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				vpc_endpoint_id: { type: 'string', description: 'The VPC endpoint ID' },
				label: {
					description:
						'Human-readable name for the VPC endpoint assignment, used to identify it within the organization.',
					type: 'string',
				},
			},
			required: ['label', 'project_id', 'vpc_endpoint_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'vpc.deleteOrganizationVPCEndpoint': () => ({
		id: 'vpc.deleteOrganizationVPCEndpoint',
		method: 'DELETE',
		path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
		request: 'none',
		fields: [
			['org_id', 'path', 'org_id'],
			['region_id', 'path', 'region_id'],
			['vpc_endpoint_id', 'path', 'vpc_endpoint_id'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				region_id: {
					type: 'string',
					description:
						'The Neon region ID. Azure regions are currently not supported.',
				},
				vpc_endpoint_id: { type: 'string', description: 'The VPC endpoint ID' },
			},
			required: ['org_id', 'region_id', 'vpc_endpoint_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'vpc.deleteProjectVPCEndpoint': () => ({
		id: 'vpc.deleteProjectVPCEndpoint',
		method: 'DELETE',
		path: '/projects/{project_id}/vpc_endpoints/{vpc_endpoint_id}',
		request: 'none',
		fields: [
			['project_id', 'path', 'project_id'],
			['vpc_endpoint_id', 'path', 'vpc_endpoint_id'],
		],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
				vpc_endpoint_id: { type: 'string', description: 'The VPC endpoint ID' },
			},
			required: ['project_id', 'vpc_endpoint_id'],
		},
		output: { type: 'object', description: 'No content.' },
	}),
	'vpc.getOrganizationVPCEndpointDetails': () => ({
		id: 'vpc.getOrganizationVPCEndpointDetails',
		method: 'GET',
		path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
		request: 'none',
		fields: [
			['org_id', 'path', 'org_id'],
			['region_id', 'path', 'region_id'],
			['vpc_endpoint_id', 'path', 'vpc_endpoint_id'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				region_id: {
					type: 'string',
					description:
						'The Neon region ID. Azure regions are currently not supported.',
				},
				vpc_endpoint_id: { type: 'string', description: 'The VPC endpoint ID' },
			},
			required: ['org_id', 'region_id', 'vpc_endpoint_id'],
		},
		output: { $ref: 'VPCEndpointDetails' },
	}),
	'vpc.getRegionVPCEndpointServices': () => ({
		id: 'vpc.getRegionVPCEndpointServices',
		method: 'GET',
		path: '/regions/{region_id}/vpc_endpoint_services',
		request: 'none',
		fields: [
			['region_id', 'path', 'region_id'],
			['org_id', 'query', 'org_id'],
		],
		input: {
			type: 'object',
			properties: {
				region_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'Cloud region (for example, `aws-us-east-1`).',
				},
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description:
						'Organization ID. When provided, the region must be available to this organization. Recommended for accurate region availability.',
				},
			},
			required: ['region_id'],
		},
		output: { $ref: 'RegionVPCEndpointServicesResponse' },
	}),
	'vpc.listOrganizationVPCEndpoints': () => ({
		id: 'vpc.listOrganizationVPCEndpoints',
		method: 'GET',
		path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints',
		request: 'none',
		fields: [
			['org_id', 'path', 'org_id'],
			['region_id', 'path', 'region_id'],
		],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
				region_id: { type: 'string', description: 'The Neon region ID' },
			},
			required: ['org_id', 'region_id'],
		},
		output: { $ref: 'VPCEndpointsResponse' },
	}),
	'vpc.listOrganizationVPCEndpointsAllRegions': () => ({
		id: 'vpc.listOrganizationVPCEndpointsAllRegions',
		method: 'GET',
		path: '/organizations/{org_id}/vpc/vpc_endpoints',
		request: 'none',
		fields: [['org_id', 'path', 'org_id']],
		input: {
			type: 'object',
			properties: {
				org_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon organization ID',
				},
			},
			required: ['org_id'],
		},
		output: { $ref: 'VPCEndpointsWithRegionResponse' },
	}),
	'vpc.listProjectVPCEndpoints': () => ({
		id: 'vpc.listProjectVPCEndpoints',
		method: 'GET',
		path: '/projects/{project_id}/vpc_endpoints',
		request: 'none',
		fields: [['project_id', 'path', 'project_id']],
		input: {
			type: 'object',
			properties: {
				project_id: {
					pattern: '^[a-z0-9-]{1,60}$',
					type: 'string',
					description: 'The Neon project ID',
				},
			},
			required: ['project_id'],
		},
		output: { $ref: 'VPCEndpointsResponse' },
	}),
};
