import { createCorsair } from 'corsair/core';
import { hireflixEndpointMeta } from './endpoints';
import { hireflix } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [hireflix({ key, permissions: { mode: 'open' } })],
}).hireflix.api;
it('account.get sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				info: {
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					name: 'Manager',
					company: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Studio' },
				},
			},
		}),
	);
	expect(await api.account.get({})).toEqual({
		info: {
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			name: 'Manager',
			company: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Studio' },
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {},
		// https://docs.hireflix.com/tech/quickstart
		query: `query Account {
  info {
    id
    name
    company {
      id
      name
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['account.get'].riskLevel).toBe('read');
});
it('account.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.get({})).rejects.toThrow(/response/);
});
it('positions.list sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				positions: [{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Designer' }],
			},
		}),
	);
	expect(await api.positions.list({})).toEqual({
		positions: [{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Designer' }],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {},
		// https://docs.hireflix.com/tech/features/positions/fetching-positions
		query: `query Positions {
  positions {
    id
    name
    tags
    archivedAtISO
  }
}`,
	});
	expect(hireflixEndpointMeta['positions.list'].riskLevel).toBe('read');
});
it('positions.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.positions.list({})).rejects.toThrow(/response/);
});
it('positions.get sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				position: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Designer' },
			},
		}),
	);
	expect(await api.positions.get({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' })).toEqual({
		position: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Designer' },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/features/positions/fetching-positions
		query: `query Position($id: String!) {
  position(id: $id) {
    id
    name
    tags
    archivedAtISO
  }
}`,
	});
	expect(hireflixEndpointMeta['positions.get'].riskLevel).toBe('read');
});
it('positions.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.positions.get({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('positions.create sends POST with write permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				createPosition: {
					data: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Designer' },
				},
			},
		}),
	);
	expect(
		await api.positions.create({
			input: {
				name: 'Designer',
				steps: [
					{
						QA: {
							title: 'Describe a recent project',
							answerFormat: { video: {} },
						},
					},
				],
			},
		}),
	).toEqual({
		createPosition: {
			data: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Designer' },
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {
			input: {
				name: 'Designer',
				steps: [
					{
						QA: {
							title: 'Describe a recent project',
							answerFormat: { video: {} },
						},
					},
				],
			},
		},
		// https://docs.hireflix.com/tech/features/positions/bulk-creating-positions
		query: `mutation Create($input: MutationCreatePositionInput!) {
  createPosition(input: $input) {
    ... on MutationCreatePositionSuccess {
      data {
        id
        name
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['positions.create'].riskLevel).toBe('write');
});
it('positions.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.positions.create({
			input: {
				name: 'Designer',
				steps: [
					{
						QA: {
							title: 'Describe a recent project',
							answerFormat: { video: {} },
						},
					},
				],
			},
		}),
	).rejects.toThrow(/response/);
});
it('positions.update sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				updatePosition: {
					data: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Designer' },
				},
			},
		}),
	);
	expect(
		await api.positions.update({
			positionId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			name: 'Designer',
			tags: ['design'],
		}),
	).toEqual({
		updatePosition: {
			data: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Designer' },
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {
			positionId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			name: 'Designer',
			tags: ['design'],
		},
		// https://docs.hireflix.com/tech/features/positions/updating-position
		query: `mutation Edit($positionId: ID!, $name: String!, $tags: [String!], $public: Boolean) {
  updatePosition(
    input: {positionId: $positionId, name: $name, tags: $tags, public: $public}
  ) {
    ... on MutationUpdatePositionSuccess {
      data {
        id
        name
        tags
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['positions.update'].riskLevel).toBe(
		'destructive',
	);
});
it('positions.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.positions.update({
			positionId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			name: 'Designer',
			tags: ['design'],
		}),
	).rejects.toThrow(/response/);
});
it('positions.archive sends POST with write permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				archivePosition: {
					data: {
						id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
						name: 'Designer',
						archivedAtISO: '2026-03-11T10:00:00Z',
					},
				},
			},
		}),
	);
	expect(
		await api.positions.archive({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).toEqual({
		archivePosition: {
			data: {
				id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				name: 'Designer',
				archivedAtISO: '2026-03-11T10:00:00Z',
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/features/positions/archiving-position
		query: `mutation Archive($id: ID!) {
  archivePosition(input: {ID: $id}) {
    ... on MutationArchivePositionSuccess {
      data {
        id
        name
        archivedAtISO
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['positions.archive'].riskLevel).toBe('write');
});
it('positions.archive rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.positions.archive({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('positions.delete sends POST with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: { deletePosition: { data: true } } }),
		);
	expect(
		await api.positions.delete({ positionId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).toEqual({ deletePosition: { data: true } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { positionId: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/features/positions/deleting-position
		query: `mutation Delete($positionId: ID!) {
  deletePosition(input: {positionId: $positionId}) {
    ... on MutationDeletePositionSuccess {
      data
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['positions.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('positions.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.positions.delete({ positionId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('interviews.list sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				position: {
					interviewList: {
						lastCursor: 'next',
						results: [{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', stage: 'shortlisted' }],
					},
				},
			},
		}),
	);
	expect(
		await api.interviews.list({
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			lastCursor: '',
			limit: 20,
		}),
	).toEqual({
		position: {
			interviewList: {
				lastCursor: 'next',
				results: [{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', stage: 'shortlisted' }],
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', lastCursor: '', limit: 20 },
		// https://docs.hireflix.com/tech/features/interviews/list-interviews-for-position
		query: `query Interviews($id: String!, $lastCursor: String! = "", $limit: Int! = 50) {
  position(id: $id) {
    interviewList(
      input: {filter: {}, pagination: {limit: $limit, lastCursor: $lastCursor}, sort: []}
    ) {
      lastCursor
      results {
        id
        stage
        candidate {
          firstName
          lastName
          email
        }
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.list'].riskLevel).toBe('read');
});
it('interviews.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.list({
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			lastCursor: '',
			limit: 20,
		}),
	).rejects.toThrow(/response/);
});
it('interviews.get sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				interview: {
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					stage: 'shortlisted',
					stepExecutions: [
						{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', status: 'COMPLETED' },
					],
				},
			},
		}),
	);
	expect(await api.interviews.get({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' })).toEqual({
		interview: {
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			stage: 'shortlisted',
			stepExecutions: [{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', status: 'COMPLETED' }],
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/features/interviews/fetching-interview-results
		query: `query Interview($id: String!) {
  interview(id: $id) {
    id
    stage
    stepExecutions {
      ... on AdminInterviewStepQAExecution {
        id
        status
        latestAnswer {
          ... on InterviewStepQAVideoAnswer {
            video {
              ... on VideoMedia {
                url
                durationInSeconds
                transcription {
                  languageCode
                  text
                  vttSubtitles
                }
              }
            }
          }
        }
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.get'].riskLevel).toBe('read');
});
it('interviews.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.get({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('interviews.tracking sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				interview: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', trackingHistory: [] },
			},
		}),
	);
	expect(
		await api.interviews.tracking({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).toEqual({
		interview: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', trackingHistory: [] },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/webhooks/tracking-interview-funnel
		query: `query Tracking($id: String!) {
  interview(id: $id) {
    id
    trackingHistory {
      channel
      event
      date
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.tracking'].riskLevel).toBe('read');
});
it('interviews.tracking rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.tracking({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('interviews.invite sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				inviteCandidateToInterview: {
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					urls: { public: 'https://example.org/interview' },
				},
			},
		}),
	);
	expect(
		await api.interviews.invite({
			positionId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			email: 'candidate@example.org',
			firstName: 'Sam',
			disableNotifications: true,
		}),
	).toEqual({
		inviteCandidateToInterview: {
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			urls: { public: 'https://example.org/interview' },
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {
			positionId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			email: 'candidate@example.org',
			firstName: 'Sam',
			disableNotifications: true,
		},
		// https://docs.hireflix.com/tech/features/interviews/inviting-candidate
		query: `mutation Invite($positionId: String!, $email: String!, $firstName: String!, $lastName: String, $phone: String, $externalId: String, $disableNotifications: Boolean) {
  inviteCandidateToInterview(
    input: {positionId: $positionId, candidate: {email: $email, firstName: $firstName, lastName: $lastName, phone: $phone}, externalId: $externalId, disableNotifications: $disableNotifications}
  ) {
    ... on InterviewType {
      id
      urls {
        public
        short
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.invite'].riskLevel).toBe(
		'destructive',
	);
});
it('interviews.invite rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.invite({
			positionId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			email: 'candidate@example.org',
			firstName: 'Sam',
			disableNotifications: true,
		}),
	).rejects.toThrow(/response/);
});
it('interviews.shortlist sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				shortlistInterview: {
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					stage: 'shortlisted',
				},
			},
		}),
	);
	expect(
		await api.interviews.shortlist({ interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).toEqual({
		shortlistInterview: {
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			stage: 'shortlisted',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/features/interviews/updating-interview-status
		query: `mutation ChangeStage($interviewId: ID!) {
  shortlistInterview(input: {interviewId: $interviewId}) {
    ... on InterviewType {
      id
      stage
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.shortlist'].riskLevel).toBe(
		'destructive',
	);
});
it('interviews.shortlist rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.shortlist({ interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('interviews.discard sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				discardInterview: {
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					stage: 'discarded',
				},
			},
		}),
	);
	expect(
		await api.interviews.discard({ interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).toEqual({
		discardInterview: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', stage: 'discarded' },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/features/interviews/updating-interview-status
		query: `mutation ChangeStage($interviewId: ID!) {
  discardInterview(input: {interviewId: $interviewId}) {
    ... on InterviewType {
      id
      stage
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.discard'].riskLevel).toBe(
		'destructive',
	);
});
it('interviews.discard rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.discard({ interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('interviews.score sends POST with write permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				scoreInterview: {
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					score: { value: 4.5 },
				},
			},
		}),
	);
	expect(
		await api.interviews.score({
			interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			score: 4.5,
		}),
	).toEqual({
		scoreInterview: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', score: { value: 4.5 } },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa', score: 4.5 },
		// https://docs.hireflix.com/tech/features/interviews/scoring-and-commenting-interviews
		query: `mutation Score($interviewId: ID!, $score: Float) {
  scoreInterview(input: {interviewId: $interviewId, score: $score}) {
    ... on InterviewType {
      id
      score {
        value
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.score'].riskLevel).toBe('write');
});
it('interviews.score rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.score({
			interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			score: 4.5,
		}),
	).rejects.toThrow(/response/);
});
it('interviews.comment sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				commentInterview: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', comments: [] },
			},
		}),
	);
	expect(
		await api.interviews.comment({
			interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			comment: 'Review sample work.',
		}),
	).toEqual({
		commentInterview: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', comments: [] },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {
			interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			comment: 'Review sample work.',
		},
		// https://docs.hireflix.com/tech/features/interviews/scoring-and-commenting-interviews
		query: `mutation Comment($interviewId: ID!, $comment: String) {
  commentInterview(input: {interviewId: $interviewId, comment: $comment}) {
    ... on InterviewType {
      id
      comments {
        value
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.comment'].riskLevel).toBe(
		'destructive',
	);
});
it('interviews.comment rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.comment({
			interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			comment: 'Review sample work.',
		}),
	).rejects.toThrow(/response/);
});
it('interviews.share sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				shareInterview: {
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					externalLink: {
						url: 'https://example.org/share',
						expires: 1790087522560,
					},
				},
			},
		}),
	);
	expect(
		await api.interviews.share({
			interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			durationInDays: 7,
		}),
	).toEqual({
		shareInterview: {
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			externalLink: {
				url: 'https://example.org/share',
				expires: 1790087522560,
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa', durationInDays: 7 },
		// https://docs.hireflix.com/tech/features/interviews/creating-shareable-link
		query: `mutation Share($interviewId: ID!, $durationInDays: Int!) {
  shareInterview(
    input: {interviewId: $interviewId, durationInDays: $durationInDays}
  ) {
    ... on InterviewType {
      id
      externalLink {
        url
        expires
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.share'].riskLevel).toBe(
		'destructive',
	);
});
it('interviews.share rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.share({
			interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			durationInDays: 7,
		}),
	).rejects.toThrow(/response/);
});
it('interviews.delete sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				deleteInterview: { deletedInterviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
			},
		}),
	);
	expect(
		await api.interviews.delete({ interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).toEqual({
		deleteInterview: { deletedInterviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/features/interviews/deleting-interview
		query: `mutation DeleteInterview($interviewId: ID!) {
  deleteInterview(input: {interviewId: $interviewId}) {
    ... on InterviewDeletePayload {
      deletedInterviewId
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['interviews.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('interviews.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.interviews.delete({ interviewId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('templates.list sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				template: {
					list: [{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Welcome' }],
				},
			},
		}),
	);
	expect(await api.templates.list({})).toEqual({
		template: { list: [{ id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Welcome' }] },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {},
		// https://docs.hireflix.com/tech/features/templates/managing-notification-templates
		query: `query Templates {
  template(type: "email") {
    list {
      id
      name
      isDefault
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['templates.list'].riskLevel).toBe('read');
});
it('templates.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.templates.list({})).rejects.toThrow(/response/);
});
it('templates.get sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				template: {
					get: {
						id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
						name: 'Welcome',
						template: { subject: {}, body: {} },
					},
				},
			},
		}),
	);
	expect(
		await api.templates.get({ templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).toEqual({
		template: {
			get: {
				id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				name: 'Welcome',
				template: { subject: {}, body: {} },
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/features/templates/managing-notification-templates
		query: `query Template($templateId: String!) {
  template(type: "email") {
    get(id: $templateId) {
      id
      name
      template {
        subject
        body
      }
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['templates.get'].riskLevel).toBe('read');
});
it('templates.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.get({ templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('templates.clone sends POST with write permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				cloneTemplate: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Welcome' },
			},
		}),
	);
	expect(
		await api.templates.clone({
			templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			name: 'Welcome',
		}),
	).toEqual({
		cloneTemplate: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Welcome' },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Welcome' },
		// https://docs.hireflix.com/tech/features/templates/managing-notification-templates
		query: `mutation Clone($templateId: String!, $name: String!) {
  cloneTemplate(input: {id: $templateId, name: $name, type: email}) {
    id
    name
  }
}`,
	});
	expect(hireflixEndpointMeta['templates.clone'].riskLevel).toBe('write');
});
it('templates.clone rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.clone({
			templateId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			name: 'Welcome',
		}),
	).rejects.toThrow(/response/);
});
it('templates.update sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				updateEmailTemplate: {
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					name: 'Welcome',
				},
			},
		}),
	);
	expect(
		await api.templates.update({
			input: {
				id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				name: 'Welcome',
				subject: { blocks: [], entityMap: {} },
				body: { blocks: [], entityMap: {} },
			},
		}),
	).toEqual({
		updateEmailTemplate: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa', name: 'Welcome' },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {
			input: {
				id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				name: 'Welcome',
				subject: { blocks: [], entityMap: {} },
				body: { blocks: [], entityMap: {} },
			},
		},
		// https://docs.hireflix.com/tech/features/templates/managing-notification-templates
		query: `mutation EditTemplate($input: UpdateEmailTemplateInput!) {
  updateEmailTemplate(input: $input) {
    ... on TemplateGraphQLType {
      id
      name
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['templates.update'].riskLevel).toBe(
		'destructive',
	);
});
it('templates.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.update({
			input: {
				id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				name: 'Welcome',
				subject: { blocks: [], entityMap: {} },
				body: { blocks: [], entityMap: {} },
			},
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.list sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				webhooks: {
					list: [
						{
							id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
							url: 'https://example.org/events',
							events: ['interview.finish'],
							active: true,
						},
					],
				},
			},
		}),
	);
	expect(await api.webhooks.list({})).toEqual({
		webhooks: {
			list: [
				{
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					url: 'https://example.org/events',
					events: ['interview.finish'],
					active: true,
				},
			],
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {},
		// https://docs.hireflix.com/tech/webhooks/fetching-webhooks
		query: `query Webhooks {
  webhooks {
    list {
      id
      url
      events
      active
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['webhooks.list'].riskLevel).toBe('read');
});
it('webhooks.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.webhooks.list({})).rejects.toThrow(/response/);
});
it('webhooks.get sends POST with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				webhooks: {
					get: {
						id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
						url: 'https://example.org/events',
						events: ['interview.finish'],
						active: true,
					},
				},
			},
		}),
	);
	expect(await api.webhooks.get({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' })).toEqual({
		webhooks: {
			get: {
				id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				url: 'https://example.org/events',
				events: ['interview.finish'],
				active: true,
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/webhooks/fetching-webhooks
		query: `query Webhook($id: ID!) {
  webhooks {
    get(id: $id) {
      id
      url
      events
      active
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['webhooks.get'].riskLevel).toBe('read');
});
it('webhooks.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.get({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('webhooks.logs sends POST with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { webhooks: { logs: [] } } }));
	expect(
		await api.webhooks.logs({ webhookId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).toEqual({ webhooks: { logs: [] } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { webhookId: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/webhooks/webhook-delivery-logs
		query: `query Logs($webhookId: ID!) {
  webhooks {
    logs(id: $webhookId) {
      id
      date
      status
      emitter
    }
  }
}`,
	});
	expect(hireflixEndpointMeta['webhooks.logs'].riskLevel).toBe('read');
});
it('webhooks.logs rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.logs({ webhookId: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});
it('webhooks.create sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: { createWebhook: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa' } },
		}),
	);
	expect(
		await api.webhooks.create({
			url: 'https://example.org/events',
			events: ['INTERVIEW_FINISH'],
		}),
	).toEqual({ createWebhook: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa' } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {
			url: 'https://example.org/events',
			events: ['INTERVIEW_FINISH'],
		},
		// https://docs.hireflix.com/tech/webhooks/getting-started
		query: `mutation CreateWebhook($url: String!, $events: [WebhookEventType!]!) {
  createWebhook(input: {url: $url, events: $events}) {
    id
  }
}`,
	});
	expect(hireflixEndpointMeta['webhooks.create'].riskLevel).toBe('destructive');
});
it('webhooks.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.create({
			url: 'https://example.org/events',
			events: ['INTERVIEW_FINISH'],
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.update sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				updateWebhook: {
					id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
					url: 'https://example.org/events',
					events: ['interview.finish'],
					active: true,
				},
			},
		}),
	);
	expect(
		await api.webhooks.update({
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			url: 'https://example.org/events',
			events: ['INTERVIEW_FINISH'],
			active: true,
		}),
	).toEqual({
		updateWebhook: {
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			url: 'https://example.org/events',
			events: ['interview.finish'],
			active: true,
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: {
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			url: 'https://example.org/events',
			events: ['INTERVIEW_FINISH'],
			active: true,
		},
		// https://docs.hireflix.com/tech/webhooks/updating-webhook
		query: `mutation UpdateWebhook($id: ID!, $url: String, $events: [WebhookEventType!], $active: Boolean) {
  updateWebhook(input: {id: $id, url: $url, events: $events, active: $active}) {
    id
    url
    events
    active
  }
}`,
	});
	expect(hireflixEndpointMeta['webhooks.update'].riskLevel).toBe('destructive');
});
it('webhooks.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.update({
			id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			url: 'https://example.org/events',
			events: ['INTERVIEW_FINISH'],
			active: true,
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.delete sends POST with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { deleteWebhook: true } }));
	expect(await api.webhooks.delete({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' })).toEqual(
		{ deleteWebhook: true },
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.hireflix.com/me');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		variables: { id: 'aaaaaaaaaaaaaaaaaaaaaaaa' },
		// https://docs.hireflix.com/tech/webhooks/deleting-webhook
		query: `mutation DeleteWebhook($id: ID!) {
  deleteWebhook(input: {id: $id})
}`,
	});
	expect(hireflixEndpointMeta['webhooks.delete'].riskLevel).toBe('destructive');
});
it('webhooks.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.delete({ id: 'aaaaaaaaaaaaaaaaaaaaaaaa' }),
	).rejects.toThrow(/response/);
});

