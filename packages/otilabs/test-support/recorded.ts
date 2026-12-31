/**
 * Answers recorded from https://oti-labs.com on 2026-12-30, with every list cut
 * to two items.
 */
export const recorded = {
	lookup: {
		domain: 'example.com',
		report_url: 'https://oti-labs.com/report/example.com',
		registered: true,
		elapsed_ms: 3166,
		cached: {
			dns: false,
			ssl: false,
			whois: false,
			subdomains: false,
			email_security: false,
		},
		dns: {
			A: ['104.20.23.154', '172.66.147.243'],
			AAAA: ['2606:4700:10::6814:179a', '2606:4700:10::ac42:93f3'],
			MX: ['0 .'],
			TXT: ['"v=spf1 -all"', '"_k2n1y4vw3qtb4skdx9e7dxt97qrmmq9"'],
			NS: ['elliott.ns.cloudflare.com.', 'hera.ns.cloudflare.com.'],
			CAA: [],
			SOA: [
				'elliott.ns.cloudflare.com. dns.cloudflare.com. 2422151317 10000 2400 604800 1800',
			],
			networks: {
				'104.20.23.154': {
					asn: 13335,
					as_name: 'CLOUDFLARENET',
					network: 'Cloudflare, Inc.',
				},
				'172.66.147.243': {
					asn: 13335,
					as_name: 'CLOUDFLARENET',
					network: 'Cloudflare, Inc.',
				},
				'2606:4700:10::6814:179a': {
					asn: 13335,
					as_name: 'CLOUDFLARENET',
					network: 'Cloudflare, Inc.',
				},
				'2606:4700:10::ac42:93f3': {
					asn: 13335,
					as_name: 'CLOUDFLARENET',
					network: 'Cloudflare, Inc.',
				},
			},
		},
		ssl: {
			issuer: 'CN=Cloudflare TLS Issuing ECC CA 3,O=SSL Corporation,C=US',
			subject: 'CN=example.com',
			valid_from: '2026-11-24T23:48:34+00:00',
			valid_to: '2027-02-22T23:53:08+00:00',
			days_until_expiry: 54,
			serial_number: '158388522270041953327801673882476338017',
			sans: ['example.com', '*.example.com'],
			signature_algorithm: 'ecdsa-with-SHA256',
		},
		whois: {
			handle: '2336799_DOMAIN_COM-VRSN',
			ldhName: 'EXAMPLE.COM',
			status: ['client delete prohibited', 'client transfer prohibited'],
			registrar: 'RESERVED-Internet Assigned Numbers Authority',
			created: '1995-08-14T04:00:00Z',
			updated: '2026-08-14T08:01:43Z',
			expires: '2027-08-13T04:00:00Z',
			nameservers: ['ELLIOTT.NS.CLOUDFLARE.COM', 'HERA.NS.CLOUDFLARE.COM'],
			dnssec: true,
			abuse_email: null,
			abuse_phone: null,
			_source: 'iana-bootstrap:https://rdap.verisign.com/com/v1/',
		},
		subdomains: {
			count: 19845,
			live_count: null,
			returned: 2000,
			subdomains: ['0000.example.com', '001.example.com'],
			sources_used: ['history: 20000 found', 'rapiddns: 2 found'],
			pools: [
				{
					zone: '*.static.example.com',
					count: 271,
				},
				{
					zone: '*.colo.example.com',
					count: 136,
				},
			],
		},
		email_security: {
			spf: {
				present: true,
				records: ['v=spf1 -all'],
			},
			dmarc: {
				present: true,
				records: ['v=DMARC1;p=reject;sp=reject;adkim=s;aspf=s'],
				policy: 'reject',
				inherited_from: null,
			},
			dkim: {
				found: [],
				records: [],
				note: "Probed common selectors (Google, Microsoft 365, Mailchimp, SendGrid, etc.). Custom or hash-based selectors aren't auto-discoverable. A wildcard at *._domainkey answers any selector name with the same record and an empty p= (a revoked key); those answers weren't counted.",
			},
		},
	},
	lookupUnregistered: {
		domain: 'zzqx-not-registered-7781.com',
		report_url: 'https://oti-labs.com/report/zzqx-not-registered-7781.com',
		registered: false,
		note: 'zzqx-not-registered-7781.com is not registered: the registry has no record of it and it has no DNS records. It may be available to register.',
		elapsed_ms: 110,
		cached: {
			dns: false,
			ssl: false,
			whois: false,
			subdomains: false,
			email_security: false,
		},
		dns: {
			A: [],
			AAAA: [],
			MX: [],
			TXT: [],
			NS: [],
			CAA: [],
			SOA: [],
			networks: {},
		},
		ssl: {
			error:
				"no DNS records: this name doesn't resolve, so there is no certificate to read",
		},
		whois: {
			error: 'not registered: the registry has no record of this domain',
			domain: 'zzqx-not-registered-7781.com',
			attempts: [
				'iana[com]: direct status 404',
				'port43[com]: whois.verisign-grs.com no-match',
			],
		},
		subdomains: {
			count: 0,
			live_count: 0,
			returned: 0,
			subdomains: [],
			live: [],
			pools: [],
			sources_used: ['skipped: domain is not registered'],
		},
		email_security: {
			spf: {
				present: false,
				records: [],
			},
			dmarc: {
				present: false,
				records: [],
				policy: null,
				inherited_from: null,
			},
			dkim: {
				found: [],
				records: [],
				note: "Probed common selectors (Google, Microsoft 365, Mailchimp, SendGrid, etc.). Custom or hash-based selectors aren't auto-discoverable.",
			},
		},
	},
	lookupHostname: {
		domain: 'mail.example.com',
		report_url: 'https://oti-labs.com/report/mail.example.com',
		registered: null,
		note: "mail.example.com is a hostname under example.com. Hostnames have no registration of their own: the WHOIS data is example.com's.",
		elapsed_ms: 3466,
		cached: {
			dns: false,
			ssl: false,
			whois: false,
			subdomains: false,
			email_security: false,
		},
		dns: {
			A: [],
			AAAA: [],
			MX: [],
			TXT: [],
			NS: [],
			CAA: [],
			SOA: [],
			networks: {},
		},
		ssl: {
			error:
				"no DNS records: this name doesn't resolve, so there is no certificate to read",
		},
		whois: {
			handle: '2336799_DOMAIN_COM-VRSN',
			ldhName: 'EXAMPLE.COM',
			status: ['client delete prohibited', 'client transfer prohibited'],
			registrar: 'RESERVED-Internet Assigned Numbers Authority',
			created: '1995-08-14T04:00:00Z',
			updated: '2026-08-14T08:01:43Z',
			expires: '2027-08-13T04:00:00Z',
			nameservers: ['ELLIOTT.NS.CLOUDFLARE.COM', 'HERA.NS.CLOUDFLARE.COM'],
			dnssec: true,
			abuse_email: null,
			abuse_phone: null,
			_source: 'iana-bootstrap:https://rdap.verisign.com/com/v1/',
			registered_domain: 'example.com',
		},
		subdomains: {
			count: 6,
			live_count: null,
			returned: 6,
			subdomains: ['alviigo.mail.example.com', 'mail.example.com'],
			sources_used: ['thc: 6 found', 'rapiddns: 0 found'],
		},
		email_security: {
			spf: {
				present: false,
				records: [],
			},
			dmarc: {
				present: false,
				records: [],
				policy: 'reject',
				inherited_from: 'example.com',
				inherited_records: ['v=DMARC1;p=reject;sp=reject;adkim=s;aspf=s'],
			},
			dkim: {
				found: [],
				records: [],
				note: "Probed common selectors (Google, Microsoft 365, Mailchimp, SendGrid, etc.). Custom or hash-based selectors aren't auto-discoverable.",
			},
		},
	},
	whois: {
		handle: '2336799_DOMAIN_COM-VRSN',
		ldhName: 'EXAMPLE.COM',
		status: ['client delete prohibited', 'client transfer prohibited'],
		registrar: 'RESERVED-Internet Assigned Numbers Authority',
		created: '1995-08-14T04:00:00Z',
		updated: '2026-08-14T08:01:43Z',
		expires: '2027-08-13T04:00:00Z',
		nameservers: ['ELLIOTT.NS.CLOUDFLARE.COM', 'HERA.NS.CLOUDFLARE.COM'],
		dnssec: true,
		abuse_email: null,
		abuse_phone: null,
		_source: 'iana-bootstrap:https://rdap.verisign.com/com/v1/',
		report_url: 'https://oti-labs.com/report/example.com',
	},
	whoisSparse: {
		handle: null,
		ldhName: 'denic.de',
		status: ['active'],
		registrar: null,
		created: null,
		updated: '2024-12-19T13:33:43+01:00',
		expires: null,
		nameservers: ['ns1.denic.de.', 'ns2.denic.de.'],
		dnssec: true,
		abuse_email: null,
		abuse_phone: null,
		_source: 'fallback:https://rdap.denic.de/',
		report_url: 'https://oti-labs.com/report/denic.de',
	},
	whoisUnreadable: {
		error: 'all RDAP and WHOIS sources failed',
		domain: 'google.es',
		attempts: [
			'iana[es]: tld not in registry',
			'port43[es]: not used, the .es registry answers WHOIS only from addresses it has authorised',
		],
		report_url: 'https://oti-labs.com/report/google.es',
	},
	dns: {
		A: ['104.20.23.154', '172.66.147.243'],
		AAAA: ['2606:4700:10::ac42:93f3', '2606:4700:10::6814:179a'],
		MX: ['0 .'],
		TXT: ['"v=spf1 -all"', '"_k2n1y4vw3qtb4skdx9e7dxt97qrmmq9"'],
		NS: ['elliott.ns.cloudflare.com.', 'hera.ns.cloudflare.com.'],
		CAA: [],
		SOA: [
			'elliott.ns.cloudflare.com. dns.cloudflare.com. 2422151317 10000 2400 604800 1800',
		],
		networks: {
			'104.20.23.154': {
				asn: 13335,
				as_name: 'CLOUDFLARENET',
				network: 'Cloudflare, Inc.',
			},
			'172.66.147.243': {
				asn: 13335,
				as_name: 'CLOUDFLARENET',
				network: 'Cloudflare, Inc.',
			},
			'2606:4700:10::ac42:93f3': {
				asn: 13335,
				as_name: 'CLOUDFLARENET',
				network: 'Cloudflare, Inc.',
			},
			'2606:4700:10::6814:179a': {
				asn: 13335,
				as_name: 'CLOUDFLARENET',
				network: 'Cloudflare, Inc.',
			},
		},
		report_url: 'https://oti-labs.com/report/example.com',
	},
	ssl: {
		issuer: 'CN=Cloudflare TLS Issuing ECC CA 3,O=SSL Corporation,C=US',
		subject: 'CN=example.com',
		valid_from: '2026-11-24T23:48:34+00:00',
		valid_to: '2027-02-22T23:53:08+00:00',
		days_until_expiry: 54,
		serial_number: '158388522270041953327801673882476338017',
		sans: ['example.com', '*.example.com'],
		signature_algorithm: 'ecdsa-with-SHA256',
		report_url: 'https://oti-labs.com/report/example.com',
	},
	sslMissing: {
		error:
			"no DNS records: this name doesn't resolve, so there is no certificate to read",
		report_url: 'https://oti-labs.com/report/mail.example.com',
	},
	subdomainsStillSearching: {
		count: 77,
		live_count: null,
		returned: 77,
		subdomains: ['46.badge.iana.org', '50-surprise.iana.org'],
		sources_used: ['history: 77 found', 'certspotter: skipped'],
		report_url: 'https://oti-labs.com/report/iana.org',
	},
	subdomains: {
		count: 5236,
		live_count: 559,
		returned: 2000,
		subdomains: [
			'05e2f63bd7f2ed7db1a88bbd0f8577a8.api.staging.region.cloudflare.com',
			'260aa79ee6671a2020d82d68c8ee487c.api.region.cloudflare.com',
		],
		sources_used: ['rapiddns: 53 found', 'certspotter: 59 found'],
		live: [
			{
				host: '05e2f63bd7f2ed7db1a88bbd0f8577a8.api.staging.region.cloudflare.com',
				ip: '141.101.90.96',
				asn: 13335,
				as_name: 'CLOUDFLARENET',
				network: 'Cloudflare, Inc.',
			},
			{
				host: '260aa79ee6671a2020d82d68c8ee487c.api.region.cloudflare.com',
				ip: '141.101.90.96',
				asn: 13335,
				as_name: 'CLOUDFLARENET',
				network: 'Cloudflare, Inc.',
			},
		],
		pools: [
			{
				zone: '*.ns.cloudflare.com',
				count: 920,
			},
			{
				zone: '*.secondary.cloudflare.com',
				count: 252,
			},
		],
		report_url: 'https://oti-labs.com/report/cloudflare.com',
	},
	emailSecurity: {
		spf: {
			present: true,
			records: [
				'v=spf1 a mx ip4:81.91.161.53 ip4:81.91.161.54 ip6:2a02:568:102:211::1:16 ip6:2a02:568:102:211::1:17 include:mailbox.org ~all',
			],
		},
		dmarc: {
			present: true,
			records: [
				'v=DMARC1; p=reject; rua=mailto:dmarcrep@denic.de; rf=afrf; sp=reject; fo=0; ri=86400; adkim=r; aspf=r; pct=100',
			],
			policy: 'reject',
			inherited_from: null,
		},
		dkim: {
			found: ['mail'],
			records: [
				{
					selector: 'mail',
					records: [
						'v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAq6WAzg6LBh0B6eETsztxulCJNz7biMTWHsAJ4e1INlt5zSziMuUHFPM66xNvaY+sbIuXRq42W1giTOMTiGxrHUdBP0zGW1hYUaJLXd0nRXStBsZeGgeqwghcu/iN0B38aqQLK9XFZBbYqhGiQAVOJqwFgEMpHdfzje2Oo7IF9FCavk3fYP8sQqRTMoJah+1gMVa4SJoVQZICI9o1W/2nDWNB/0kqYVG8lZxY5EAzEgE4gneprnmb9GPZzAU3SOu69QfHeamU0KwM4PSUZ+a4eBMUHIMpsvGkpfyNUf8s9ctp0kRtwokdAm4H2uL9vEuBU2RS49TdTzD4qEH3JKmEWwIDAQAB',
					],
				},
			],
			note: "Probed common selectors (Google, Microsoft 365, Mailchimp, SendGrid, etc.). Custom or hash-based selectors aren't auto-discoverable.",
		},
		report_url: 'https://oti-labs.com/report/denic.de',
	},
	emailSecurityInherited: {
		spf: {
			present: false,
			records: [],
		},
		dmarc: {
			present: false,
			records: [],
			policy: 'reject',
			inherited_from: 'example.com',
			inherited_records: ['v=DMARC1;p=reject;sp=reject;adkim=s;aspf=s'],
		},
		dkim: {
			found: [],
			records: [],
			note: "Probed common selectors (Google, Microsoft 365, Mailchimp, SendGrid, etc.). Custom or hash-based selectors aren't auto-discoverable.",
		},
		report_url: 'https://oti-labs.com/report/mail.example.com',
	},
};
