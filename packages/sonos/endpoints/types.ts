import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.refine((x) => !['.', '..'].includes(x) && !/[\\/\x00-\x1f\x7f]/.test(x));
// Sonos Control API v1. Empty command successes may be {} or a zero-length body.
export const sonosEndpointInputSchemas = {
	'audioClip.loadAudioClip': z.strictObject({
		playerId: segment,
		body: z.strictObject({
			name: z.string().min(1).max(64),
			appId: z.string().min(1).max(127),
			priority: z.enum(['LOW', 'HIGH']).optional(),
			clipType: z.enum(['CHIME', 'CUSTOM', 'VOICE_ASSISTANT']).optional(),
			streamUrl: z.url({ protocol: /^https?$/ }).optional(),
			httpAuthorization: z.string().min(1).max(512).optional(),
			volume: z.number().int().min(0).max(100).optional(),
			clipLEDBehavior: z.enum(['NONE', 'WHITE_LED_QUICK_BREATHING']).optional(),
		}),
	}),
	'audioClip.subscribe': z.strictObject({ playerId: segment }),
	'audioClip.unsubscribe': z.strictObject({ playerId: segment }),
	'favorites.getFavorites': z.strictObject({ householdId: segment }),
	'favorites.loadFavorite': z.strictObject({
		groupId: segment,
		body: z.strictObject({
			favoriteId: z.string().min(1).max(36),
			action: z
				.enum(['APPEND', 'INSERT', 'INSERT_NEXT', 'PLAY_NOW'])
				.optional(),
			playModes: z
				.strictObject({
					repeat: z.boolean().optional(),
					repeatOne: z.boolean().optional(),
					shuffle: z.boolean().optional(),
					crossfade: z.boolean().optional(),
				})
				.optional(),
			playOnCompletion: z.boolean().optional(),
		}),
	}),
	'favorites.replaceQueue': z.strictObject({
		groupId: segment,
		body: z.strictObject({
			favoriteId: z.string().min(1).max(36),
			action: z.literal('REPLACE'),
			playModes: z
				.strictObject({
					repeat: z.boolean().optional(),
					repeatOne: z.boolean().optional(),
					shuffle: z.boolean().optional(),
					crossfade: z.boolean().optional(),
				})
				.optional(),
			playOnCompletion: z.boolean().optional(),
		}),
	}),
	'favorites.subscribe': z.strictObject({ householdId: segment }),
	'favorites.unsubscribe': z.strictObject({ householdId: segment }),
	'groups.createGroup': z.strictObject({
		householdId: segment,
		body: z.strictObject({
			playerIds: z.array(z.string().min(1).max(24)),
			musicContextGroupId: z.string().min(1).max(35).optional(),
			areaIds: z.array(z.string().min(1).max(36)).optional(),
		}),
	}),
	'groups.getGroups': z.strictObject({
		householdId: segment,
		includeDeviceInfo: z.boolean().optional(),
	}),
	'groups.modifyGroupMembers': z.strictObject({
		groupId: segment,
		body: z
			.strictObject({
				playerIdsToAdd: z.array(z.string().min(1).max(24)).optional(),
				playerIdsToRemove: z.array(z.string().min(1).max(24)).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'groups.setGroupMembers': z.strictObject({
		groupId: segment,
		body: z
			.strictObject({
				playerIds: z.array(z.string().min(1).max(24)).optional(),
				areaIds: z.array(z.string().min(1).max(36)).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'groups.subscribe': z.strictObject({ householdId: segment }),
	'groups.unsubscribe': z.strictObject({ householdId: segment }),
	'groupVolume.getVolume': z.strictObject({ groupId: segment }),
	'groupVolume.setMute': z.strictObject({
		groupId: segment,
		body: z.strictObject({ muted: z.boolean() }),
	}),
	'groupVolume.setRelativeVolume': z.strictObject({
		groupId: segment,
		body: z
			.strictObject({ volumeDelta: z.number().int().min(-100).max(100) })
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'groupVolume.setVolume': z.strictObject({
		groupId: segment,
		body: z
			.strictObject({ volume: z.number().int().min(0).max(100) })
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'groupVolume.subscribe': z.strictObject({ groupId: segment }),
	'groupVolume.unsubscribe': z.strictObject({ groupId: segment }),
	'homeTheater.getOptions': z.strictObject({ playerId: segment }),
	'homeTheater.setOptions': z.strictObject({
		playerId: segment,
		body: z
			.strictObject({
				nightMode: z.boolean().optional(),
				enhanceDialog: z.boolean().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'households.get': z.strictObject({ householdId: segment }),
	'households.list': z.strictObject({ connectedOnly: z.boolean().optional() }),
	'musicServiceAccounts.match': z.strictObject({
		householdId: segment,
		body: z.strictObject({
			userIdHashCode: z.string().min(1).max(256),
			nickname: z.string().min(1).max(64),
			serviceId: z.string().min(1).max(10),
			linkCode: z.string().min(1).max(1024).optional(),
			linkDeviceId: z.string().min(1).max(1024).optional(),
		}),
	}),
	'playback.getPlaybackStatus': z.strictObject({ groupId: segment }),
	'playback.loadLineIn': z.strictObject({
		groupId: segment,
		body: z
			.strictObject({
				deviceId: z.string().min(1).max(24).optional(),
				playOnCompletion: z.boolean().optional(),
			})
			.optional(),
	}),
	'playback.pause': z.strictObject({ groupId: segment }),
	'playback.play': z.strictObject({ groupId: segment }),
	'playback.seek': z.strictObject({
		groupId: segment,
		body: z.strictObject({
			itemId: z.string().min(1).max(128).optional(),
			positionMillis: z.number().int().nonnegative(),
		}),
	}),
	'playback.seekRelative': z.strictObject({
		groupId: segment,
		body: z.strictObject({
			itemId: z.string().min(1).max(128).optional(),
			deltaMillis: z.number().int(),
		}),
	}),
	'playback.setPlayModes': z.strictObject({
		groupId: segment,
		body: z
			.strictObject({
				playModes: z.strictObject({
					repeat: z.boolean().optional(),
					repeatOne: z.boolean().optional(),
					shuffle: z.boolean().optional(),
					crossfade: z.boolean().optional(),
				}),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'playback.skipToNextTrack': z.strictObject({ groupId: segment }),
	'playback.skipToPreviousTrack': z.strictObject({ groupId: segment }),
	'playback.subscribe': z.strictObject({ groupId: segment }),
	'playback.togglePlayPause': z.strictObject({ groupId: segment }),
	'playback.unsubscribe': z.strictObject({ groupId: segment }),
	'playbackMetadata.getMetadataStatus': z.strictObject({ groupId: segment }),
	'playbackMetadata.subscribe': z.strictObject({ groupId: segment }),
	'playbackMetadata.unsubscribe': z.strictObject({ groupId: segment }),
	'playbackSession.createSession': z.strictObject({
		groupId: segment,
		body: z.strictObject({
			appId: z.string().min(1).max(127),
			appContext: z.string().min(1).max(127),
			accountId: z.string().min(1).max(13).optional(),
			customData: z.string().min(1).max(1023).optional(),
		}),
	}),
	'playbackSession.loadCloudQueue': z.strictObject({
		sessionId: segment,
		body: z.strictObject({
			queueBaseUrl: z.url({ protocol: /^https?$/ }),
			httpAuthorization: z.string().min(1).max(5120).optional(),
			useHttpAuthorizationForMedia: z.boolean().optional(),
			itemId: z.string().min(1).max(128).optional(),
			queueVersion: z.string().min(1).max(64).optional(),
			positionMillis: z.number().int().nonnegative().optional(),
			playOnCompletion: z.boolean().optional(),
			trackMetadata: z
				.strictObject({
					type: z.string().min(1).max(32).optional(),
					name: z.string().min(1).max(100).optional(),
					mediaUrl: z.string().min(1).max(1024).optional(),
					imageUrl: z.string().min(1).max(1024).optional(),
					contentType: z.string().min(1).max(255).optional(),
					album: z
						.strictObject({
							name: z.string().min(1).max(127),
							artist: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					artist: z
						.strictObject({
							name: z.string().min(1).max(127),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					author: z
						.strictObject({
							name: z.string().min(1).max(127),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					book: z
						.strictObject({
							name: z.string().min(1).max(76),
							chapterCount: z.number().int().min(1).optional(),
							author: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							narrator: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
						})
						.optional(),
					narrator: z
						.strictObject({
							name: z.string().min(1).max(127),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					podcast: z
						.strictObject({
							name: z.string().min(1).max(92),
							producer: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
						})
						.optional(),
					releaseDate: z.string().min(1).max(64).optional(),
					producer: z
						.strictObject({
							name: z.string().min(1).max(127),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					episodeNumber: z.number().int().min(1).optional(),
					id: z
						.strictObject({
							serviceId: z.string().min(1).max(20).optional(),
							objectId: z.string().min(1).max(256),
							accountId: z.string().min(1).max(128).optional(),
						})
						.optional(),
					service: z
						.strictObject({
							name: z.string().min(1).max(31).optional(),
							id: z.string().min(1).max(10).optional(),
							imageUrl: z.string().min(1).max(128).optional(),
						})
						.optional(),
					durationMillis: z.number().int().min(1).optional(),
					trackNumber: z.number().int().min(1).optional(),
					chapterNumber: z.number().int().min(1).optional(),
					tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
					quality: z
						.strictObject({
							bitDepth: z.number().int().optional(),
							sampleRate: z.number().int().optional(),
							codec: z.string().min(1).max(16).optional(),
							lossless: z.boolean().optional(),
							immersive: z.boolean().optional(),
						})
						.optional(),
					replayGain: z.number().min(-13).max(13).optional(),
				})
				.optional(),
		}),
	}),
	'playbackSession.loadStreamUrl': z.strictObject({
		sessionId: segment,
		body: z.strictObject({
			streamUrl: z.url({ protocol: /^https?$/ }),
			playOnCompletion: z.boolean().optional(),
			stationMetadata: z
				.strictObject({
					name: z.string().min(1).max(100).optional(),
					type: z.string().min(1).max(48).optional(),
					id: z
						.strictObject({
							serviceId: z.string().min(1).max(20).optional(),
							objectId: z.string().min(1).max(256),
							accountId: z.string().min(1).max(128).optional(),
						})
						.optional(),
					service: z
						.strictObject({
							name: z.string().min(1).max(31).optional(),
							id: z.string().min(1).max(10).optional(),
							imageUrl: z.string().min(1).max(128).optional(),
						})
						.optional(),
					book: z
						.strictObject({
							name: z.string().min(1).max(76),
							chapterCount: z.number().int().min(1).optional(),
							author: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							narrator: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
						})
						.optional(),
					podcast: z
						.strictObject({
							name: z.string().min(1).max(92),
							producer: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
						})
						.optional(),
					imageUrl: z.string().min(1).max(1024).optional(),
					tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
				})
				.optional(),
			itemId: z.string().min(1).max(128).optional(),
		}),
	}),
	'playbackSession.refreshCloudQueue': z.strictObject({ sessionId: segment }),
	'playbackSession.seek': z.strictObject({
		sessionId: segment,
		body: z.strictObject({
			itemId: z.string().min(1).max(128).optional(),
			positionMillis: z.number().int().nonnegative(),
		}),
	}),
	'playbackSession.seekRelative': z.strictObject({
		sessionId: segment,
		body: z.strictObject({
			itemId: z.string().min(1).max(128).optional(),
			deltaMillis: z.number().int(),
		}),
	}),
	'playbackSession.skipToItem': z.strictObject({
		sessionId: segment,
		body: z.strictObject({
			itemId: z.string().min(1).max(128),
			queueVersion: z.string().min(1).max(64).optional(),
			positionMillis: z.number().int().nonnegative().optional(),
			playOnCompletion: z.boolean().optional(),
			trackMetadata: z
				.strictObject({
					type: z.string().min(1).max(32).optional(),
					name: z.string().min(1).max(100).optional(),
					mediaUrl: z.string().min(1).max(1024).optional(),
					imageUrl: z.string().min(1).max(1024).optional(),
					contentType: z.string().min(1).max(255).optional(),
					album: z
						.strictObject({
							name: z.string().min(1).max(127),
							artist: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					artist: z
						.strictObject({
							name: z.string().min(1).max(127),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					author: z
						.strictObject({
							name: z.string().min(1).max(127),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					book: z
						.strictObject({
							name: z.string().min(1).max(76),
							chapterCount: z.number().int().min(1).optional(),
							author: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							narrator: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
						})
						.optional(),
					narrator: z
						.strictObject({
							name: z.string().min(1).max(127),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					podcast: z
						.strictObject({
							name: z.string().min(1).max(92),
							producer: z
								.strictObject({
									name: z.string().min(1).max(127),
									id: z
										.strictObject({
											serviceId: z.string().min(1).max(20).optional(),
											objectId: z.string().min(1).max(256),
											accountId: z.string().min(1).max(128).optional(),
										})
										.optional(),
									tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
								})
								.optional(),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
						})
						.optional(),
					releaseDate: z.string().min(1).max(64).optional(),
					producer: z
						.strictObject({
							name: z.string().min(1).max(127),
							id: z
								.strictObject({
									serviceId: z.string().min(1).max(20).optional(),
									objectId: z.string().min(1).max(256),
									accountId: z.string().min(1).max(128).optional(),
								})
								.optional(),
							tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
						})
						.optional(),
					episodeNumber: z.number().int().min(1).optional(),
					id: z
						.strictObject({
							serviceId: z.string().min(1).max(20).optional(),
							objectId: z.string().min(1).max(256),
							accountId: z.string().min(1).max(128).optional(),
						})
						.optional(),
					service: z
						.strictObject({
							name: z.string().min(1).max(31).optional(),
							id: z.string().min(1).max(10).optional(),
							imageUrl: z.string().min(1).max(128).optional(),
						})
						.optional(),
					durationMillis: z.number().int().min(1).optional(),
					trackNumber: z.number().int().min(1).optional(),
					chapterNumber: z.number().int().min(1).optional(),
					tags: z.array(z.enum(['TAG_EXPLICIT'])).optional(),
					quality: z
						.strictObject({
							bitDepth: z.number().int().optional(),
							sampleRate: z.number().int().optional(),
							codec: z.string().min(1).max(16).optional(),
							lossless: z.boolean().optional(),
							immersive: z.boolean().optional(),
						})
						.optional(),
					replayGain: z.number().min(-13).max(13).optional(),
				})
				.optional(),
		}),
	}),
	'playbackSession.subscribe': z.strictObject({ sessionId: segment }),
	'playbackSession.suspend': z.strictObject({
		sessionId: segment,
		body: z
			.strictObject({ queueVersion: z.string().min(1).max(64).optional() })
			.optional(),
	}),
	'playbackSession.unsubscribe': z.strictObject({ sessionId: segment }),
	'playerVolume.duck': z.strictObject({
		playerId: segment,
		body: z
			.strictObject({
				durationMillis: z.number().int().min(0).max(60000).optional(),
			})
			.optional(),
	}),
	'playerVolume.getVolume': z.strictObject({ playerId: segment }),
	'playerVolume.setMute': z.strictObject({
		playerId: segment,
		body: z.strictObject({ muted: z.boolean() }),
	}),
	'playerVolume.setRelativeVolume': z.strictObject({
		playerId: segment,
		body: z
			.strictObject({
				volumeDelta: z.number().int().min(-100).max(100).optional(),
				muted: z.boolean().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'playerVolume.setVolume': z.strictObject({
		playerId: segment,
		body: z
			.strictObject({
				volume: z.number().int().min(0).max(100).optional(),
				muted: z.boolean().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'playerVolume.subscribe': z.strictObject({ playerId: segment }),
	'playerVolume.unduck': z.strictObject({ playerId: segment }),
	'playerVolume.unsubscribe': z.strictObject({ playerId: segment }),
	'playlists.getPlaylists': z.strictObject({ householdId: segment }),
	'playlists.loadPlaylist': z.strictObject({
		groupId: segment,
		body: z.strictObject({
			playlistId: z.string().min(1).max(36),
			action: z
				.enum(['APPEND', 'INSERT', 'INSERT_NEXT', 'PLAY_NOW'])
				.optional(),
			playModes: z
				.strictObject({
					repeat: z.boolean().optional(),
					repeatOne: z.boolean().optional(),
					shuffle: z.boolean().optional(),
					crossfade: z.boolean().optional(),
				})
				.optional(),
			playOnCompletion: z.boolean().optional(),
		}),
	}),
	'playlists.replaceQueue': z.strictObject({
		groupId: segment,
		body: z.strictObject({
			playlistId: z.string().min(1).max(36),
			action: z.literal('REPLACE'),
			playModes: z
				.strictObject({
					repeat: z.boolean().optional(),
					repeatOne: z.boolean().optional(),
					shuffle: z.boolean().optional(),
					crossfade: z.boolean().optional(),
				})
				.optional(),
			playOnCompletion: z.boolean().optional(),
		}),
	}),
	'playlists.subscribe': z.strictObject({ householdId: segment }),
	'playlists.unsubscribe': z.strictObject({ householdId: segment }),
};
export const sonosEndpointOutputSchemas = {
	'audioClip.loadAudioClip': z
		.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			appId: z.string().nullish(),
			priority: z.string().nullish(),
			clipType: z.string().nullish(),
			status: z.string().nullish(),
			clipLEDBehavior: z.string().nullish(),
			errorCode: z.string().nullish(),
		})
		.nullable(),
	'audioClip.subscribe': z.looseObject({}).nullable(),
	'audioClip.unsubscribe': z.looseObject({}).nullable(),
	'favorites.getFavorites': z.looseObject({
		version: z.string().nullish(),
		items: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				imageUrl: z.string().nullish(),
				service: z
					.looseObject({
						name: z.string().nullish(),
						id: z.string().nullish(),
						imageUrl: z.string().nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'favorites.replaceQueue': z.looseObject({}).nullable(),
	'favorites.loadFavorite': z.looseObject({}).nullable(),
	'favorites.subscribe': z.looseObject({}).nullable(),
	'favorites.unsubscribe': z.looseObject({}).nullable(),
	'groups.createGroup': z
		.looseObject({
			group: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					coordinatorId: z.string().nullish(),
					playbackState: z.string().nullish(),
					playerIds: z.array(z.string()).nullish(),
					areaIds: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'groups.getGroups': z.looseObject({
		groups: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					coordinatorId: z.string().nullish(),
					playbackState: z.string().nullish(),
					playerIds: z.array(z.string()).nullish(),
					areaIds: z.array(z.string()).nullish(),
				}),
			)
			.nullish()
			.transform((items) => items ?? []),
		players: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					websocketUrl: z.string().nullish(),
					softwareVersion: z.string().nullish(),
					apiVersion: z.string().nullish(),
					minApiVersion: z.string().nullish(),
					isUnregistered: z.boolean().nullish(),
					capabilities: z.array(z.string()).nullish(),
					deviceIds: z.array(z.string()).nullish(),
					devices: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								primaryDeviceId: z.string().nullish(),
								serialNumber: z.string().nullish(),
								deviceId: z.string().nullish(),
								modelDisplayName: z.string().nullish(),
								color: z.string().nullish(),
								capabilities: z.array(z.string()).nullish(),
								apiVersion: z.string().nullish(),
								minApiVersion: z.string().nullish(),
								versions: z
									.looseObject({
										controlAPI: z.array(z.json()).nullish(),
										trueplaySDK: z.array(z.json()).nullish(),
										audioTxProtocol: z.array(z.json()).nullish(),
										htAudioTxProtocol: z.array(z.json()).nullish(),
									})
									.nullish(),
								name: z.string().nullish(),
								websocketUrl: z.string().nullish(),
								softwareVersion: z.string().nullish(),
								hwVersion: z.string().nullish(),
								swGen: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		partial: z.boolean().nullish(),
	}),
	'groups.modifyGroupMembers': z
		.looseObject({
			group: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					coordinatorId: z.string().nullish(),
					playbackState: z.string().nullish(),
					playerIds: z.array(z.string()).nullish(),
					areaIds: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'groups.setGroupMembers': z
		.looseObject({
			group: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					coordinatorId: z.string().nullish(),
					playbackState: z.string().nullish(),
					playerIds: z.array(z.string()).nullish(),
					areaIds: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'groups.subscribe': z.looseObject({}).nullable(),
	'groups.unsubscribe': z.looseObject({}).nullable(),
	'groupVolume.getVolume': z.looseObject({
		volume: z.union([z.number(), z.string()]),
		muted: z.boolean().nullish(),
		fixed: z.boolean().nullish(),
	}),
	'groupVolume.setMute': z.looseObject({}).nullable(),
	'groupVolume.setRelativeVolume': z.looseObject({}).nullable(),
	'groupVolume.setVolume': z.looseObject({}).nullable(),
	'groupVolume.subscribe': z.looseObject({}).nullable(),
	'groupVolume.unsubscribe': z.looseObject({}).nullable(),
	'homeTheater.getOptions': z.looseObject({
		nightMode: z.boolean().nullish(),
		enhanceDialog: z.boolean().nullish(),
	}),
	'homeTheater.setOptions': z
		.looseObject({
			nightMode: z.boolean().nullish(),
			enhanceDialog: z.boolean().nullish(),
		})
		.nullable(),
	'households.get': z.looseObject({
		id: z.string().nullish(),
		name: z.string().nullish(),
		swVersion: z.string().nullish(),
		ownerLuid: z.string().nullish(),
	}),
	'households.list': z.looseObject({
		households: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					swVersion: z.string().nullish(),
					ownerLuid: z.string().nullish(),
				}),
			)
			.nullish()
			.transform((items) => items ?? []),
	}),
	'musicServiceAccounts.match': z
		.looseObject({
			userIdHashCode: z.string().nullish(),
			nickname: z.string().nullish(),
			id: z.string().nullish(),
			isGuest: z.boolean().nullish(),
			service: z
				.looseObject({
					name: z.string().nullish(),
					id: z.string().nullish(),
					imageUrl: z.string().nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'playback.getPlaybackStatus': z.looseObject({
		playbackState: z.string(),
		isDucking: z.boolean().nullish(),
		queueVersion: z.string().nullish(),
		itemId: z.string().nullish(),
		positionMillis: z.union([z.number(), z.string()]).nullish(),
		previousItemId: z.string().nullish(),
		previousPositionMillis: z.union([z.number(), z.string()]).nullish(),
		playModes: z
			.looseObject({
				repeat: z.boolean().nullish(),
				repeatOne: z.boolean().nullish(),
				shuffle: z.boolean().nullish(),
				crossfade: z.boolean().nullish(),
			})
			.nullish(),
		availablePlaybackActions: z
			.looseObject({
				canPlay: z.boolean().nullish(),
				canSkip: z.boolean().nullish(),
				canSkipBack: z.boolean().nullish(),
				canSkipToPrevious: z.boolean().nullish(),
				canSeek: z.boolean().nullish(),
				canPause: z.boolean().nullish(),
				canStop: z.boolean().nullish(),
				canRepeat: z.boolean().nullish(),
				canRepeatOne: z.boolean().nullish(),
				canCrossfade: z.boolean().nullish(),
				canShuffle: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'playback.loadLineIn': z.looseObject({}).nullable(),
	'playback.pause': z.looseObject({}).nullable(),
	'playback.play': z.looseObject({}).nullable(),
	'playback.seek': z.looseObject({}).nullable(),
	'playback.seekRelative': z.looseObject({}).nullable(),
	'playback.setPlayModes': z.looseObject({}).nullable(),
	'playback.skipToNextTrack': z.looseObject({}).nullable(),
	'playback.skipToPreviousTrack': z.looseObject({}).nullable(),
	'playback.subscribe': z.looseObject({}).nullable(),
	'playback.togglePlayPause': z.looseObject({}).nullable(),
	'playback.unsubscribe': z.looseObject({}).nullable(),
	'playbackMetadata.getMetadataStatus': z.looseObject({
		container: z
			.looseObject({
				name: z.string().nullish(),
				type: z.string().nullish(),
				id: z
					.looseObject({
						serviceId: z.string().nullish(),
						objectId: z.string().nullish(),
						accountId: z.string().nullish(),
					})
					.nullish(),
				service: z
					.looseObject({
						name: z.string().nullish(),
						id: z.string().nullish(),
						imageUrl: z.string().nullish(),
					})
					.nullish(),
				book: z
					.looseObject({
						name: z.string().nullish(),
						chapterCount: z.union([z.number(), z.string()]).nullish(),
						author: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						narrator: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						id: z
							.looseObject({
								serviceId: z.string().nullish(),
								objectId: z.string().nullish(),
								accountId: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				podcast: z
					.looseObject({
						name: z.string().nullish(),
						producer: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						id: z
							.looseObject({
								serviceId: z.string().nullish(),
								objectId: z.string().nullish(),
								accountId: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				imageUrl: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
			})
			.nullish(),
		currentItem: z
			.looseObject({
				id: z.string().nullish(),
				track: z
					.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
						mediaUrl: z.string().nullish(),
						imageUrl: z.string().nullish(),
						contentType: z.string().nullish(),
						album: z
							.looseObject({
								name: z.string().nullish(),
								artist: z
									.looseObject({
										name: z.string().nullish(),
										id: z
											.looseObject({
												serviceId: z.string().nullish(),
												objectId: z.string().nullish(),
												accountId: z.string().nullish(),
											})
											.nullish(),
										tags: z.array(z.string()).nullish(),
									})
									.nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						artist: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						author: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						book: z
							.looseObject({
								name: z.string().nullish(),
								chapterCount: z.union([z.number(), z.string()]).nullish(),
								author: z
									.looseObject({
										name: z.string().nullish(),
										id: z
											.looseObject({
												serviceId: z.string().nullish(),
												objectId: z.string().nullish(),
												accountId: z.string().nullish(),
											})
											.nullish(),
										tags: z.array(z.string()).nullish(),
									})
									.nullish(),
								narrator: z
									.looseObject({
										name: z.string().nullish(),
										id: z
											.looseObject({
												serviceId: z.string().nullish(),
												objectId: z.string().nullish(),
												accountId: z.string().nullish(),
											})
											.nullish(),
										tags: z.array(z.string()).nullish(),
									})
									.nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						narrator: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						podcast: z
							.looseObject({
								name: z.string().nullish(),
								producer: z
									.looseObject({
										name: z.string().nullish(),
										id: z
											.looseObject({
												serviceId: z.string().nullish(),
												objectId: z.string().nullish(),
												accountId: z.string().nullish(),
											})
											.nullish(),
										tags: z.array(z.string()).nullish(),
									})
									.nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						releaseDate: z.string().nullish(),
						producer: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						episodeNumber: z.union([z.number(), z.string()]).nullish(),
						id: z
							.looseObject({
								serviceId: z.string().nullish(),
								objectId: z.string().nullish(),
								accountId: z.string().nullish(),
							})
							.nullish(),
						service: z
							.looseObject({
								name: z.string().nullish(),
								id: z.string().nullish(),
								imageUrl: z.string().nullish(),
							})
							.nullish(),
						durationMillis: z.union([z.number(), z.string()]).nullish(),
						trackNumber: z.union([z.number(), z.string()]).nullish(),
						chapterNumber: z.union([z.number(), z.string()]).nullish(),
						tags: z.array(z.string()).nullish(),
						quality: z
							.looseObject({
								bitDepth: z.union([z.number(), z.string()]).nullish(),
								sampleRate: z.union([z.number(), z.string()]).nullish(),
								codec: z.string().nullish(),
								lossless: z.boolean().nullish(),
								immersive: z.boolean().nullish(),
							})
							.nullish(),
						replayGain: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				deleted: z.boolean().nullish(),
				policies: z
					.looseObject({
						canSkip: z.boolean().nullish(),
						canSkipBack: z.boolean().nullish(),
						canSkipToPrevious: z.boolean().nullish(),
						limitedSkips: z.boolean().nullish(),
						canSeek: z.boolean().nullish(),
						canSkipToItem: z.boolean().nullish(),
						canRepeat: z.boolean().nullish(),
						canRepeatOne: z.boolean().nullish(),
						canCrossfade: z.boolean().nullish(),
						canShuffle: z.boolean().nullish(),
						canResume: z.boolean().nullish(),
						pauseAtEndOfQueue: z.boolean().nullish(),
						refreshAuthWhilePaused: z.boolean().nullish(),
						showNNextTracks: z.union([z.number(), z.string()]).nullish(),
						showNPreviousTracks: z.union([z.number(), z.string()]).nullish(),
						isVisible: z.boolean().nullish(),
						notifyUserIntent: z.boolean().nullish(),
						pauseTtlSec: z.union([z.number(), z.string()]).nullish(),
						playTtlSec: z.union([z.number(), z.string()]).nullish(),
						pauseOnDuck: z.boolean().nullish(),
						skipsRemaining: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		nextItem: z
			.looseObject({
				id: z.string().nullish(),
				track: z
					.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
						mediaUrl: z.string().nullish(),
						imageUrl: z.string().nullish(),
						contentType: z.string().nullish(),
						album: z
							.looseObject({
								name: z.string().nullish(),
								artist: z
									.looseObject({
										name: z.string().nullish(),
										id: z
											.looseObject({
												serviceId: z.string().nullish(),
												objectId: z.string().nullish(),
												accountId: z.string().nullish(),
											})
											.nullish(),
										tags: z.array(z.string()).nullish(),
									})
									.nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						artist: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						author: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						book: z
							.looseObject({
								name: z.string().nullish(),
								chapterCount: z.union([z.number(), z.string()]).nullish(),
								author: z
									.looseObject({
										name: z.string().nullish(),
										id: z
											.looseObject({
												serviceId: z.string().nullish(),
												objectId: z.string().nullish(),
												accountId: z.string().nullish(),
											})
											.nullish(),
										tags: z.array(z.string()).nullish(),
									})
									.nullish(),
								narrator: z
									.looseObject({
										name: z.string().nullish(),
										id: z
											.looseObject({
												serviceId: z.string().nullish(),
												objectId: z.string().nullish(),
												accountId: z.string().nullish(),
											})
											.nullish(),
										tags: z.array(z.string()).nullish(),
									})
									.nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						narrator: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						podcast: z
							.looseObject({
								name: z.string().nullish(),
								producer: z
									.looseObject({
										name: z.string().nullish(),
										id: z
											.looseObject({
												serviceId: z.string().nullish(),
												objectId: z.string().nullish(),
												accountId: z.string().nullish(),
											})
											.nullish(),
										tags: z.array(z.string()).nullish(),
									})
									.nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						releaseDate: z.string().nullish(),
						producer: z
							.looseObject({
								name: z.string().nullish(),
								id: z
									.looseObject({
										serviceId: z.string().nullish(),
										objectId: z.string().nullish(),
										accountId: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
							})
							.nullish(),
						episodeNumber: z.union([z.number(), z.string()]).nullish(),
						id: z
							.looseObject({
								serviceId: z.string().nullish(),
								objectId: z.string().nullish(),
								accountId: z.string().nullish(),
							})
							.nullish(),
						service: z
							.looseObject({
								name: z.string().nullish(),
								id: z.string().nullish(),
								imageUrl: z.string().nullish(),
							})
							.nullish(),
						durationMillis: z.union([z.number(), z.string()]).nullish(),
						trackNumber: z.union([z.number(), z.string()]).nullish(),
						chapterNumber: z.union([z.number(), z.string()]).nullish(),
						tags: z.array(z.string()).nullish(),
						quality: z
							.looseObject({
								bitDepth: z.union([z.number(), z.string()]).nullish(),
								sampleRate: z.union([z.number(), z.string()]).nullish(),
								codec: z.string().nullish(),
								lossless: z.boolean().nullish(),
								immersive: z.boolean().nullish(),
							})
							.nullish(),
						replayGain: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				deleted: z.boolean().nullish(),
				policies: z
					.looseObject({
						canSkip: z.boolean().nullish(),
						canSkipBack: z.boolean().nullish(),
						canSkipToPrevious: z.boolean().nullish(),
						limitedSkips: z.boolean().nullish(),
						canSeek: z.boolean().nullish(),
						canSkipToItem: z.boolean().nullish(),
						canRepeat: z.boolean().nullish(),
						canRepeatOne: z.boolean().nullish(),
						canCrossfade: z.boolean().nullish(),
						canShuffle: z.boolean().nullish(),
						canResume: z.boolean().nullish(),
						pauseAtEndOfQueue: z.boolean().nullish(),
						refreshAuthWhilePaused: z.boolean().nullish(),
						showNNextTracks: z.union([z.number(), z.string()]).nullish(),
						showNPreviousTracks: z.union([z.number(), z.string()]).nullish(),
						isVisible: z.boolean().nullish(),
						notifyUserIntent: z.boolean().nullish(),
						pauseTtlSec: z.union([z.number(), z.string()]).nullish(),
						playTtlSec: z.union([z.number(), z.string()]).nullish(),
						pauseOnDuck: z.boolean().nullish(),
						skipsRemaining: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		currentShow: z
			.looseObject({
				name: z.string().nullish(),
				id: z
					.looseObject({
						serviceId: z.string().nullish(),
						objectId: z.string().nullish(),
						accountId: z.string().nullish(),
					})
					.nullish(),
				imageUrl: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
			})
			.nullish(),
		streamInfo: z.string().nullish(),
		playbackSession: z
			.looseObject({
				clientId: z.string().nullish(),
				isSuspended: z.boolean().nullish(),
				accountId: z.string().nullish(),
			})
			.nullish(),
	}),
	'playbackMetadata.subscribe': z.looseObject({}).nullable(),
	'playbackMetadata.unsubscribe': z.looseObject({}).nullable(),
	'playbackSession.createSession': z
		.looseObject({
			sessionId: z.string().nullish(),
			sessionState: z.string().nullish(),
			sessionCreated: z.boolean().nullish(),
			customData: z.string().nullish(),
		})
		.nullable(),
	'playbackSession.loadCloudQueue': z.looseObject({}).nullable(),
	'playbackSession.loadStreamUrl': z.looseObject({}).nullable(),
	'playbackSession.refreshCloudQueue': z.looseObject({}).nullable(),
	'playbackSession.seek': z.looseObject({}).nullable(),
	'playbackSession.seekRelative': z.looseObject({}).nullable(),
	'playbackSession.skipToItem': z.looseObject({}).nullable(),
	'playbackSession.subscribe': z.looseObject({}).nullable(),
	'playbackSession.suspend': z.looseObject({}).nullable(),
	'playbackSession.unsubscribe': z.looseObject({}).nullable(),
	'playerVolume.duck': z.looseObject({}).nullable(),
	'playerVolume.getVolume': z.looseObject({
		volume: z.union([z.number(), z.string()]),
		muted: z.boolean().nullish(),
		fixed: z.boolean().nullish(),
	}),
	'playerVolume.setMute': z.looseObject({}).nullable(),
	'playerVolume.setRelativeVolume': z.looseObject({}).nullable(),
	'playerVolume.setVolume': z.looseObject({}).nullable(),
	'playerVolume.subscribe': z.looseObject({}).nullable(),
	'playerVolume.unduck': z.looseObject({}).nullable(),
	'playerVolume.unsubscribe': z.looseObject({}).nullable(),
	'playlists.getPlaylists': z.looseObject({
		version: z.string().nullish(),
		playlists: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					trackCount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish()
			.transform((items) => items ?? []),
	}),
	'playlists.replaceQueue': z.looseObject({}).nullable(),
	'playlists.loadPlaylist': z.looseObject({}).nullable(),
	'playlists.subscribe': z.looseObject({}).nullable(),
	'playlists.unsubscribe': z.looseObject({}).nullable(),
};
