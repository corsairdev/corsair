export const routes = {
	'audioClip.loadAudioClip': {
		method: 'POST',
		path: '/players/{playerId}/audioClip',
		query: [],
		description:
			'Schedule a chime or stream on one player. High priority clips can interrupt other sounds.',
		riskLevel: 'destructive',
	},
	'audioClip.subscribe': {
		method: 'POST',
		path: '/players/{playerId}/audioClip/subscription',
		query: [],
		description:
			'Start audioClip notifications for this target on the registered application callback. Register a callback on the developer app first or Sonos returns 403. Renew within three days.',
		riskLevel: 'write',
	},
	'audioClip.unsubscribe': {
		method: 'DELETE',
		path: '/players/{playerId}/audioClip/subscription',
		query: [],
		description:
			'Stop audioClip notifications for this target on the registered application callback.',
		riskLevel: 'write',
	},
	'favorites.getFavorites': {
		method: 'GET',
		path: '/households/{householdId}/favorites',
		query: [],
		description: 'List saved favorites and their version for a household.',
		riskLevel: 'read',
	},
	'favorites.loadFavorite': {
		method: 'POST',
		path: '/groups/{groupId}/favorites',
		query: [],
		description:
			'Load a favorite, appending by default. Playback can start immediately.',
		riskLevel: 'write',
	},
	'favorites.replaceQueue': {
		method: 'POST',
		path: '/groups/{groupId}/favorites',
		query: [],
		description:
			'Replace the entire queue with this favorite. Playback can start immediately.',
		riskLevel: 'destructive',
	},
	'favorites.subscribe': {
		method: 'POST',
		path: '/households/{householdId}/favorites/subscription',
		query: [],
		description:
			'Start favorites notifications for this target on the registered application callback. Register a callback on the developer app first or Sonos returns 403. Renew within three days.',
		riskLevel: 'write',
	},
	'favorites.unsubscribe': {
		method: 'DELETE',
		path: '/households/{householdId}/favorites/subscription',
		query: [],
		description:
			'Stop favorites notifications for this target on the registered application callback.',
		riskLevel: 'write',
	},
	'groups.createGroup': {
		method: 'POST',
		path: '/households/{householdId}/groups/createGroup',
		query: [],
		description:
			'Form a new group from players. They leave their current groups.',
		riskLevel: 'destructive',
	},
	'groups.getGroups': {
		method: 'GET',
		path: '/households/{householdId}/groups',
		query: ['includeDeviceInfo'],
		description:
			'Discover players, capabilities and current groups. Include device details when needed.',
		riskLevel: 'read',
	},
	'groups.modifyGroupMembers': {
		method: 'POST',
		path: '/groups/{groupId}/groups/modifyGroupMembers',
		query: [],
		description:
			'Add or remove players from the group. This can move them out of other groups.',
		riskLevel: 'destructive',
	},
	'groups.setGroupMembers': {
		method: 'POST',
		path: '/groups/{groupId}/groups/setGroupMembers',
		query: [],
		description:
			'Replace group membership with the supplied players and areas.',
		riskLevel: 'destructive',
	},
	'groups.subscribe': {
		method: 'POST',
		path: '/households/{householdId}/groups/subscription',
		query: [],
		description:
			'Start groups notifications for this target on the registered application callback. Register a callback on the developer app first or Sonos returns 403. Renew within three days.',
		riskLevel: 'write',
	},
	'groups.unsubscribe': {
		method: 'DELETE',
		path: '/households/{householdId}/groups/subscription',
		query: [],
		description:
			'Stop groups notifications for this target on the registered application callback.',
		riskLevel: 'write',
	},
	'groupVolume.getVolume': {
		method: 'GET',
		path: '/groups/{groupId}/groupVolume',
		query: [],
		description: 'Read group volume, mute and fixed state.',
		riskLevel: 'read',
	},
	'groupVolume.setMute': {
		method: 'POST',
		path: '/groups/{groupId}/groupVolume/mute',
		query: [],
		description: 'Mute or unmute the group.',
		riskLevel: 'write',
	},
	'groupVolume.setRelativeVolume': {
		method: 'POST',
		path: '/groups/{groupId}/groupVolume/relative',
		query: [],
		description: 'Raise or lower group volume by a signed amount.',
		riskLevel: 'write',
	},
	'groupVolume.setVolume': {
		method: 'POST',
		path: '/groups/{groupId}/groupVolume',
		query: [],
		description: 'Set group volume from 0 to 100.',
		riskLevel: 'write',
	},
	'groupVolume.subscribe': {
		method: 'POST',
		path: '/groups/{groupId}/groupVolume/subscription',
		query: [],
		description:
			'Start groupVolume notifications for this target on the registered application callback. Register a callback on the developer app first or Sonos returns 403. Renew within three days.',
		riskLevel: 'write',
	},
	'groupVolume.unsubscribe': {
		method: 'DELETE',
		path: '/groups/{groupId}/groupVolume/subscription',
		query: [],
		description:
			'Stop groupVolume notifications for this target on the registered application callback.',
		riskLevel: 'write',
	},
	'homeTheater.getOptions': {
		method: 'GET',
		path: '/players/{playerId}/homeTheater/options',
		query: [],
		description: 'Read night mode and speech enhancement for a theater player.',
		riskLevel: 'read',
	},
	'homeTheater.setOptions': {
		method: 'POST',
		path: '/players/{playerId}/homeTheater/options',
		query: [],
		description: 'Change night mode or speech enhancement on a theater player.',
		riskLevel: 'write',
	},
	'households.get': {
		method: 'GET',
		path: '/households/{householdId}',
		query: [],
		description: 'Look up a household by its ID.',
		riskLevel: 'read',
	},
	'households.list': {
		method: 'GET',
		path: '/households',
		query: ['connectedOnly'],
		description:
			'List households available to this account. Use connectedOnly to omit offline systems.',
		riskLevel: 'read',
	},
	'musicServiceAccounts.match': {
		method: 'POST',
		path: '/households/{householdId}/musicServiceAccounts/match',
		query: [],
		description:
			'Find a music service account using its service-specific user hash.',
		riskLevel: 'read',
	},
	'playback.getPlaybackStatus': {
		method: 'GET',
		path: '/groups/{groupId}/playback',
		query: [],
		description:
			'Read the playback state, queue item and position for a group.',
		riskLevel: 'read',
	},
	'playback.loadLineIn': {
		method: 'POST',
		path: '/groups/{groupId}/playback/lineIn',
		query: [],
		description:
			'Switch the group to a line-in source and optionally start playback.',
		riskLevel: 'destructive',
	},
	'playback.pause': {
		method: 'POST',
		path: '/groups/{groupId}/playback/pause',
		query: [],
		description: 'Pause playback on the group.',
		riskLevel: 'write',
	},
	'playback.play': {
		method: 'POST',
		path: '/groups/{groupId}/playback/play',
		query: [],
		description: 'Resume the current source on the group.',
		riskLevel: 'write',
	},
	'playback.seek': {
		method: 'POST',
		path: '/groups/{groupId}/playback/seek',
		query: [],
		description:
			'Jump to a position in milliseconds. Include the current item ID to avoid seeking a different track.',
		riskLevel: 'write',
	},
	'playback.seekRelative': {
		method: 'POST',
		path: '/groups/{groupId}/playback/seekRelative',
		query: [],
		description:
			'Move by a signed number of milliseconds in the current track.',
		riskLevel: 'write',
	},
	'playback.setPlayModes': {
		method: 'POST',
		path: '/groups/{groupId}/playback/playMode',
		query: [],
		description: 'Change repeat, shuffle or crossfade on the group.',
		riskLevel: 'write',
	},
	'playback.skipToNextTrack': {
		method: 'POST',
		path: '/groups/{groupId}/playback/skipToNextTrack',
		query: [],
		description: 'Advance to the next track.',
		riskLevel: 'write',
	},
	'playback.skipToPreviousTrack': {
		method: 'POST',
		path: '/groups/{groupId}/playback/skipToPreviousTrack',
		query: [],
		description: 'Go back to the previous track.',
		riskLevel: 'write',
	},
	'playback.subscribe': {
		method: 'POST',
		path: '/groups/{groupId}/playback/subscription',
		query: [],
		description:
			'Start playback notifications for this target on the registered application callback. Register a callback on the developer app first or Sonos returns 403. Renew within three days.',
		riskLevel: 'write',
	},
	'playback.togglePlayPause': {
		method: 'POST',
		path: '/groups/{groupId}/playback/togglePlayPause',
		query: [],
		description:
			'Switch between playing and paused. Check state before retrying.',
		riskLevel: 'write',
	},
	'playback.unsubscribe': {
		method: 'DELETE',
		path: '/groups/{groupId}/playback/subscription',
		query: [],
		description:
			'Stop playback notifications for this target on the registered application callback.',
		riskLevel: 'write',
	},
	'playbackMetadata.getMetadataStatus': {
		method: 'GET',
		path: '/groups/{groupId}/playbackMetadata',
		query: [],
		description:
			'Read current and upcoming track information. Do not retain listening history.',
		riskLevel: 'read',
	},
	'playbackMetadata.subscribe': {
		method: 'POST',
		path: '/groups/{groupId}/playbackMetadata/subscription',
		query: [],
		description:
			'Start playbackMetadata notifications for this target on the registered application callback. Register a callback on the developer app first or Sonos returns 403. Renew within three days.',
		riskLevel: 'write',
	},
	'playbackMetadata.unsubscribe': {
		method: 'DELETE',
		path: '/groups/{groupId}/playbackMetadata/subscription',
		query: [],
		description:
			'Stop playbackMetadata notifications for this target on the registered application callback.',
		riskLevel: 'write',
	},
	'playbackSession.createSession': {
		method: 'POST',
		path: '/groups/{groupId}/playbackSession',
		query: [],
		description:
			'Start or join a playback session. This can displace another source.',
		riskLevel: 'destructive',
	},
	'playbackSession.loadCloudQueue': {
		method: 'POST',
		path: '/playbackSessions/{sessionId}/playbackSession/loadCloudQueue',
		query: [],
		description:
			'Load a cloud queue from your music service into the session. May start playback.',
		riskLevel: 'destructive',
	},
	'playbackSession.loadStreamUrl': {
		method: 'POST',
		path: '/playbackSessions/{sessionId}/playbackSession/loadStreamUrl',
		query: [],
		description:
			'Replace the current source with a stream and optionally start playback.',
		riskLevel: 'destructive',
	},
	'playbackSession.refreshCloudQueue': {
		method: 'POST',
		path: '/playbackSessions/{sessionId}/playbackSession/refreshCloudQueue',
		query: [],
		description:
			'Ask the group to fetch the latest queue from the music service.',
		riskLevel: 'write',
	},
	'playbackSession.seek': {
		method: 'POST',
		path: '/playbackSessions/{sessionId}/playbackSession/seek',
		query: [],
		description:
			'Seek to a position in the session queue item. Sonos has not published this request body. Fields follow the corresponding playback command.',
		riskLevel: 'write',
	},
	'playbackSession.seekRelative': {
		method: 'POST',
		path: '/playbackSessions/{sessionId}/playbackSession/seekRelative',
		query: [],
		description:
			'Move within a session queue item by a signed offset. Sonos has not published this request body. Fields follow the corresponding playback command.',
		riskLevel: 'write',
	},
	'playbackSession.skipToItem': {
		method: 'POST',
		path: '/playbackSessions/{sessionId}/playbackSession/skipToItem',
		query: [],
		description:
			'Select a cloud queue item, optionally at a specific position.',
		riskLevel: 'write',
	},
	'playbackSession.subscribe': {
		method: 'POST',
		path: '/playbackSessions/{sessionId}/playbackSession/subscription',
		query: [],
		description:
			'Start playbackSession notifications for this target on the registered application callback. Register a callback on the developer app first or Sonos returns 403. Renew within three days.',
		riskLevel: 'write',
	},
	'playbackSession.suspend': {
		method: 'POST',
		path: '/playbackSessions/{sessionId}/playbackSession/suspend',
		query: [],
		description: 'Suspend the session and release control of the group.',
		riskLevel: 'destructive',
	},
	'playbackSession.unsubscribe': {
		method: 'DELETE',
		path: '/playbackSessions/{sessionId}/playbackSession/subscription',
		query: [],
		description:
			'Stop playbackSession notifications for this target on the registered application callback.',
		riskLevel: 'write',
	},
	'playerVolume.duck': {
		method: 'POST',
		path: '/players/{playerId}/playerVolume/duck',
		query: [],
		description:
			'Temporarily lower player volume, optionally for up to 60 seconds.',
		riskLevel: 'write',
	},
	'playerVolume.getVolume': {
		method: 'GET',
		path: '/players/{playerId}/playerVolume',
		query: [],
		description: 'Read player volume, mute and fixed state.',
		riskLevel: 'read',
	},
	'playerVolume.setMute': {
		method: 'POST',
		path: '/players/{playerId}/playerVolume/mute',
		query: [],
		description: 'Mute or unmute one player.',
		riskLevel: 'write',
	},
	'playerVolume.setRelativeVolume': {
		method: 'POST',
		path: '/players/{playerId}/playerVolume/relative',
		query: [],
		description:
			'Change player volume by a signed amount and optionally change mute state.',
		riskLevel: 'write',
	},
	'playerVolume.setVolume': {
		method: 'POST',
		path: '/players/{playerId}/playerVolume',
		query: [],
		description: 'Set player volume from 0 to 100 or change mute state.',
		riskLevel: 'write',
	},
	'playerVolume.subscribe': {
		method: 'POST',
		path: '/players/{playerId}/playerVolume/subscription',
		query: [],
		description:
			'Start playerVolume notifications for this target on the registered application callback. Register a callback on the developer app first or Sonos returns 403. Renew within three days.',
		riskLevel: 'write',
	},
	'playerVolume.unduck': {
		method: 'POST',
		path: '/players/{playerId}/playerVolume/unduck',
		query: [],
		description: 'Restore the volume after ducking.',
		riskLevel: 'write',
	},
	'playerVolume.unsubscribe': {
		method: 'DELETE',
		path: '/players/{playerId}/playerVolume/subscription',
		query: [],
		description:
			'Stop playerVolume notifications for this target on the registered application callback.',
		riskLevel: 'write',
	},
	'playlists.getPlaylists': {
		method: 'GET',
		path: '/households/{householdId}/playlists',
		query: [],
		description: 'List saved playlists and their version for a household.',
		riskLevel: 'read',
	},
	'playlists.loadPlaylist': {
		method: 'POST',
		path: '/groups/{groupId}/playlists',
		query: [],
		description:
			'Load a playlist, appending by default. Playback can start immediately.',
		riskLevel: 'write',
	},
	'playlists.replaceQueue': {
		method: 'POST',
		path: '/groups/{groupId}/playlists',
		query: [],
		description:
			'Replace the entire queue with this playlist. Playback can start immediately.',
		riskLevel: 'destructive',
	},
	'playlists.subscribe': {
		method: 'POST',
		path: '/households/{householdId}/playlists/subscription',
		query: [],
		description:
			'Start playlists notifications for this target on the registered application callback. Register a callback on the developer app first or Sonos returns 403. Renew within three days.',
		riskLevel: 'write',
	},
	'playlists.unsubscribe': {
		method: 'DELETE',
		path: '/households/{householdId}/playlists/subscription',
		query: [],
		description:
			'Stop playlists notifications for this target on the registered application callback.',
		riskLevel: 'write',
	},
} as const;