it('rejects changes on readonly accounts before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const client = createCorsair({
		plugins: [hireflix({ key, permissions: { mode: 'readonly' } })],
	});
	await expect(
		client.hireflix.api.positions.create({
			input: {
				name: 'Designer',
				steps: [
					{
						QA: {
							title: 'Describe a recent project',
							answerFormat: { video: {} },
						},
					},
				],
			},
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('does not replay a mutation on server failure', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.positions.create({
			input: {
				name: 'Designer',
				steps: [
					{
						QA: {
							title: 'Describe a recent project',
							answerFormat: { video: {} },
						},
					},
				],
			},
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects unexpected fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.positions.create>[0] = {
		input: {
			name: 'Designer',
			steps: [
				{
					QA: {
						title: 'Describe a recent project',
						answerFormat: { video: {} },
					},
				},
			],
		},
	};
	const input = { ...valid, unexpected: true };
	await expect(api.positions.create(input)).rejects.toThrow(/input/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects partial responses, failed mutations and invalid scores', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: { positions: [] }, errors: [{ message: key }] }),
		)
		.mockResolvedValueOnce(Response.json({ data: { deleteWebhook: false } }));
	await expect(api.positions.list({})).rejects.toThrow(
		'Invalid Hireflix GraphQL response',
	);
	await expect(api.webhooks.delete({ id: 'abc' })).rejects.toThrow(/response/);
	await expect(
		api.interviews.score({ interviewId: 'abc', score: 4.2 }),
	).rejects.toThrow(/input/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('sends an explicit null to remove a comment', async () => {
	const interviewId = 'a'.repeat(24);
	const data = { commentInterview: { id: interviewId, comments: [] } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data }));
	await expect(
		api.interviews.comment({ interviewId, comment: null }),
	).resolves.toEqual(data);
	const request = JSON.parse(String(wire.mock.calls[0]?.[1]?.body));
	expect(request.variables).toEqual({ interviewId, comment: null });
	expect(request.query).toContain('$comment: String)');
});
it('pauses a webhook without including the URL or replacing subscriptions', async () => {
	const id = 'a'.repeat(24);
	const data = {
		updateWebhook: {
			id,
			active: false,
			url: 'https://example.org/events',
			events: ['interview.finish'],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data }));
	await expect(api.webhooks.update({ id, active: false })).resolves.toEqual(
		data,
	);
	const request = JSON.parse(String(wire.mock.calls[0]?.[1]?.body));
	expect(request.variables).toEqual({ id, active: false });
	expect(request.query).toContain(
		'$id: ID!, $url: String, $events: [WebhookEventType!], $active: Boolean)',
	);
});
