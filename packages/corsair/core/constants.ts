export type AllErrors =
	| 'RATE_LIMIT_ERROR'
	| 'AUTH_ERROR'
	| 'PERMISSION_ERROR'
	| 'NETWORK_ERROR'
	| 'TIMEOUT_ERROR'
	| 'SERVER_ERROR'
	| 'VALIDATION_ERROR'
	| 'NOT_FOUND_ERROR'
	| 'BAD_REQUEST_ERROR'
	| 'PARSING_ERROR'
	| 'DEFAULT'
	| (string & {});

export const BaseProviders = [
	'ablefy',
	'ably',
	'abstract',
	'abuseipdb',
	'abyssale',
	'accrediblecertificates',
	'accuweather',
	'activecampaign',
	'activepieces',
	'adafruitio',
	'adobeanalytics',
	'adobecommerce',
	'adobefirefly',
	'adobepdfservices',
	'adobesign',
	'adrapid',
	'adtraction',
	'activetrail',
	'acuityscheduling',
	'acumbamail',
	'adapty',
	'addevent',
	'addressfinder',
	'addresszen',
	'adguardhome',
	'adyen',
	'adyntel',
	'aeroleads',
	'affinda',
	'affinity',
	'aftership',
	'agencyzoom',
	'agent37',
	'agentline',
	'agentmail',
	'agentphone',
	'agentql',
	'agenty',
	'agilecrm',
	'agiled',
	'agilitycms',
	'agiloft',
	'aha',
	'ahrefs',
	'aiark',
	'aikido',
	'aimfox',
	'aimlapi',
	'aimtell',
	'airbyte',
	'aircall',
	'airflow',
	'airparser',
	'airtable',
	'airtop',
	'airwallex',
	'aivoov',
	'akta',
	'alchemy',
	'algodocs',
	'algolia',
	'alibaba',
	'allimagesai',
	'alpaca',
	'alphavantage',
	'altoviz',
	'alttextai',
	'alttextlab',
	'amara',
	'amazingmarvin',
	'amazonsellingpartner',
	'ambee',
	'ambientweather',
	'amcards',
	'amika',
	'amplitude',
	'anchorbrowser',
	'anonyflow',
	'anrok',
	'anthropic',
	'anthropicadministrator',
	'anyapi',
	'anydb',
	'anymailfinder',
	'apaleo',
	'api2pdf',
	'apibible',
	'apiflash',
	'apiframe',
	'apify',
	'apilabz',
	'apininjas',
	'apipie',
	'apisports',
	'apitemplate',
	'apollo',
	'appcues',
	'appointo',
	'appsflyer',
	'appveyor',
	'appwrite',
	'argocd',
	'arizephoenix',
	'artificialanalysis',
	'arxiv',
	'aryeo',
	'aryn',
	'asana',
	'ascora',
	'ashby',
	'asindataapi',
	'assembled',
	'assemblyai',
	'asticaai',
	'asyncinterview',
	'atera',
	'athenahealth',
	'attentive',
	'attio',
	'audd',
	'auth0',
	'authentik',
	'autobound',
	'autodesk',
	'autom',
	'avalara',
	'aviationstack',
	'aviato',
	'avoma',
	'aweber',
	'awork',
	'aws',
	'axiom',
	'axonaut',
	'ayrshare',
	'azureblobstorage',
	'azuredevops',
	'backblaze',
	'backendless',
	'bamboohr',
	'bandwidth',
	'bannerbear',
	'bart',
	'base44',
	'basecamp',
	'baselinker',
	'baserow',
	'baseten',
	'basin',
	'beaconstac',
	'beamer',
	'beds24',
	'beehiiv',
	'beeminder',
	'benchmarkemail',
	'bento',
	'benzinga',
	'bestbuy',
	'bettercontact',
	'betterproposals',
	'betterstack',
	'bexio',
	'bidsketch',
	'bigcartel',
	'bigcommerce',
	'bigdatacloud',
	'bigmailer',
	'bigmarker',
	'bigml',
	'bigpictureio',
	'bikaai',
	'billcom',
	'bingwebmaster',
	'bird',
	'birdeye',
	'bitbucket',
	'bitly',
	'bitrix24',
	'bitwarden',
	'blackbaud',
	'blackforestlabs',
	'blandai',
	'blazemeter',
	'blitzapi',
	'blocknative',
	'blockrun',
	'blooio',
	'bloomerang',
	'bluebeam',
	'bluesky',
	'boat',
	'bolcom',
	'boldsign',
	'boloforms',
	'boltiot',
	'bonsai',
	'bonzo',
	'bookingmood',
	'bookstack',
	'booqable',
	'borneo',
	'botbaba',
	'botpenguin',
	'botpress',
	'botsonic',
	'bounceban',
	'bouncer',
	'bouncify',
	'box',
	'boxd',
	'boxhero',
	'braintree',
	'braintrust',
	'brandfetch',
	'bravesearch',
	'braze',
	'breathehr',
	'breezyhr',
	'brevo',
	'brex',
	'brightdata',
	'brilliantdirectories',
	'browseai',
	'browseract',
	'browserbase',
	'browserless',
	'browsertool',
	'browseruse',
	'btcpay',
	'bubble',
	'buddyworks',
	'budibase',
	'buffer',
	'bugbug',
	'bugcrowd',
	'bugherd',
	'bugsnag',
	'builderio',
	'buildium',
	'buildkite',
	'builtwith',
	'bulkemailchecker',
	'bullhorn',
	'bunnycdn',
	'businesscentral',
	'buttondown',
	'buzzsprout',
	'bytedance',
	'byteforms',
	'cal',
	'calendly',
	'callerapi',
	'callingly',
	'callpage',
	'callrail',
	'calltrackingmetrics',
	'campaigncleaner',
	'campaignmonitor',
	'campayn',
	'canny',
	'canva',
	'canvas',
	'capsulecrm',
	'captivate',
	'capturekit',
	'carbone',
	'cardly',
	'carta',
	'cartesia',
	'cashfree',
	'castingwords',
	'cdrplatform',
	'celigo',
	'censusbureau',
	'censusdata',
	'centralstationcrm',
	'certifier',
	'certn',
	'certspotter',
	'channel3',
	'chargebee',
	'chartmogul',
	'chaser',
	'chatbase',
	'chatbotkit',
	'chatfai',
	'chatwoot',
	'chatwork',
	'checkfront',
	'checkly',
	'checkoutcom',
	'checkr',
	'checkvist',
	'chilipiper',
	'chmeetings',
	'cin7',
	'cincopa',
	'circleback',
	'circleci',
	'circleso',
	'claidai',
	'clarify',
	'classmarker',
	'clay',
	'clearout',
	'clerk',
	'cleverreach',
	'clickfunnels',
	'clickhouse',
	'clickmeeting',
	'clicksend',
	'clickup',
	'clientary',
	'clientify',
	'climatiq',
	'clio',
	'clockify',
	'cloro',
	'close',
	'cloud66',
	'cloudcart',
	'cloudconvert',
	'cloudflare',
	'cloudflareapikey',
	'cloudflarebrowserrendering',
	'cloudinary',
	'cloudlayer',
	'cloudpdf',
	'cloudsmith',
	'cloudtalk',
	'clover',
	'cloze',
	'coassemble',
	'cobot',
	'cockroachdb',
	'coda',
	'codacy',
	'codecov',
	'codeinterpreter',
	'codemagic',
	'codereadr',
	'cody',
	'cognitoforms',
	'cohere',
	'coinbase',
	'coingecko',
	'coinlayer',
	'coinmarketcal',
	'coinmarketcap',
	'coinranking',
	'collegefootballdata',
	'cometapi',
	'commas',
	'commcare',
	'commercelayer',
	'commercetools',
	'companieshouse',
	'companycam',
	'companyenrich',
	'composio',
	'conductorone',
	'configcat',
	'confluence',
	'congressgov',
	'connecteam',
	'constantcontact',
	'contactout',
	'contentdrips',
	'contentful',
	'contentfulgraphql',
	'contentsnare',
	'contentstack',
	'contentstudio',
	'contextdev',
	'contextsevenmcp',
	'controld',
	'conversiontools',
	'convertapi',
	'convex',
	'convoloai',
	'coolify',
	'copernicus',
	'copper',
	'coresignal',
	'coros',
	'cosmic',
	'countdownapi',
	'courier',
	'craftmypdf',
	'cratesio',
	'crawl4ai',
	'crawlbase',
	'creatomate',
	'creem',
	'crelate',
	'crisp',
	'cronitor',
	'crossref',
	'crowdin',
	'crowdstrike',
	'crowterminal',
	'crustdata',
	'curated',
	'currencyapi',
	'currencylayer',
	'currencyscoop',
	'currentsapi',
	'cursor',
	'customerio',
	'customgpt',
	'customjs',
	'cuttly',
	'cvent',
	'd2lbrightspace',
	'dadataru',
	'daffy',
	'daily',
	'dailybot',
	'darkeye',
	'dart',
	'data247',
	'databox',
	'databricks',
	'databuddy',
	'datacite',
	'datadog',
	'dataforseo',
	'datagma',
	'datalegion',
	'datarobot',
	'datascope',
	'dattormm',
	'dayforce',
	'daytona',
	'dbtcloud',
	'debounce',
	'deel',
	'deepgram',
	'deepimage',
	'deepl',
	'deepline',
	'deepseek',
	'defillama',
	'demio',
	'demodesk',
	'deployhq',
	'deputy',
	'descope',
	'desearch',
	'desktime',
	'detrack',
	'devcycle',
	'devinmcp',
	'devto',
	'dialmycalls',
	'dialpad',
	'dictionary',
	'didit',
	'diffbot',
	'dify',
	'digicert',
	'digistore24',
	'digitalocean',
	'digits',
	'directus',
	'discord',
	'discourse',
	'dittofeed',
	'dixa',
	'dnsfilter',
	'dnsimple',
	'docamatic',
	'dockerhub',
	'docmosis',
	'docparser',
	'docraptor',
	'docsautomator',
	'docsbotai',
	'docsumo',
	'docugenerate',
	'documenso',
	'document360',
	'documentero',
	'documint',
	'docupipe',
	'docupotion',
	'docuware',
	'docupilot',
	'docupost',
	'docuseal',
	'docusign',
	'dodopayments',
	'dokploy',
	'dolibarr',
	'domo',
	'donately',
	'doorloop',
	'doppler',
	'dopplermarketingautomation',
	'dotdigital',
	'doublehq',
	'dovetail',
	'draftable',
	'drata',
	'dreamstudio',
	'dribbble',
	'drip',
	'dripcel',
	'dromo',
	'dropbox',
	'dropboxsign',
	'dropcontact',
	'dropleads',
	'drupal',
	'dub',
	'duffel',
	'dungeonfighteronline',
	'duo',
	'dynamicmockups',
	'dynapictures',
	'dynatrace',
	'e2b',
	'eagledoc',
	'easypost',
	'ebay',
	'echtpost',
	'ecologi',
	'edenai',
	'egnyte',
	'elasticemail',
	'elasticsearch',
	'electricitymaps',
	'eledopdf',
	'elevenlabs',
	'elorus',
	'emailable',
	'emaillistverify',
	'emailoctopus',
	'emarsys',
	'emelia',
	'employmenthero',
	'encodian',
	'endorsal',
	'engagebay',
	'enginemailer',
	'enigma',
	'enrichlayer',
	'envoy',
	'eodhd',
	'epicgames',
	'esignatures',
	'erpnext',
	'espocrm',
	'esputnik',
	'etermin',
	'etsy',
	'eurostat',
	'evenium',
	'eventbrite',
	'eventee',
	'eventzilla',
	'everhour',
	'evernote',
	'eversign',
	'everyinfra',
	'evoliz',
	'exa',
	'exactonline',
	'excel',
	'exceptionless',
	'exist',
	'expensify',
	'expo',
	'extractaai',
	'eztexting',
	'facebook',
	'facebookleadads',
	'faceup',
	'factorial',
	'fairing',
	'fal',
	'faraday',
	'fashn',
	'fastly',
	'fathom',
	'fathomai',
	'fathomanalytics',
	'fattureincloud',
	'favro',
	'feedbin',
	'feathery',
	'fellow',
	'felt',
	'fergus',
	'fiberai',
	'fibery',
	'fidel',
	'fieldpulse',
	'figma',
	'filescom',
	'filevine',
	'filloutforms',
	'filtrat',
	'finage',
	'financialdatasets',
	'findymail',
	'finerworks',
	'finlight',
	'finmei',
	'finmo',
	'finnhub',
	'firebase',
	'fireberry',
	'firecrawl',
	'fireflies',
	'fireflyiii',
	'fireworks',
	'firstbase',
	'fishaudio',
	'fitbit',
	'fivetran',
	'fixer',
	'flagsmith',
	'flatfile',
	'fleetio',
	'flexisign',
	'float',
	'floo',
	'flotiq',
	'flutterwave',
	'fluxguard',
	'fly',
	'folk',
	'followupboss',
	'fomo',
	'fooddatacentral',
	'forcemanager',
	'formbricks',
	'formcarry',
	'formcrafts',
	'formdesk',
	'formidableforms',
	'formio',
	'formsite',
	'formstackdocuments',
	'fortnox',
	'foursquare',
	'fourthwall',
	'foxyio',
	'frameio',
	'fraudlabspro',
	'fred',
	'freeagent',
	'freshbooks',
	'freshdesk',
	'freshsales',
	'freshservice',
	'frigade',
	'frigate',
	'front',
	'fullenrich',
	'fullstory',
	'fundable',
	'fundmomentum',
	'fundraiseup',
	'fuseai',
	'gagelist',
	'gamma',
	'gandi',
	'garmin',
	'gatherup',
	'gelato',
	'gem',
	'gemini',
	'genderapi',
	'genderapiio',
	'genderize',
	'genesys',
	'geoapify',
	'geocodio',
	'geokeo',
	'getaccept',
	'getdpd',
	'getleadsio',
	'getprospect',
	'getresponse',
	'gettyimages',
	'getxapi',
	'ghost',
	'giftup',
	'gigasheet',
	'giphy',
	'gitbook',
	'gitea',
	'github',
	'gitlab',
	'givebutter',
	'gladia',
	'glean',
	'gleap',
	'glide',
	'globalping',
	'glpi',
	'gmail',
	'gmailmcp',
	'gmicloud',
	'gocanvas',
	'gocardless',
	'godaddy',
	'godial',
	'gong',
	'goodbits',
	'goody',
	'googleaddressvalidation',
	'googleadmin',
	'googleads',
	'googleadsense',
	'googleanalytics',
	'googleappsscript',
	'googlebigquery',
	'googlebusinessprofile',
	'googlecalendar',
	'googlecalendarmcp',
	'googlechat',
	'googlecloud',
	'googledriveactivity',
	'googleforms',
	'googlemerchantcenter',
	'googlephotos',
	'googleclassroom',
	'googlecloudvision',
	'googlecontacts',
	'googledocs',
	'googledrive',
	'googledrivemcp',
	'googlekeep',
	'googlemaps',
	'googlemeet',
	'googleplay',
	'googlesheets',
	'googlesearchconsole',
	'googlesiteverification',
	'googleslides',
	'googletagmanager',
	'googletasks',
	'gorgias',
	'gosquared',
	'gotomeeting',
	'govee',
	'gradium',
	'grafana',
	'grain',
	'granola',
	'granolamcp',
	'graphhopper',
	'gravityforms',
	'greenhouse',
	'greptile',
	'greynoise',
	'griptape',
	'grist',
	'groqcloud',
	'growthbook',
	'gtmetrix',
	'guesty',
	'gumroad',
	'guru',
	'gusto',
	'habitica',
	'hackernews',
	'hackerone',
	'hackerrankwork',
	'hackmd',
	'hail',
	'halopsa',
	'handwrytten',
	'happyscribe',
	'hardcover',
	'harness',
	'harvest',
	'harvestapi',
	'hashnode',
	'hasura',
	'haveibeenpwned',
	'headout',
	'healthchecks',
	'heap',
	'heartbeat',
	'helicone',
	'helixdb',
	'helloasso',
	'helpdesk',
	'helpscout',
	'helpwise',
	'here',
	'heroku',
	'hetzner',
	'aiven',
	'artic',
	'bitrise',
	'chembl',
	'clinicaltrials',
	'confluent',
	'eia',
	'ensembl',
	'europepmc',
	'gbif',
	'hotmart',
	'hyros',
	'immich',
	'inngest',
	'instapage',
	'invoiceninja',
	'jellyfin',
	'jobtread',
	'jumpseller',
	'karakeep',
	'kestra',
	'kisi',
	'karbon',
	'kiwify',
	'krisp',
	'langflow',
	'learndash',
	'lessannoyingcrm',
	'litellm',
	'littlegreenlight',
	'lofty',
	'manus',
	'matomo',
	'matrix',
	'mautic',
	'mealie',
	'memberful',
	'memberpress',
	'memos',
	'meraki',
	'methodcrm',
	'metricool',
	'mindee',
	'nginxproxymanager',
	'nifty',
	'ninety',
	'ninjaforms',
	'oddsrelay',
	'officernd',
	'novu',
	'onepagecrm',
	'onfleet',
	'onshape',
	'ontraport',
	'openobserve',
	'ortto',
	'ovhcloud',
	'ownerrez',
	'paperlessngx',
	'partnerstack',
	'payloadcms',
	'pihole',
	'pipefy',
	'planday',
	'plugandpay',
	'plunk',
	'pocketbase',
	'portainer',
	'practicebetter',
	'proxmox',
	'pushpress',
	'redash',
	'repairdesk',
	'prefect',
	'productive',
	'propertyradar',
	'publer',
	'rescuetime',
	'rezdy',
	'rocketchat',
	'runware',
	'sakari',
	'saleor',
	'samcart',
	'seam',
	'sendblue',
	'sierrainteractive',
	'signoz',
	'simplybook',
	'skilljar',
	'smallestai',
	'snovio',
	'slicktext',
	'smoobu',
	'stirlingpdf',
	'strapi',
	'surveysparrow',
	'swoogo',
	'systemeio',
	'tavus',
	'tawkto',
	'teamupcalendar',
	'teamworkdesk',
	'temporal',
	'tidio',
	'trengo',
	'trilium',
	'typesense',
	'unifi',
	'hevy',
	'heypocket',
	'hex',
	'hexpm',
	'heygen',
	'heymarket',
	'heyreach',
	'heyy',
	'heyzine',
	'hibob',
	'higgsfield',
	'highlevel',
	'hireflix',
	'hitpay',
	'hive',
	'hlrlookup',
	'holded',
	'holidayapi',
	'homeassistant',
	'honeybadger',
	'honeycomb',
	'honeyhive',
	'hookdeck',
	'hostaway',
	'hostinger',
	'hotspotsystem',
	'housecallpro',
	'htmlcsstoimage',
	'htmltoimage',
	'hubplanner',
	'hubrise',
	'hubspot',
	'hubstaff',
	'huggingface',
	'humaans',
	'humanitix',
	'hunterio',
	'huntress',
	'hydradb',
	'hypeauditor',
	'hyperbrowser',
	'hystruct',
	'icloudcalendar',
	'icloudcontacts',
	'icloudmail',
	'icons8',
	'icypeas',
	'idealpostcodes',
	'identitycheck',
	'ideogram',
	'ignisign',
	'ilert',
	'ilovepdf',
	'imagekit',
	'imagior',
	'imejisio',
	'imgbb',
	'imgix',
	'impact',
	'importly',
	'inboxkit',
	'incidentio',
	'infisical',
	'inflow',
	'influxdb',
	'infobip',
	'inkbox',
	'inoreader',
	'insightly',
	'insightoai',
	'instabox',
	'instacart',
	'instagram',
	'instantly',
	'instapaper',
	'instatus',
	'intercom',
	'internetarchive',
	'intervalsicu',
	'interzoid',
	'ip2location',
	'ip2proxy',
	'ip2whois',
	'ipdataco',
	'ipinfo',
	'iplocate',
	'ipstack',
	'iqair',
	'ironclad',
	'iterable',
	'itglue',
	'jamf',
	'jazzhr',
	'jenkins',
	'jfrog',
	'jibble',
	'jigsawstack',
	'jiminny',
	'jina',
	'jinko',
	'jira',
	'jiradatacenter',
	'jiraservicemanagement',
	'jobadder',
	'jobber',
	'jobdiva',
	'jobnimbus',
	'joggai',
	'jotform',
	'jsdelivr',
	'judgeme',
	'jumpcloud',
	'junglescout',
	'justcall',
	'justworks',
	'kadoa',
	'kaggle',
	'kajabi',
	'kalshi',
	'kanbanize',
	'kanbantool',
	'kandji',
	'kapso',
	'keap',
	'keen',
	'keenable',
	'kernel',
	'keycloak',
	'keyword',
	'kibana',
	'kick',
	'kickbox',
	'kintone',
	'kit',
	'kittai',
	'klaviyo',
	'klazify',
	'kling',
	'klipfolio',
	'knack',
	'knock',
	'knowbe4',
	'kobotoolbox',
	'kofi',
	'kommo',
	'kontentai',
	'koyeb',
	'kraken',
	'krakenio',
	'krea',
	'kroger',
	'kustomer',
	'kvcore',
	'labs64netlicensing',
	'lagrowthmachine',
	'landbot',
	'langfuse',
	'langsmith',
	'languagetool',
	'laposta',
	'lark',
	'launchdarkly',
	'layerre',
	'leadboxer',
	'leadfeeder',
	'leadmagic',
	'leadocean',
	'leadsforge',
	'leadsimple',
	'leadsquared',
	'leapcrm',
	'leapsome',
	'learnworlds',
	'leewou',
	'leexi',
	'leiga',
	'lemlist',
	'lemonsqueezy',
	'leonardo',
	'letta',
	'lever',
	'lexoffice',
	'lichess',
	'lifx',
	'lightspeedretail',
	'line',
	'linear',
	'linguapop',
	'linkedin',
	'linkedpulse',
	'linkhut',
	'linkly',
	'linkup',
	'linode',
	'linq',
	'listclean',
	'listenbrainz',
	'listennotes',
	'listmonk',
	'litescrape',
	'litmos',
	'livechat',
	'livekit',
	'livesession',
	'livestorm',
	'llamacloud',
	'llmwhisperer',
	'lob',
	'lodgify',
	'logbrew',
	'logfire',
	'logodev',
	'lokalise',
	'looker',
	'lookerstudio',
	'loomio',
	'loopreturns',
	'loops',
	'lovable',
	'loyaltylion',
	'loyverse',
	'lucid',
	'lulu',
	'luma',
	'lumos',
	'lusha',
	'magichour',
	'magicpatterns',
	'mailbluster',
	'mailboxlayer',
	'mailboxvalidator',
	'mailchannels',
	'mailcheck',
	'mailchimp',
	'mailcoach',
	'maildroppa',
	'mailercheck',
	'mailercloud',
	'mailerlite',
	'mailersend',
	'mailgun',
	'mailjet',
	'mailmanapi',
	'mailslurp',
	'mailsso',
	'mailtrap',
	'mailup',
	'mailvalid',
	'maintainx',
	'make',
	'malwarebytes',
	'manatal',
	'mandrill',
	'manychat',
	'mapbox',
	'maritime',
	'marketo',
	'marketstack',
	'martllm',
	'mastodon',
	'mathpix',
	'mattermost',
	'matterport',
	'maximizer',
	'maxio',
	'mediastack',
	'meetgeek',
	'meilisearch',
	'meistertask',
	'melo',
	'mem',
	'mem0',
	'memberstack',
	'memberspace',
	'memberspot',
	'membervault',
	'mendeley',
	'mercury',
	'merriamwebsterdict',
	'meshy',
	'metaads',
	'metabase',
	'metaview',
	'metronome',
	'mezmo',
	'microsoftadvertising',
	'microsoftbookings',
	'microsoftclarity',
	'microsoftdataverse',
	'microsoftdefender',
	'microsoftentraid',
	'microsoftfabric',
	'microsoftintune',
	'microsoftplanner',
	'microsoftpurview',
	'microsoftsentinel',
	'microsofttodo',
	'mightynetworks',
	'millionphones',
	'millionverifier',
	'mimecast',
	'mindbody',
	'minerstat',
	'minimax',
	'mireye',
	'miro',
	'miru',
	'missive',
	'mistralai',
	'mitti',
	'mixmax',
	'mixpanel',
	'mobbin',
	'mocean',
	'moco',
	'modal',
	'modelry',
	'modmed',
	'mollie',
	'monday',
	'mondaymcp',
	'moneybird',
	'mongodbatlas',
	'moodle',
	'moonclerk',
	'moosend',
	'mopinion',
	'moretrees',
	'motherduck',
	'moz',
	'motion',
	'mrscraper',
	'msg91',
	'mural',
	'musicbrainz',
	'mux',
	'mxtechnologies',
	'mxtoolbox',
	'myemailverifier',
	'myob',
	'n8n',
	'nagerdate',
	'namecheap',
	'namely',
	'namsor',
	'nango',
	'nanonets',
	'nasa',
	'nasdaq',
	'nationalparks',
	'nationbuilder',
	'needle',
	'neo4j',
	'neon',
	'neoncrm',
	'netapi',
	'nethunt',
	'netlify',
	'neuronwriter',
	'netsuite',
	'neutrino',
	'newrelic',
	'ngrok',
	'niftyimages',
	'ninjaone',
	'ninox',
	'neverbounce',
	'newsapi',
	'nextcloud',
	'nextdns',
	'nmbrs',
	'noaa',
	'nocodb',
	'nocrm',
	'northflank',
	'notion',
	'nozbeteams',
	'npm',
	'ntfy',
	'nuget',
	'numverify',
	'nusiiproposals',
	'nutrient',
	'nutshell',
	'nylas',
	'ocrspace',
	'ocrwebservice',
	'octen',
	'octopusdeploy',
	'odoo',
	'ohdear',
	'okendo',
	'oksign',
	'okta',
	'ollama',
	'olostep',
	'omnisend',
	'onedesk',
	'onedrive',
	'oneflow',
	'onelogin',
	'onenote',
	'onepassword',
	'onesignal',
	'openai',
	'openalex',
	'opencage',
	'openexchangerates',
	'openfda',
	'openfoodfacts',
	'opengraph',
	'openlayer',
	'openlibrary',
	'openmeteo',
	'openproject',
	'openrouter',
	'opensea',
	'opensearch',
	'openseo',
	'openstreetmap',
	'openverse',
	'openweathermap',
	'opik',
	'opnform',
	'opoint',
	'optimizely',
	'optimoroute',
	'orb',
	'orbit',
	'orderdesk',
	'ordinal',
	'orshot',
	'oura',
	'outbounddev',
	'outline',
	'outlook',
	'outreach',
	'packagist',
	'paddle',
	'pagerduty',
	'pandadoc',
	'paradym',
	'paperform',
	'parallel',
	'parma',
	'parsehub',
	'parsera',
	'parseur',
	'parsio',
	'passcreator',
	'passslot',
	'patreon',
	'paychex',
	'paycor',
	'payfit',
	'payhere',
	'payhip',
	'paylocity',
	'paypal',
	'paystack',
	'pcloud',
	'pdf4me',
	'pdfapi',
	'pdfblocks',
	'pdfco',
	'pdfgen',
	'pdfless',
	'pdfmonkey',
	'pdfvector',
	'pdl',
	'pennylane',
	'perplexityai',
	'personio',
	'phantombuster',
	'phoneburner',
	'photoroom',
	'phrase',
	'piapi',
	'piggy',
	'pigment',
	'pinata',
	'pingdom',
	'pinecone',
	'pingone',
	'pinterest',
	'pipedream',
	'pipedrive',
	'pendo',
	'penpot',
	'perigon',
	'pipelinecrm',
	'placekey',
	'placid',
	'persistiq',
	'plaid',
	'plain',
	'persona',
	'pexels',
	'piloterr',
	'pilvio',
	'pixabay',
	'plane',
	'planetscale',
	'planly',
	'planningcenteronline',
	'platerecognizer',
	'plausible',
	'planyo',
	'pleo',
	'plivo',
	'ploid',
	'podbean',
	'podio',
	'podium',
	'pointagram',
	'pokeapi',
	'polar',
	'polygon',
	'polygonio',
	'polymarket',
	'porkbun',
	'positionstack',
	'postalytics',
	'postgrid',
	'postgridverify',
	'postiz',
	'postmark',
	'postonce',
	'powerbi',
	'powerpoint',
	'predicthq',
	'predictleads',
	'prerender',
	'prestashop',
	'printful',
	'prismic',
	'proabono',
	'posthog',
	'postman',
	'printify',
	'printnode',
	'prisma',
	'processstreet',
	'procore',
	'productboard',
	'productlane',
	'promptlayer',
	'proofly',
	'prospeo',
	'publora',
	'pubmed',
	'pulumi',
	'pumble',
	'pushbullet',
	'pushbytechulus',
	'pushinator',
	'pushover',
	'pushpaychms',
	'pylon',
	'pypi',
	'qdrant',
	'qonto',
	'quaderno',
	'qualtrics',
	'quickbase',
	'quickbooks',
	'quickenrich',
	'quicknode',
	'quire',
	'quo',
	'qwilr',
	'radar',
	'ragie',
	'ragic',
	'raindrop',
	'raisely',
	'railway',
	'ramp',
	'rapid7',
	'rawg',
	'razorpay',
	'rcsbpdb',
	'rdstation',
	'readai',
	'readme',
	'readwise',
	'realphonevalidation',
	'reamaze',
	'reapi',
	'rebrandly',
	'recallai',
	'recharge',
	'recraft',
	'recruitcrm',
	'recruitee',
	'recruiterflow',
	'recurly',
	'redcircle',
	'reddit',
	'redditads',
	'redirectpizza',
	'redmine',
	'reducto',
	'referralrock',
	'refiner',
	'reloadly',
	'remarkety',
	'remoet',
	'remoteretrieval',
	'removebg',
	'render',
	'renderform',
	'rentman',
	'repairshopr',
	'replicate',
	'replyio',
	'resend',
	'respondio',
	'retailed',
	'retellai',
	'retently',
	'retool',
	'revai',
	'revenuecat',
	'reversecontact',
	'revolt',
	'revolutbusiness',
	'ridewithgps',
	'ringcentral',
	'ringover',
	'rippling',
	'ritekit',
	'rizamo',
	'roam',
	'roboflow',
	'rocketadmin',
	'rocketlane',
	'rocketreach',
	'rollbar',
	'rootly',
	'ror',
	'rosette',
	'route4me',
	'rubygems',
	'rudderstacktransform',
	'runpod',
	'runway',
	'safetyculture',
	'sageaccounting',
	'sageintacct',
	'salesflare',
	'salesforce',
	'salesloft',
	'salesmate',
	'salesmsg',
	'samsara',
	'sanity',
	'sapconcur',
	'saperly',
	'sapsuccessfactors',
	'satismeter',
	'saucelabs',
	'savvycal',
	'scaleai',
	'scaleway',
	'scheduleonce',
	'scispace',
	'scrapecreators',
	'scrapedo',
	'scrapegraphai',
	'scrapfly',
	'scrapingant',
	'scrapingbee',
	'scrapingrabbit',
	'screenshotbase',
	'screenshotfyi',
	'screenshotone',
	'scrubby',
	'search1api',
	'searchapi',
	'seatable',
	'secedgar',
	'securitytrails',
	'segment',
	'segmetrics',
	'sellfy',
	'sellsy',
	'semanticscholar',
	'semgrep',
	'semrush',
	'sendbird',
	'sendcloud',
	'sender',
	'sendfox',
	'sendgrid',
	'sendlane',
	'sendpulse',
	'sendspark',
	'sensibo',
	'sentinelone',
	'sentry',
	'seqera',
	'sequenzy',
	'seranking',
	'serpapi',
	'serper',
	'serply',
	'serpstack',
	'serpstat',
	'serveravatar',
	'servicefusion',
	'servicem8',
	'servicenow',
	'servicetitan',
	'sevdesk',
	'sevenio',
	'sevenshifts',
	'seventeentrack',
	'sharefile',
	'sharepoint',
	'sharetribe',
	'shipbob',
	'shipday',
	'shipengine',
	'shippo',
	'shodan',
	'shopify',
	'shopline',
	'shopware',
	'shortcut',
	'shortenrest',
	'shortio',
	'shortpixel',
	'shotstack',
	'sidetracker',
	'signalwire',
	'signeasy',
	'signnow',
	'signpath',
	'signrequest',
	'signwell',
	'similarweb',
	'simlacom',
	'simpleanalytics',
	'simplekpi',
	'simplelocalize',
	'simplero',
	'simplesat',
	'sinch',
	'site24x7',
	'siteleaf',
	'sitespeakai',
	'sixtyfour',
	'skio',
	'skyfire',
	'skyvern',
	'slack',
	'slackbot',
	'slazzer',
	'slite',
	'smartlead',
	'smartrecruiters',
	'smartsheet',
	'smartsuite',
	'smolmachines',
	'smsalert',
	'smtp2go',
	'smugmug',
	'snapchat',
	'snipeit',
	'snowflake',
	'snyk',
	'socialfetch',
	'softr',
	'solapi',
	'sonarqube',
	'sonos',
	'sophoscentral',
	'sourcegraph',
	'speechmatics',
	'spendesk',
	'spider',
	'splitwise',
	'splunk',
	'spondyr',
	'spoki',
	'spotlightr',
	'spotify',
	'spreaker',
	'sproutsocial',
	'square',
	'squarespace',
	'stability',
	'stackai',
	'stackby',
	'stackexchange',
	'stannp',
	'starton',
	'statsig',
	'statuscake',
	'statuspal',
	'steel',
	'stepfun',
	'storeganise',
	'storerocket',
	'stormboard',
	'stormglass',
	'strale',
	'strava',
	'streak',
	'streamtime',
	'stripe',
	'storyblok',
	'studiobyai21labs',
	'stytch',
	'suitedash',
	'sumble',
	'sumologic',
	'superchat',
	'supermemory',
	'supersaas',
	'sumup',
	'supabase',
	'supabird',
	'supadata',
	'superset',
	'supportbee',
	'surecontact',
	'surf',
	'surfe',
	'surge',
	'surveymonkey',
	'swaggerhub',
	'suzanne',
	'svix',
	'sympla',
	'synthesia',
	'synthflowai',
	'tableau',
	'taggun',
	'tailscale',
	'talenthr',
	'talentlms',
	'tapfiliate',
	'tally',
	'taskade',
	'tave',
	'teamcity',
	'teamleader',
	'teamtailor',
	'teamup',
	'teamviewer',
	'telnyx',
	'teltel',
	'templatefox',
	'tempo',
	'tenable',
	'terraform',
	'testrail',
	'thanksio',
	'tavily',
	'taxjar',
	'tavilymcp',
	'templated',
	'textcortex',
	'teable',
	'teamcamp',
	'teams',
	'teamwork',
	'telegram',
	'textit',
	'textrazor',
	'theirstack',
	'thejobsapi',
	'theoddsapi',
	'thesportsdb',
	'thinkific',
	'threads',
	'threecx',
	'thrivecart',
	'ticketmaster',
	'tickettailor',
	'ticktick',
	'tidycal',
	'tiingo',
	'tikhub',
	'tiktok',
	'tiktokads',
	'timecamp',
	'timelinesai',
	'timelink',
	'timely',
	'timetastic',
	'tinyfish',
	'tinypng',
	'tinyurl',
	'tipalti',
	'tisane',
	'tldv',
	'todoist',
	'togetherai',
	'tomba',
	'tomorrowio',
	'tomtom',
	'toggl',
	'tokenmetrics',
	'toneden',
	'toodledo',
	'tpscheck',
	'trackingmore',
	'trakt',
	'transistor',
	'transloadit',
	'trello',
	'tremendous',
	'trestleiq',
	'triggercmd',
	'triggerdev',
	'tripadvisor',
	'triplewhale',
	'tripo',
	'trustpilot',
	'truvera',
	'tsheets',
	'tumblr',
	'turbotpipes',
	'turso',
	'tuya',
	'twelvedata',
	'twentycrm',
	'twentyfirst',
	'twentyonerisk',
	'twilio',
	'twist',
	'twitch',
	'twitter',
	'twitterapiio',
	'twitterdata',
	'twittrapi',
	'twocaptcha',
	'twochat',
	'typecast',
	'typeform',
	'typefully',
	'typesafe',
	'u301',
	'umami',
	'unbounce',
	'unione',
	'unipile',
	'uniprot',
	'unisender',
	'uniswapapi',
	'unkey',
	'unleash',
	'unsplash',
	'unstructured',
	'updownio',
	'uploadcare',
	'upstash',
	'uptimerobot',
	'urlscan',
	'uscreen',
	'userflow',
	'userlist',
	'userstack',
	'usgsearthquakes',
	'usgswater',
	'valyu',
	'vanta',
	'vapi',
	'vaquill',
	'vastai',
	'vectorshift',
	'veed',
	'veevavault',
	'vercel',
	'verifiedemail',
	'verifiemail',
	'veriphone',
	'vestaboard',
	'videoask',
	'vidyard',
	'vikunja',
	'vimeo',
	'vincere',
	'virtuous',
	'virustotal',
	'visualping',
	'vitally',
	'vivaengage',
	'vlmrun',
	'voiceflow',
	'vonage',
	'voyage',
	'vpndetection',
	'vtex',
	'vtiger',
	'vultr',
	'vwo',
	'waboxapp',
	'wachete',
	'waitwhile',
	'waiverfile',
	'wakatime',
	'walmart',
	'wati',
	'wave',
	'wealthbox',
	'weatherapi',
	'weatherstack',
	'weaviate',
	'web3career',
	'webcrawlerapi',
	'webex',
	'webflow',
	'webinargeek',
	'webscraperio',
	'webscrapingai',
	'webvizio',
	'wetravel',
	'whatconverts',
	'whatsapp',
	'whautomate',
	'whoisfreaks',
	'whoop',
	'whop',
	'wikidata',
	'wikijs',
	'wikipedia',
	'windmill',
	'winstonai',
	'wise',
	'wisprflow',
	'wistia',
	'witai',
	'wix',
	'wiza',
	'woocommerce',
	'woodpeckerco',
	'word',
	'wordpress',
	'workable',
	'workato',
	'workday',
	'workdayadaptiveplanning',
	'workflowy',
	'workfront',
	'workiom',
	'workiz',
	'workos',
	'worksnaps',
	'worldbank',
	'worldnewsapi',
	'wpforms',
	'wrike',
	'writer',
	'wufoo',
	'xai',
	'xata',
	'xendit',
	'xero',
	'xquik',
	'yandex',
	'yelp',
	'ynab',
	'youcanbookme',
	'youcom',
	'youform',
	'youtrack',
	'youtube',
	'zammad',
	'zeffy',
	'zendesk',
	'zendesksell',
	'zenefits',
	'zenrows',
	'zenserp',
	'zep',
	'zeplin',
	'zernio',
	'zerobounce',
	'zerodha',
	'zettle',
	'zigpoll',
	'zilliz',
	'zohoanalytics',
	'zohobigin',
	'zohobilling',
	'zohobookings',
	'zohobooks',
	'zohobugtracker',
	'zohocalendar',
	'zohocampaigns',
	'zohocliq',
	'zohocreator',
	'zohocrm',
	'zohodesk',
	'zohoexpense',
	'zohoforms',
	'zohofsm',
	'zohoinventory',
	'zohoinvoice',
	'zohomail',
	'zohomeeting',
	'zohopeople',
	'zohoprojects',
	'zohorecruit',
	'zohosalesiq',
	'zohosheet',
	'zohosign',
	'zohoworkdrive',
	'zoom',
	'zoominfo',
	'zotero',
	'zulip',
	'zuora',
	'zyte',
] as const;

export const ProviderDisplayNames = {
	ablefy: 'ablefy',
	ably: 'Ably',
	abstract: 'Abstract',
	abuseipdb: 'AbuseIPDB',
	abyssale: 'Abyssale',
	accrediblecertificates: 'Accredible Certificates',
	accuweather: 'AccuWeather',
	activecampaign: 'ActiveCampaign',
	activepieces: 'Activepieces',
	adafruitio: 'Adafruit IO',
	adobeanalytics: 'Adobe Analytics',
	adobecommerce: 'Adobe Commerce',
	adobefirefly: 'Adobe Firefly',
	adobepdfservices: 'Adobe PDF Services',
	adobesign: 'Adobe Acrobat Sign',
	adrapid: 'Adrapid',
	adtraction: 'Adtraction',
	activetrail: 'Active Trail',
	acuityscheduling: 'Acuity Scheduling',
	acumbamail: 'Acumbamail',
	adapty: 'Adapty',
	addevent: 'AddEvent',
	addressfinder: 'Addressfinder',
	addresszen: 'Addresszen',
	adguardhome: 'AdGuard Home',
	adyen: 'Adyen',
	adyntel: 'Adyntel',
	aeroleads: 'Aeroleads',
	affinda: 'Affinda',
	affinity: 'Affinity',
	aftership: 'AfterShip',
	agencyzoom: 'AgencyZoom',
	agent37: 'Agent37',
	agentline: 'Agentline',
	agentmail: 'AgentMail',
	agentphone: 'AgentPhone',
	agentql: 'AgentQL',
	agenty: 'Agenty',
	agilecrm: 'Agile CRM',
	agiled: 'Agiled',
	agilitycms: 'Agility CMS',
	agiloft: 'Agiloft',
	aha: 'Aha!',
	ahrefs: 'Ahrefs',
	aiark: 'AI Ark',
	aikido: 'Aikido Security',
	aimfox: 'Aimfox',
	aimlapi: 'AI/ML API',
	aimtell: 'Aimtell',
	airbyte: 'Airbyte',
	aircall: 'Aircall',
	airflow: 'Apache Airflow',
	airparser: 'Airparser',
	airtable: 'Airtable',
	airtop: 'Airtop',
	airwallex: 'Airwallex',
	aivoov: 'AiVOOV',
	akta: 'Akta',
	alchemy: 'Alchemy',
	algodocs: 'Algodocs',
	algolia: 'Algolia',
	alibaba: 'Alibaba Cloud Model Studio',
	allimagesai: 'All Images AI',
	alpaca: 'Alpaca',
	alphavantage: 'Alpha Vantage',
	altoviz: 'Altoviz',
	alttextai: 'AltText.ai',
	alttextlab: 'AltTextLab',
	amara: 'Amara',
	amazingmarvin: 'Amazing Marvin',
	amazonsellingpartner: 'Amazon Selling Partner',
	ambee: 'Ambee',
	ambientweather: 'Ambient Weather',
	amcards: 'AMcards',
	amika: 'Amika',
	amplitude: 'Amplitude',
	anchorbrowser: 'Anchor Browser',
	anonyflow: 'Anonyflow',
	anrok: 'Anrok',
	anthropic: 'Anthropic',
	anthropicadministrator: 'Anthropic Administrator',
	anyapi: 'AnyAPI',
	anydb: 'AnyDB',
	anymailfinder: 'Anymail Finder',
	apaleo: 'Apaleo',
	api2pdf: 'API2PDF',
	apibible: 'API.Bible',
	apiflash: 'ApiFlash',
	apiframe: 'Apiframe',
	apify: 'Apify',
	apilabz: 'API Labz',
	apininjas: 'API Ninjas',
	apipie: 'APIpie AI',
	apisports: 'API-Sports',
	apitemplate: 'APITemplate',
	apollo: 'Apollo',
	appcues: 'Appcues',
	appointo: 'Appointo',
	appsflyer: 'AppsFlyer',
	appveyor: 'AppVeyor',
	appwrite: 'Appwrite',
	argocd: 'Argo CD',
	arizephoenix: 'Arize Phoenix',
	artificialanalysis: 'Artificial Analysis',
	arxiv: 'arXiv',
	aryeo: 'Aryeo',
	aryn: 'Aryn',
	asana: 'Asana',
	ascora: 'Ascora',
	ashby: 'Ashby',
	asindataapi: 'ASIN Data API',
	assembled: 'Assembled',
	assemblyai: 'AssemblyAI',
	asticaai: 'Astica AI',
	asyncinterview: 'Async Interview',
	atera: 'Atera',
	athenahealth: 'athenahealth',
	attentive: 'Attentive',
	attio: 'Attio',
	audd: 'AudD',
	auth0: 'Auth0',
	authentik: 'authentik',
	autobound: 'Autobound',
	autodesk: 'Autodesk Platform Services',
	autom: 'Autom',
	avalara: 'Avalara',
	aviationstack: 'Aviationstack',
	aviato: 'Aviato',
	avoma: 'Avoma',
	aweber: 'AWeber',
	awork: 'awork',
	aws: 'AWS',
	axiom: 'Axiom',
	axonaut: 'Axonaut',
	ayrshare: 'Ayrshare',
	azureblobstorage: 'Azure Blob Storage',
	azuredevops: 'Azure DevOps',
	backblaze: 'Backblaze B2',
	backendless: 'Backendless',
	bamboohr: 'BambooHR',
	bandwidth: 'Bandwidth',
	bannerbear: 'Bannerbear',
	bart: 'BART',
	base44: 'Base44',
	basecamp: 'Basecamp',
	baselinker: 'BaseLinker',
	baserow: 'Baserow',
	baseten: 'Baseten',
	basin: 'Basin',
	beaconstac: 'Beaconstac',
	beamer: 'Beamer',
	beds24: 'Beds24',
	beehiiv: 'beehiiv',
	beeminder: 'Beeminder',
	benchmarkemail: 'BenchmarkEmail',
	bento: 'Bento',
	benzinga: 'Benzinga',
	bestbuy: 'Best Buy',
	bettercontact: 'BetterContact',
	betterproposals: 'Better Proposals',
	betterstack: 'Better Stack',
	bexio: 'bexio',
	bidsketch: 'Bidsketch',
	bigcartel: 'Big Cartel',
	bigcommerce: 'BigCommerce',
	bigdatacloud: 'BigDataCloud',
	bigmailer: 'BigMailer',
	bigmarker: 'BigMarker',
	bigml: 'BigML',
	bigpictureio: 'BigPicture.io',
	bikaai: 'Bika.ai',
	billcom: 'BILL',
	bingwebmaster: 'Bing Webmaster',
	bird: 'Bird',
	birdeye: 'Birdeye',
	bitbucket: 'Bitbucket',
	bitly: 'Bitly',
	bitrix24: 'Bitrix24',
	bitwarden: 'Bitwarden',
	blackbaud: 'Blackbaud',
	blackforestlabs: 'Black Forest Labs',
	blandai: 'Bland AI',
	blazemeter: 'BlazeMeter',
	blitzapi: 'BlitzAPI',
	blocknative: 'Blocknative',
	blockrun: 'BlockRun',
	blooio: 'Blooio',
	bloomerang: 'Bloomerang',
	bluebeam: 'Bluebeam',
	bluesky: 'Bluesky',
	boat: 'Boat',
	bolcom: 'bol Retailer API',
	boldsign: 'Boldsign',
	boloforms: 'Boloforms',
	boltiot: 'Bolt IoT',
	bonsai: 'Bonsai',
	bonzo: 'Bonzo',
	bookingmood: 'Bookingmood',
	bookstack: 'BookStack',
	booqable: 'Booqable',
	borneo: 'Borneo',
	botbaba: 'Botbaba',
	botpenguin: 'BotPenguin',
	botpress: 'Botpress',
	botsonic: 'Botsonic',
	bounceban: 'BounceBan',
	bouncer: 'Bouncer',
	bouncify: 'Bouncify',
	box: 'Box',
	boxd: 'boxd',
	boxhero: 'BoxHero',
	braintree: 'Braintree',
	braintrust: 'Braintrust',
	brandfetch: 'Brandfetch',
	bravesearch: 'Brave Search',
	braze: 'Braze',
	breathehr: 'Breathe HR',
	breezyhr: 'Breezy HR',
	brevo: 'Brevo',
	brex: 'Brex',
	brightdata: 'Bright Data',
	brilliantdirectories: 'Brilliant Directories',
	browseai: 'Browse AI',
	browseract: 'BrowserAct',
	browserbase: 'Browserbase',
	browserless: 'Browserless',
	browsertool: 'Browser Tool',
	browseruse: 'Browser Use',
	btcpay: 'BTCPay Server',
	bubble: 'Bubble',
	buddyworks: 'Buddy',
	budibase: 'Budibase',
	buffer: 'Buffer',
	bugbug: 'BugBug',
	bugcrowd: 'Bugcrowd',
	bugherd: 'BugHerd',
	bugsnag: 'BugSnag',
	builderio: 'Builder.io',
	buildium: 'Buildium',
	buildkite: 'Buildkite',
	builtwith: 'BuiltWith',
	bulkemailchecker: 'BulkEmailChecker',
	bullhorn: 'Bullhorn',
	bunnycdn: 'Bunnycdn',
	businesscentral: 'Business Central',
	buttondown: 'Buttondown',
	buzzsprout: 'Buzzsprout',
	bytedance: 'ByteDance',
	byteforms: 'ByteForms',
	cal: 'Cal',
	calendly: 'Calendly',
	callerapi: 'CallerAPI',
	callingly: 'Callingly',
	callpage: 'CallPage',
	callrail: 'CallRail',
	calltrackingmetrics: 'CallTrackingMetrics',
	campaigncleaner: 'Campaign Cleaner',
	campaignmonitor: 'Campaign Monitor',
	campayn: 'Campayn',
	canny: 'Canny',
	canva: 'Canva',
	canvas: 'Canvas LMS',
	capsulecrm: 'Capsule CRM',
	captivate: 'Captivate',
	capturekit: 'CaptureKit',
	carbone: 'Carbone',
	cardly: 'Cardly',
	carta: 'Carta',
	cartesia: 'Cartesia',
	cashfree: 'Cashfree',
	castingwords: 'CastingWords',
	cdrplatform: 'CDR Platform',
	celigo: 'Celigo',
	censusbureau: 'US Census Bureau',
	censusdata: 'CensusData',
	centralstationcrm: 'CentralStationCRM',
	certifier: 'Certifier',
	certn: 'Certn',
	certspotter: 'SSLMate Cert Spotter',
	channel3: 'Channel3',
	chargebee: 'Chargebee',
	chartmogul: 'ChartMogul',
	chaser: 'Chaser',
	chatbase: 'Chatbase',
	chatbotkit: 'ChatBotKit',
	chatfai: 'ChatFAI',
	chatwoot: 'Chatwoot',
	chatwork: 'Chatwork',
	checkfront: 'Checkfront',
	checkly: 'Checkly',
	checkoutcom: 'Checkout.com',
	checkr: 'Checkr',
	checkvist: 'Checkvist',
	chilipiper: 'Chili Piper',
	chmeetings: 'ChMeetings',
	cin7: 'Cin7 Core',
	cincopa: 'Cincopa',
	circleback: 'Circleback',
	circleci: 'CircleCI',
	circleso: 'Circle',
	claidai: 'Claid.ai',
	clarify: 'Clarify',
	classmarker: 'ClassMarker',
	clay: 'Clay',
	clearout: 'Clearout',
	clerk: 'Clerk',
	cleverreach: 'CleverReach',
	clickfunnels: 'ClickFunnels',
	clickhouse: 'Clickhouse',
	clickmeeting: 'ClickMeeting',
	clicksend: 'ClickSend',
	clickup: 'ClickUp',
	clientary: 'Clientary',
	clientify: 'Clientify',
	climatiq: 'Climatiq',
	clio: 'Clio',
	clockify: 'Clockify',
	cloro: 'cloro',
	close: 'Close',
	cloud66: 'Cloud 66',
	cloudcart: 'CloudCart',
	cloudconvert: 'CloudConvert',
	cloudflare: 'Cloudflare',
	cloudflareapikey: 'Cloudflare API Key',
	cloudflarebrowserrendering: 'Cloudflare Browser Run',
	cloudinary: 'Cloudinary',
	cloudlayer: 'Cloudlayer',
	cloudpdf: 'CloudPDF',
	cloudsmith: 'Cloudsmith',
	cloudtalk: 'CloudTalk',
	clover: 'Clover',
	cloze: 'Cloze',
	coassemble: 'Coassemble',
	cobot: 'Cobot',
	cockroachdb: 'CockroachDB',
	coda: 'Coda',
	codacy: 'Codacy',
	codecov: 'Codecov',
	codeinterpreter: 'CodeInterpreter',
	codemagic: 'Codemagic',
	codereadr: 'CodeREADr',
	cody: 'Cody',
	cognitoforms: 'Cognito Forms',
	cohere: 'Cohere',
	coinbase: 'Coinbase',
	coingecko: 'CoinGecko',
	coinlayer: 'Coinlayer',
	coinmarketcal: 'Coinmarketcal',
	coinmarketcap: 'CoinMarketCap',
	coinranking: 'Coinranking',
	collegefootballdata: 'College Football Data',
	cometapi: 'CometAPI',
	commas: 'Commas',
	commcare: 'CommCare',
	commercelayer: 'Commerce Layer',
	commercetools: 'Commercetools',
	companieshouse: 'Companies House',
	companycam: 'CompanyCam',
	companyenrich: 'CompanyEnrich',
	composio: 'Composio',
	conductorone: 'ConductorOne',
	configcat: 'ConfigCat',
	confluence: 'Confluence',
	congressgov: 'Congress.gov',
	connecteam: 'Connecteam',
	constantcontact: 'Constant Contact',
	contactout: 'ContactOut',
	contentdrips: 'ContentDrips',
	contentful: 'Contentful',
	contentfulgraphql: 'Contentful GraphQL',
	contentsnare: 'Content Snare',
	contentstack: 'Contentstack',
	contentstudio: 'ContentStudio',
	contextdev: 'Context.dev',
	contextsevenmcp: 'Context7',
	controld: 'Control D',
	conversiontools: 'Conversion Tools',
	convertapi: 'ConvertAPI',
	convex: 'Convex',
	convoloai: 'ConvoloAi',
	coolify: 'Coolify',
	copernicus: 'Copernicus Data Space',
	copper: 'Copper',
	coresignal: 'Coresignal',
	coros: 'COROS',
	cosmic: 'Cosmic',
	countdownapi: 'Countdown API',
	courier: 'Courier',
	craftmypdf: 'CraftMyPDF',
	cratesio: 'crates.io',
	crawl4ai: 'Crawl4AI',
	crawlbase: 'Crawlbase',
	creatomate: 'Creatomate',
	creem: 'Creem',
	crelate: 'Crelate',
	crisp: 'Crisp',
	cronitor: 'Cronitor',
	crossref: 'Crossref',
	crowdin: 'Crowdin',
	crowdstrike: 'CrowdStrike',
	crowterminal: 'CrowTerminal',
	crustdata: 'Crustdata',
	curated: 'Curated',
	currencyapi: 'currencyapi',
	currencylayer: 'Currencylayer',
	currencyscoop: 'CurrencyScoop',
	currentsapi: 'CurrentsApi',
	cursor: 'Cursor',
	customerio: 'Customer.io',
	customgpt: 'CustomGPT',
	customjs: 'CustomJS',
	cuttly: 'Cutt.ly',
	cvent: 'Cvent',
	d2lbrightspace: 'D2L Brightspace',
	dadataru: 'Dadataru',
	daffy: 'Daffy',
	daily: 'Daily',
	dailybot: 'Dailybot',
	darkeye: 'DarkEye',
	dart: 'Dart',
	data247: 'Data247',
	databox: 'Databox',
	databricks: 'Databricks',
	databuddy: 'Databuddy',
	datacite: 'DataCite',
	datadog: 'Datadog',
	dataforseo: 'DataForSEO',
	datagma: 'Datagma',
	datalegion: 'Data Legion',
	datarobot: 'DataRobot',
	datascope: 'DataScope',
	dattormm: 'Datto RMM',
	dayforce: 'Dayforce',
	daytona: 'Daytona',
	dbtcloud: 'dbt Cloud',
	debounce: 'DeBounce',
	deel: 'Deel',
	deepgram: 'Deepgram',
	deepimage: 'DeepImage',
	deepl: 'DeepL',
	deepline: 'Deepline',
	deepseek: 'DeepSeek',
	defillama: 'DefiLlama',
	demio: 'Demio',
	demodesk: 'Demodesk',
	deployhq: 'DeployHQ',
	deputy: 'Deputy',
	descope: 'Descope',
	desearch: 'Desearch',
	desktime: 'DeskTime',
	detrack: 'Detrack',
	devcycle: 'DevCycle',
	devinmcp: 'Devin MCP',
	devto: 'DEV Community',
	dialmycalls: 'DialMyCalls',
	dialpad: 'Dialpad',
	dictionary: 'Dictionary API',
	didit: 'Didit',
	diffbot: 'Diffbot',
	dify: 'Dify',
	digicert: 'DigiCert',
	digistore24: 'Digistore24',
	digitalocean: 'DigitalOcean',
	digits: 'Digits',
	directus: 'Directus',
	discord: 'Discord',
	discourse: 'Discourse',
	dittofeed: 'Dittofeed',
	dixa: 'Dixa',
	dnsfilter: 'DNSFilter',
	dnsimple: 'DNSimple',
	docamatic: 'Docamatic',
	dockerhub: 'Docker Hub',
	docmosis: 'Docmosis',
	docparser: 'Docparser',
	docraptor: 'DocRaptor',
	docsautomator: 'DocsAutomator',
	docsbotai: 'DocsBot AI',
	docsumo: 'Docsumo',
	docugenerate: 'DocuGenerate',
	documenso: 'Documenso',
	document360: 'Document360',
	documentero: 'Documentero',
	documint: 'Documint',
	docupipe: 'DocuPipe',
	docupotion: 'DocuPotion',
	docuware: 'DocuWare',
	docupilot: 'Docupilot',
	docupost: 'Docupost',
	docuseal: 'DocuSeal',
	docusign: 'DocuSign',
	dodopayments: 'Dodo Payments',
	dokploy: 'Dokploy',
	dolibarr: 'Dolibarr',
	domo: 'Domo',
	donately: 'Donately',
	doorloop: 'DoorLoop',
	doppler: 'Doppler',
	dopplermarketingautomation: 'Doppler Marketing Automation',
	dotdigital: 'Dotdigital',
	doublehq: 'Double',
	dovetail: 'Dovetail',
	draftable: 'Draftable',
	drata: 'Drata',
	dreamstudio: 'DreamStudio',
	dribbble: 'Dribbble',
	drip: 'Drip',
	dripcel: 'Dripcel',
	dromo: 'Dromo',
	dropbox: 'Dropbox',
	dropboxsign: 'Dropbox Sign',
	dropcontact: 'Dropcontact',
	dropleads: 'DropLeads',
	drupal: 'Drupal',
	dub: 'Dub',
	duffel: 'Duffel',
	dungeonfighteronline: 'Dungeon Fighter Online',
	duo: 'Cisco Duo',
	dynamicmockups: 'Dynamic Mockups',
	dynapictures: 'Dynapictures',
	dynatrace: 'Dynatrace',
	e2b: 'E2B',
	eagledoc: 'Eagle Doc',
	easypost: 'EasyPost',
	ebay: 'eBay',
	echtpost: 'Echtpost',
	ecologi: 'Ecologi',
	edenai: 'Eden AI',
	egnyte: 'Egnyte',
	elasticemail: 'Elastic Email',
	elasticsearch: 'Elasticsearch',
	electricitymaps: 'ElectricityMaps',
	eledopdf: 'Eledo',
	elevenlabs: 'ElevenLabs',
	elorus: 'Elorus',
	emailable: 'Emailable',
	emaillistverify: 'EmailListVerify',
	emailoctopus: 'EmailOctopus',
	emarsys: 'SAP Emarsys',
	emelia: 'Emelia',
	employmenthero: 'Employment Hero',
	encodian: 'Encodian',
	endorsal: 'Endorsal',
	engagebay: 'EngageBay',
	enginemailer: 'Enginemailer',
	enigma: 'Enigma',
	enrichlayer: 'Enrich Layer',
	envoy: 'Envoy',
	eodhd: 'EODHD',
	epicgames: 'Epic Games',
	esignatures: 'eSignatures',
	erpnext: 'ERPNext',
	espocrm: 'EspoCRM',
	esputnik: 'eSputnik',
	etermin: 'ETermin',
	etsy: 'Etsy',
	eurostat: 'Eurostat',
	evenium: 'Evenium',
	eventbrite: 'Eventbrite',
	eventee: 'Eventee',
	eventzilla: 'Eventzilla',
	everhour: 'Everhour',
	evernote: 'Evernote',
	eversign: 'Eversign',
	everyinfra: 'Everyinfra',
	evoliz: 'Evoliz',
	exa: 'Exa',
	exactonline: 'Exact Online',
	excel: 'Excel',
	exceptionless: 'Exceptionless',
	exist: 'Exist',
	expensify: 'Expensify',
	expo: 'Expo',
	extractaai: 'Extracta.ai',
	eztexting: 'EZ Texting',
	facebook: 'Facebook',
	facebookleadads: 'Facebook Lead Ads',
	faceup: 'Faceup',
	factorial: 'Factorial',
	fairing: 'Fairing',
	fal: 'fal',
	faraday: 'Faraday',
	fashn: 'FASHN',
	fastly: 'Fastly',
	fathom: 'Fathom',
	fathomai: 'Fathom AI Notetaker',
	fathomanalytics: 'Fathom Analytics',
	fattureincloud: 'Fatture in Cloud',
	favro: 'Favro',
	feedbin: 'Feedbin',
	feathery: 'Feathery',
	fellow: 'Fellow',
	felt: 'Felt',
	fergus: 'Fergus',
	fiberai: 'Fiber AI',
	fibery: 'Fibery',
	fidel: 'Fidel',
	fieldpulse: 'FieldPulse',
	figma: 'Figma',
	filescom: 'Files.com',
	filevine: 'Filevine',
	filloutforms: 'FilloutForms',
	filtrat: 'Filtrat',
	finage: 'Finage',
	financialdatasets: 'Financial Datasets',
	findymail: 'Findymail',
	finerworks: 'FinerWorks',
	finlight: 'Finlight',
	finmei: 'Finmei',
	finmo: 'Finmo',
	finnhub: 'Finnhub',
	firebase: 'Firebase',
	fireberry: 'Fireberry',
	firecrawl: 'Firecrawl',
	fireflies: 'Fireflies',
	fireflyiii: 'Firefly III',
	fireworks: 'Fireworks AI',
	firstbase: 'Firstbase',
	fishaudio: 'Fish Audio',
	fitbit: 'Fitbit',
	fivetran: 'Fivetran',
	fixer: 'Fixer',
	flagsmith: 'Flagsmith',
	flatfile: 'Flatfile',
	fleetio: 'Fleetio',
	flexisign: 'Flexisign',
	float: 'Float',
	floo: 'Floo',
	flotiq: 'Flotiq',
	flutterwave: 'Flutterwave',
	fluxguard: 'Fluxguard',
	fly: 'Fly',
	folk: 'Folk',
	followupboss: 'Follow Up Boss',
	fomo: 'Fomo',
	fooddatacentral: 'FoodDataCentral',
	forcemanager: 'ForceManager',
	formbricks: 'Formbricks',
	formcarry: 'Formcarry',
	formcrafts: 'Formcrafts',
	formdesk: 'Formdesk',
	formidableforms: 'Formidable Forms',
	formio: 'Form.io',
	formsite: 'Formsite',
	formstackdocuments: 'Formstack Documents',
	fortnox: 'Fortnox',
	foursquare: 'Foursquare',
	fourthwall: 'Fourthwall',
	foxyio: 'Foxy',
	frameio: 'Frame.io',
	fraudlabspro: 'FraudLabs Pro',
	fred: 'FRED',
	freeagent: 'FreeAgent',
	freshbooks: 'FreshBooks',
	freshdesk: 'Freshdesk',
	freshsales: 'Freshsales',
	freshservice: 'Freshservice',
	frigade: 'Frigade',
	frigate: 'Frigate',
	front: 'Front',
	fullenrich: 'FullEnrich',
	fullstory: 'Fullstory',
	fundable: 'Fundable',
	fundmomentum: 'Fund Momentum',
	fundraiseup: 'Fundraise Up',
	fuseai: 'Fuse AI',
	gagelist: 'Gagelist',
	gamma: 'Gamma',
	gandi: 'Gandi',
	garmin: 'Garmin',
	gatherup: 'GatherUp',
	gelato: 'Gelato',
	gem: 'Gem',
	gemini: 'Gemini',
	genderapi: 'Gender API',
	genderapiio: 'GenderAPI.io',
	genderize: 'Genderize',
	genesys: 'Genesys',
	geoapify: 'Geoapify',
	geocodio: 'Geocodio',
	geokeo: 'Geokeo',
	getaccept: 'GetAccept',
	getdpd: 'DPD',
	getleadsio: 'GetLeads.io',
	getprospect: 'GetProspect',
	getresponse: 'GetResponse',
	gettyimages: 'Getty Images',
	getxapi: 'Getxapi',
	ghost: 'Ghost',
	giftup: 'Gift Up!',
	gigasheet: 'Gigasheet',
	giphy: 'Giphy',
	gitbook: 'GitBook',
	gitea: 'Gitea',
	github: 'GitHub',
	gitlab: 'GitLab',
	givebutter: 'Givebutter',
	gladia: 'Gladia',
	glean: 'Glean',
	gleap: 'Gleap',
	glide: 'Glide',
	globalping: 'Globalping',
	glpi: 'GLPI',
	gmail: 'Gmail',
	gmailmcp: 'Gmail',
	gmicloud: 'GMI Cloud',
	gocanvas: 'GoCanvas',
	gocardless: 'GoCardless',
	godaddy: 'GoDaddy',
	godial: 'GoDial',
	gong: 'Gong',
	goodbits: 'Goodbits',
	goody: 'Goody',
	googleaddressvalidation: 'Google Address Validation',
	googleadmin: 'Google Admin',
	googleads: 'Google Ads',
	googleadsense: 'Google AdSense',
	googleanalytics: 'Google Analytics',
	googleappsscript: 'Google Apps Script',
	googlebigquery: 'Google BigQuery',
	googlebusinessprofile: 'Google Business Profile',
	googlecalendar: 'Google Calendar',
	googlecalendarmcp: 'Google Calendar',
	googlechat: 'Google Chat',
	googlecloud: 'Google Cloud',
	googledriveactivity: 'Google Drive Activity',
	googleforms: 'Google Forms',
	googlemerchantcenter: 'Google Merchant Center',
	googlephotos: 'Google Photos',
	googleclassroom: 'Google Classroom',
	googlecloudvision: 'Google Cloud Vision',
	googlecontacts: 'Google Contacts',
	googledocs: 'Google Docs',
	googledrive: 'Google Drive',
	googledrivemcp: 'Google Drive',
	googlekeep: 'Google Keep',
	googlemaps: 'Google Maps',
	googlemeet: 'Google Meet',
	googleplay: 'Google Play',
	googlesheets: 'Google Sheets',
	googlesearchconsole: 'Google Search Console',
	googlesiteverification: 'Google Site Verification',
	googleslides: 'Google Slides',
	googletagmanager: 'Google Tag Manager',
	googletasks: 'Google Tasks',
	gorgias: 'Gorgias',
	gosquared: 'GoSquared',
	gotomeeting: 'GoTo Meeting',
	govee: 'Govee',
	gradium: 'Gradium',
	grafana: 'Grafana',
	grain: 'Grain',
	granola: 'Granola',
	granolamcp: 'Granola MCP',
	graphhopper: 'GraphHopper',
	gravityforms: 'Gravity Forms',
	greenhouse: 'Greenhouse',
	greptile: 'Greptile',
	greynoise: 'GreyNoise',
	griptape: 'Griptape',
	grist: 'Grist',
	groqcloud: 'GroqCloud',
	growthbook: 'GrowthBook',
	gtmetrix: 'GTmetrix',
	guesty: 'Guesty',
	gumroad: 'Gumroad',
	guru: 'Guru',
	gusto: 'Gusto',
	habitica: 'Habitica',
	hackernews: 'Hacker News',
	hackerone: 'HackerOne',
	hackerrankwork: 'HackerRank Work',
	hackmd: 'HackMD',
	hail: 'Hail',
	halopsa: 'HaloPSA',
	handwrytten: 'Handwrytten',
	happyscribe: 'Happy Scribe',
	hardcover: 'Hardcover',
	harness: 'Harness',
	harvest: 'Harvest',
	harvestapi: 'HarvestAPI',
	hashnode: 'Hashnode',
	hasura: 'Hasura',
	haveibeenpwned: 'Have I Been Pwned',
	headout: 'Headout',
	healthchecks: 'Healthchecks.io',
	heap: 'Heap',
	heartbeat: 'Heartbeat',
	helicone: 'Helicone',
	helixdb: 'HelixDB',
	helloasso: 'HelloAsso',
	helpdesk: 'HelpDesk',
	helpscout: 'Help Scout',
	helpwise: 'Helpwise',
	here: 'HERE',
	heroku: 'Heroku',
	hetzner: 'Hetzner Cloud',
	aiven: 'Aiven',
	artic: 'Art Institute of Chicago',
	bitrise: 'Bitrise',
	chembl: 'ChEMBL',
	clinicaltrials: 'ClinicalTrials.gov',
	confluent: 'Confluent Cloud',
	eia: 'EIA Open Data',
	ensembl: 'Ensembl',
	europepmc: 'Europe PMC',
	gbif: 'GBIF',
	hotmart: 'Hotmart',
	hyros: 'HYROS',
	immich: 'Immich',
	inngest: 'Inngest',
	instapage: 'Instapage',
	invoiceninja: 'Invoice Ninja',
	jellyfin: 'Jellyfin',
	jobtread: 'JobTread',
	jumpseller: 'Jumpseller',
	karakeep: 'Karakeep',
	kestra: 'Kestra',
	kisi: 'Kisi',
	karbon: 'Karbon',
	kiwify: 'Kiwify',
	krisp: 'Krisp',
	langflow: 'Langflow',
	learndash: 'LearnDash',
	lessannoyingcrm: 'Less Annoying CRM',
	litellm: 'LiteLLM',
	littlegreenlight: 'Little Green Light',
	lofty: 'Lofty',
	manus: 'Manus',
	matomo: 'Matomo',
	matrix: 'Matrix',
	mautic: 'Mautic',
	mealie: 'Mealie',
	memberful: 'Memberful',
	memberpress: 'MemberPress',
	memos: 'Memos',
	meraki: 'Cisco Meraki',
	methodcrm: 'Method CRM',
	metricool: 'Metricool',
	mindee: 'Mindee',
	nginxproxymanager: 'Nginx Proxy Manager',
	nifty: 'Nifty',
	ninety: 'Ninety',
	ninjaforms: 'Ninja Forms',
	oddsrelay: 'OddsRelay',
	officernd: 'OfficeRnD Flex',
	novu: 'Novu',
	onepagecrm: 'OnePageCRM',
	onfleet: 'Onfleet',
	onshape: 'Onshape',
	ontraport: 'Ontraport',
	openobserve: 'OpenObserve',
	ortto: 'Ortto',
	ovhcloud: 'OVHcloud',
	ownerrez: 'OwnerRez',
	paperlessngx: 'Paperless-ngx',
	partnerstack: 'PartnerStack',
	payloadcms: 'Payload',
	pihole: 'Pi-hole',
	pipefy: 'Pipefy',
	planday: 'Planday',
	plugandpay: 'Plug&Pay',
	plunk: 'Plunk',
	pocketbase: 'PocketBase',
	portainer: 'Portainer',
	practicebetter: 'Practice Better',
	proxmox: 'Proxmox VE',
	pushpress: 'PushPress',
	redash: 'Redash',
	repairdesk: 'RepairDesk',
	prefect: 'Prefect',
	productive: 'Productive',
	propertyradar: 'PropertyRadar',
	publer: 'Publer',
	rescuetime: 'RescueTime',
	rezdy: 'Rezdy',
	rocketchat: 'Rocket.Chat',
	runware: 'Runware',
	sakari: 'Sakari',
	saleor: 'Saleor',
	samcart: 'SamCart',
	seam: 'Seam',
	sendblue: 'Sendblue',
	sierrainteractive: 'Sierra Interactive',
	signoz: 'SigNoz',
	simplybook: 'SimplyBook.me',
	skilljar: 'Skilljar',
	smallestai: 'Smallest AI',
	snovio: 'Snov.io',
	slicktext: 'SlickText',
	smoobu: 'Smoobu',
	stirlingpdf: 'Stirling PDF',
	strapi: 'Strapi',
	surveysparrow: 'SurveySparrow',
	swoogo: 'Swoogo',
	systemeio: 'systeme.io',
	tavus: 'Tavus',
	tawkto: 'tawk.to',
	teamupcalendar: 'Teamup Calendar',
	teamworkdesk: 'Teamwork Desk',
	temporal: 'Temporal',
	tidio: 'Tidio',
	trengo: 'Trengo',
	trilium: 'Trilium Notes',
	typesense: 'Typesense',
	unifi: 'UniFi',
	hevy: 'Hevy',
	heypocket: 'Pocket',
	hex: 'Hex',
	hexpm: 'Hex.pm',
	heygen: 'HeyGen',
	heymarket: 'Heymarket',
	heyreach: 'HeyReach',
	heyy: 'Heyy',
	heyzine: 'Heyzine',
	hibob: 'HiBob',
	higgsfield: 'Higgsfield',
	highlevel: 'HighLevel',
	hireflix: 'Hireflix',
	hitpay: 'HitPay',
	hive: 'Hive',
	hlrlookup: 'HLRLookup',
	holded: 'Holded',
	holidayapi: 'HolidayAPI',
	homeassistant: 'Home Assistant',
	honeybadger: 'Honeybadger',
	honeycomb: 'Honeycomb',
	honeyhive: 'HoneyHive',
	hookdeck: 'Hookdeck',
	hostaway: 'Hostaway',
	hostinger: 'Hostinger',
	hotspotsystem: 'HotspotSystem',
	housecallpro: 'Housecall Pro',
	htmlcsstoimage: 'HTML/CSS to Image',
	htmltoimage: 'HtmlToImage',
	hubplanner: 'Hub Planner',
	hubrise: 'HubRise',
	hubspot: 'HubSpot',
	hubstaff: 'Hubstaff',
	huggingface: 'Hugging Face',
	humaans: 'Humaans',
	humanitix: 'Humanitix',
	hunterio: 'Hunter.io',
	huntress: 'Huntress',
	hydradb: 'HydraDB',
	hypeauditor: 'HypeAuditor',
	hyperbrowser: 'Hyperbrowser',
	hystruct: 'Hystruct',
	icloudcalendar: 'iCloud Calendar',
	icloudcontacts: 'iCloud Contacts',
	icloudmail: 'iCloud Mail',
	icons8: 'Icons8',
	icypeas: 'Icypeas',
	idealpostcodes: 'Ideal Postcodes',
	identitycheck: 'IdentityCheck',
	ideogram: 'Ideogram',
	ignisign: 'Ignisign',
	ilert: 'ilert',
	ilovepdf: 'iLovePDF',
	imagekit: 'ImageKit',
	imagior: 'Imagior',
	imejisio: 'Imejis.io',
	imgbb: 'ImgBB',
	imgix: 'Imgix',
	impact: 'impact.com',
	importly: 'Importly',
	inboxkit: 'InboxKit',
	incidentio: 'incident.io',
	infisical: 'Infisical',
	inflow: 'inFlow Inventory',
	influxdb: 'InfluxDB',
	infobip: 'Infobip',
	inkbox: 'Inkbox',
	inoreader: 'Inoreader',
	insightly: 'Insightly',
	insightoai: 'Insighto.ai',
	instabox: 'InstaBox',
	instacart: 'Instacart',
	instagram: 'Instagram',
	instantly: 'Instantly',
	instapaper: 'Instapaper',
	instatus: 'Instatus',
	intercom: 'Intercom',
	internetarchive: 'Internet Archive',
	intervalsicu: 'Intervals.icu',
	interzoid: 'Interzoid',
	ip2location: 'IP2Location.io',
	ip2proxy: 'IP2Proxy',
	ip2whois: 'IP2WHOIS',
	ipdataco: 'IPdata.co',
	ipinfo: 'IPinfo',
	iplocate: 'IPLocate',
	ipstack: 'IPstack',
	iqair: 'IQAir',
	ironclad: 'Ironclad',
	iterable: 'Iterable',
	itglue: 'IT Glue',
	jamf: 'Jamf Pro',
	jazzhr: 'JazzHR',
	jenkins: 'Jenkins',
	jfrog: 'JFrog',
	jibble: 'Jibble',
	jigsawstack: 'JigsawStack',
	jiminny: 'Jiminny',
	jina: 'Jina',
	jinko: 'Jinko',
	jira: 'Jira',
	jiradatacenter: 'Jira Data Center',
	jiraservicemanagement: 'Jira Service Management',
	jobadder: 'JobAdder',
	jobber: 'Jobber',
	jobdiva: 'JobDiva',
	jobnimbus: 'JobNimbus',
	joggai: 'JoggAI',
	jotform: 'Jotform',
	jsdelivr: 'jsDelivr',
	judgeme: 'Judge.me',
	jumpcloud: 'JumpCloud',
	junglescout: 'Jungle Scout',
	justcall: 'JustCall',
	justworks: 'Justworks',
	kadoa: 'Kadoa',
	kaggle: 'Kaggle',
	kajabi: 'Kajabi',
	kalshi: 'Kalshi',
	kanbanize: 'Kanbanize',
	kanbantool: 'Kanban Tool',
	kandji: 'Kandji',
	kapso: 'Kapso',
	keap: 'Keap',
	keen: 'Keen',
	keenable: 'Keenable',
	kernel: 'Kernel',
	keycloak: 'Keycloak',
	keyword: 'Keyword',
	kibana: 'Kibana',
	kick: 'Kick',
	kickbox: 'Kickbox',
	kintone: 'Kintone',
	kit: 'Kit',
	kittai: 'Kitt AI',
	klaviyo: 'Klaviyo',
	klazify: 'Klazify',
	kling: 'Kling',
	klipfolio: 'Klipfolio',
	knack: 'Knack',
	knock: 'Knock',
	knowbe4: 'KnowBe4',
	kobotoolbox: 'KoboToolbox',
	kofi: 'Ko-fi',
	kommo: 'Kommo',
	kontentai: 'Kontent.ai',
	koyeb: 'Koyeb',
	kraken: 'Kraken',
	krakenio: 'Kraken.io',
	krea: 'Krea',
	kroger: 'Kroger',
	kustomer: 'Kustomer',
	kvcore: 'BoldTrail (kvCORE)',
	labs64netlicensing: 'Labs64 NetLicensing',
	lagrowthmachine: 'La Growth Machine',
	landbot: 'Landbot',
	langfuse: 'Langfuse',
	langsmith: 'LangSmith',
	languagetool: 'LanguageTool',
	laposta: 'Laposta',
	lark: 'Lark',
	launchdarkly: 'LaunchDarkly',
	layerre: 'Layerre',
	leadboxer: 'LeadBoxer',
	leadfeeder: 'Leadfeeder',
	leadmagic: 'LeadMagic',
	leadocean: 'LeadOcean',
	leadsforge: 'LeadsForge',
	leadsimple: 'LeadSimple',
	leadsquared: 'LeadSquared',
	leapcrm: 'Leap CRM',
	leapsome: 'Leapsome',
	learnworlds: 'LearnWorlds',
	leewou: 'Leewou',
	leexi: 'Leexi',
	leiga: 'Leiga',
	lemlist: 'Lemlist',
	lemonsqueezy: 'Lemon Squeezy',
	leonardo: 'Leonardo.Ai',
	letta: 'Letta',
	lever: 'Lever',
	lexoffice: 'Lexoffice',
	lichess: 'Lichess',
	lifx: 'LIFX',
	lightspeedretail: 'Lightspeed Retail',
	line: 'LINE',
	linear: 'Linear',
	linguapop: 'Linguapop',
	linkedin: 'LinkedIn',
	linkedpulse: 'LinkedPulse',
	linkhut: 'Linkhut',
	linkly: 'Linkly',
	linkup: 'Linkup',
	linode: 'Akamai Cloud Computing (Linode)',
	linq: 'Linq',
	listclean: 'Listclean',
	listenbrainz: 'ListenBrainz',
	listennotes: 'Listen Notes',
	listmonk: 'Listmonk',
	litescrape: 'LiteScrape',
	litmos: 'Litmos',
	livechat: 'LiveChat',
	livekit: 'LiveKit',
	livesession: 'LiveSession',
	livestorm: 'Livestorm',
	llamacloud: 'LlamaCloud',
	llmwhisperer: 'LLMWhisperer',
	lob: 'Lob',
	lodgify: 'Lodgify',
	logbrew: 'LogBrew',
	logfire: 'Pydantic Logfire',
	logodev: 'Logo.dev',
	lokalise: 'Lokalise',
	looker: 'Looker',
	lookerstudio: 'Looker Studio',
	loomio: 'Loomio',
	loopreturns: 'Loop Returns',
	loops: 'Loops',
	lovable: 'Lovable',
	loyaltylion: 'LoyaltyLion',
	loyverse: 'Loyverse',
	lucid: 'Lucid',
	lulu: 'Lulu',
	luma: 'Luma',
	lumos: 'Lumos',
	magichour: 'Magic Hour',
	magicpatterns: 'Magic Patterns',
	lusha: 'Lusha',
	mailbluster: 'MailBluster',
	mailboxlayer: 'MailboxLayer',
	mailboxvalidator: 'MailboxValidator',
	mailchannels: 'MailChannels',
	mailcheck: 'Mailcheck',
	mailchimp: 'Mailchimp',
	mailcoach: 'Mailcoach',
	maildroppa: 'Maildroppa',
	mailercheck: 'MailerCheck',
	mailercloud: 'Mailercloud',
	mailerlite: 'MailerLite',
	mailersend: 'MailerSend',
	mailgun: 'Mailgun',
	mailjet: 'Mailjet',
	mailmanapi: 'MailmanAPI',
	mailslurp: 'MailSlurp',
	mailsso: 'Mails.so',
	mailtrap: 'Mailtrap',
	mailup: 'MailUp',
	mailvalid: 'MailValid',
	maintainx: 'MaintainX',
	make: 'Make',
	malwarebytes: 'Malwarebytes',
	manatal: 'Manatal',
	mandrill: 'Mailchimp Transactional',
	manychat: 'Manychat',
	mapbox: 'Mapbox',
	maritime: 'Maritime',
	marketo: 'Marketo',
	marketstack: 'Marketstack',
	martllm: 'MartLLM',
	mastodon: 'Mastodon',
	mathpix: 'Mathpix',
	mattermost: 'Mattermost',
	matterport: 'Matterport',
	maximizer: 'Maximizer',
	maxio: 'Maxio',
	mediastack: 'Mediastack',
	meetgeek: 'MeetGeek',
	meilisearch: 'Meilisearch',
	meistertask: 'MeisterTask',
	melo: 'Melo',
	mem: 'Mem',
	mem0: 'Mem0',
	memberstack: 'Memberstack',
	memberspace: 'MemberSpace',
	memberspot: 'MemberSpot',
	membervault: 'MemberVault',
	mendeley: 'Mendeley',
	mercury: 'Mercury',
	merriamwebsterdict: 'Merriam-Webster Dictionary',
	meshy: 'Meshy',
	metaads: 'Meta Ads',
	metabase: 'Metabase',
	metaview: 'Metaview',
	metronome: 'Metronome',
	mezmo: 'Mezmo',
	microsoftadvertising: 'Microsoft Advertising',
	microsoftbookings: 'Microsoft Bookings',
	microsoftclarity: 'Microsoft Clarity',
	microsoftdataverse: 'Microsoft Dataverse',
	microsoftdefender: 'Microsoft Defender',
	microsoftentraid: 'Microsoft Entra ID',
	microsoftfabric: 'Microsoft Fabric',
	microsoftintune: 'Microsoft Intune',
	microsoftplanner: 'Microsoft Planner',
	microsoftpurview: 'Microsoft Purview',
	microsoftsentinel: 'Microsoft Sentinel',
	microsofttodo: 'Microsoft To Do',
	mightynetworks: 'Mighty Networks',
	millionphones: 'MillionPhones',
	millionverifier: 'MillionVerifier',
	mimecast: 'Mimecast',
	mindbody: 'Mindbody',
	minerstat: 'Minerstat',
	minimax: 'MiniMax',
	mireye: 'Mireye',
	miro: 'Miro',
	miru: 'Miru',
	missive: 'Missive',
	mistralai: 'Mistral AI',
	mitti: 'Mitti',
	mixmax: 'Mixmax',
	mixpanel: 'Mixpanel',
	mobbin: 'Mobbin',
	mocean: 'Mocean',
	moco: 'Moco',
	modal: 'Modal',
	modelry: 'Modelry',
	modmed: 'ModMed',
	mollie: 'Mollie',
	monday: 'Monday',
	mondaymcp: 'Monday MCP',
	moneybird: 'Moneybird',
	mongodbatlas: 'MongoDB Atlas',
	moodle: 'Moodle',
	moonclerk: 'MoonClerk',
	moosend: 'Moosend',
	mopinion: 'Mopinion',
	moretrees: 'More Trees',
	motherduck: 'MotherDuck',
	moz: 'Moz',
	motion: 'Motion',
	mrscraper: 'MrScraper',
	msg91: 'MSG91',
	mural: 'Mural',
	musicbrainz: 'MusicBrainz',
	mux: 'Mux',
	mxtechnologies: 'MX Technologies',
	mxtoolbox: 'MXToolbox',
	myemailverifier: 'MyEmailVerifier',
	myob: 'MYOB',
	n8n: 'n8n',
	nagerdate: 'Nager.Date',
	namecheap: 'Namecheap',
	namely: 'Namely',
	namsor: 'Namsor',
	nango: 'Nango',
	nanonets: 'Nanonets',
	nasa: 'NASA',
	nasdaq: 'Nasdaq Data Link',
	nationalparks: 'National Park Service',
	nationbuilder: 'NationBuilder',
	needle: 'Needle',
	neo4j: 'Neo4j',
	neon: 'Neon',
	neoncrm: 'Neon CRM',
	netapi: 'NetAPI',
	nethunt: 'NetHunt CRM',
	netlify: 'Netlify',
	neuronwriter: 'NEURONwriter',
	netsuite: 'NetSuite',
	neutrino: 'Neutrino API',
	newrelic: 'New Relic',
	ngrok: 'ngrok',
	niftyimages: 'NiftyImages',
	ninjaone: 'NinjaOne',
	ninox: 'Ninox',
	neverbounce: 'NeverBounce',
	newsapi: 'NewsAPI',
	nextcloud: 'Nextcloud',
	nextdns: 'NextDNS',
	nmbrs: 'Nmbrs',
	noaa: 'NOAA Climate Data Online',
	nocodb: 'NocoDB',
	nocrm: 'noCRM',
	northflank: 'Northflank',
	notion: 'Notion',
	nozbeteams: 'Nozbe Teams',
	npm: 'npm',
	ntfy: 'ntfy',
	nuget: 'NuGet',
	numverify: 'Numverify',
	nusiiproposals: 'Nusii Proposals',
	nutrient: 'Nutrient',
	nutshell: 'Nutshell',
	nylas: 'Nylas',
	ocrspace: 'OCR.space',
	ocrwebservice: 'OcrWebService',
	octen: 'Octen',
	octopusdeploy: 'Octopus Deploy',
	odoo: 'Odoo',
	ohdear: 'Oh Dear',
	okendo: 'Okendo',
	oksign: 'OKSign',
	okta: 'Okta',
	ollama: 'Ollama',
	olostep: 'Olostep',
	omnisend: 'Omnisend',
	onedesk: 'OneDesk',
	onedrive: 'OneDrive',
	oneflow: 'Oneflow',
	onelogin: 'OneLogin',
	onenote: 'OneNote',
	onepassword: '1Password',
	onesignal: 'OneSignal',
	openai: 'OpenAI',
	openalex: 'OpenAlex',
	opencage: 'OpenCage',
	openexchangerates: 'OpenExchangeRates',
	openfda: 'openFDA',
	openfoodfacts: 'Open Food Facts',
	opengraph: 'OpenGraph.io',
	openlayer: 'Openlayer',
	openlibrary: 'Open Library',
	openmeteo: 'Open-Meteo',
	openproject: 'OpenProject',
	openrouter: 'OpenRouter',
	opensea: 'OpenSea',
	opensearch: 'OpenSearch',
	openseo: 'OpenSEO',
	openstreetmap: 'OpenStreetMap',
	openverse: 'Openverse',
	openweathermap: 'OpenWeatherMap',
	opik: 'Opik',
	opnform: 'OpnForm',
	opoint: 'Opoint',
	optimizely: 'Optimizely',
	optimoroute: 'OptimoRoute',
	orb: 'Orb',
	orbit: 'Orbit',
	orderdesk: 'Order Desk',
	ordinal: 'Ordinal',
	orshot: 'Orshot',
	oura: 'Oura',
	outbounddev: 'outbound.dev',
	outline: 'Outline',
	outlook: 'Outlook',
	outreach: 'Outreach',
	packagist: 'Packagist',
	paddle: 'Paddle',
	pagerduty: 'PagerDuty',
	pandadoc: 'PandaDoc',
	paradym: 'Paradym',
	paperform: 'Paperform',
	parallel: 'Parallel',
	parma: 'Parma',
	parsehub: 'ParseHub',
	parsera: 'Parsera',
	parseur: 'Parseur',
	parsio: 'Parsio',
	passcreator: 'Passcreator',
	passslot: 'PassSlot',
	patreon: 'Patreon',
	paychex: 'Paychex',
	paycor: 'Paycor',
	payfit: 'PayFit',
	payhere: 'Payhere',
	payhip: 'Payhip',
	paylocity: 'Paylocity',
	paypal: 'PayPal',
	paystack: 'Paystack',
	pcloud: 'pCloud',
	pdf4me: 'PDF4me',
	pdfapi: 'PDF-API.io',
	pdfblocks: 'PDFBlocks',
	pdfco: 'PDF.co',
	pdfgen: 'PDFgen',
	pdfless: 'PDFLess',
	pdfmonkey: 'PDFMonkey',
	pdfvector: 'PDF Vector',
	pdl: 'People Data Labs',
	pennylane: 'Pennylane',
	perplexityai: 'Perplexity AI',
	personio: 'Personio',
	phantombuster: 'PhantomBuster',
	phoneburner: 'PhoneBurner',
	photoroom: 'Photoroom',
	phrase: 'Phrase Strings',
	piapi: 'Piapi',
	piggy: 'Piggy',
	pigment: 'Pigment',
	pinata: 'Pinata',
	pingdom: 'Pingdom',
	pinecone: 'Pinecone',
	pingone: 'PingOne',
	pinterest: 'Pinterest',
	pipedream: 'Pipedream',
	pipedrive: 'Pipedrive',
	pendo: 'Pendo',
	penpot: 'Penpot',
	perigon: 'Perigon',
	pipelinecrm: 'Pipeline CRM',
	placekey: 'Placekey',
	placid: 'Placid',
	persistiq: 'PersistIQ',
	plaid: 'Plaid',
	plain: 'Plain',
	persona: 'Persona',
	pexels: 'Pexels',
	piloterr: 'Piloterr',
	pilvio: 'Pilvio',
	pixabay: 'Pixabay',
	plane: 'Plane',
	planetscale: 'PlanetScale',
	planly: 'Planly',
	planningcenteronline: 'Planning Center Online',
	platerecognizer: 'Plate Recognizer',
	plausible: 'Plausible',
	planyo: 'Planyo',
	pleo: 'Pleo',
	plivo: 'Plivo',
	ploid: 'Ploid',
	podbean: 'Podbean',
	podio: 'Podio',
	podium: 'Podium',
	pointagram: 'Pointagram',
	pokeapi: 'PokéAPI',
	polar: 'Polar',
	polygon: 'Polygon OMS',
	polygonio: 'Polygon.io',
	polymarket: 'Polymarket',
	porkbun: 'Porkbun',
	positionstack: 'Positionstack',
	postalytics: 'Postalytics',
	postgrid: 'PostGrid',
	postgridverify: 'PostGrid Verify',
	postiz: 'Postiz',
	postmark: 'Postmark',
	postonce: 'PostOnce',
	powerbi: 'Power BI',
	powerpoint: 'PowerPoint',
	predicthq: 'PredictHQ',
	predictleads: 'PredictLeads',
	prerender: 'Prerender',
	prestashop: 'PrestaShop',
	printful: 'Printful',
	prismic: 'Prismic',
	proabono: 'ProAbono',
	posthog: 'PostHog',
	postman: 'Postman',
	printify: 'Printify',
	printnode: 'PrintNode',
	prisma: 'Prisma',
	processstreet: 'Process Street',
	procore: 'Procore',
	productboard: 'Productboard',
	productlane: 'Productlane',
	promptlayer: 'PromptLayer',
	proofly: 'Proofly',
	prospeo: 'Prospeo',
	publora: 'Publora',
	pubmed: 'PubMed',
	pulumi: 'Pulumi',
	pumble: 'Pumble',
	pushbullet: 'Pushbullet',
	pushbytechulus: 'Push by Techulus',
	pushinator: 'Pushinator',
	pushover: 'Pushover',
	pushpaychms: 'Pushpay ChMS',
	pylon: 'Pylon',
	pypi: 'PyPI',
	qdrant: 'Qdrant',
	qonto: 'Qonto',
	quaderno: 'Quaderno',
	qualtrics: 'Qualtrics',
	quickbase: 'Quickbase',
	quickbooks: 'QuickBooks',
	quickenrich: 'QuickEnrich',
	quicknode: 'QuickNode',
	quire: 'Quire',
	quo: 'Quo',
	qwilr: 'Qwilr',
	radar: 'Radar',
	ragie: 'Ragie',
	ragic: 'Ragic',
	raindrop: 'Raindrop.io',
	raisely: 'Raisely',
	railway: 'Railway',
	ramp: 'Ramp',
	rapid7: 'Rapid7',
	rawg: 'RAWG',
	razorpay: 'Razorpay',
	rcsbpdb: 'RCSB Protein Data Bank',
	rdstation: 'RD Station Marketing',
	readai: 'Read AI',
	readme: 'ReadMe',
	readwise: 'Readwise',
	realphonevalidation: 'RealPhoneValidation',
	reamaze: 'Re:amaze',
	reapi: 'Reapi',
	rebrandly: 'Rebrandly',
	recallai: 'Recall.ai',
	recharge: 'Recharge',
	recraft: 'Recraft',
	recruitcrm: 'Recruit CRM',
	recruitee: 'Recruitee',
	recruiterflow: 'Recruiterflow',
	recurly: 'Recurly',
	redcircle: 'RedCircle API',
	reddit: 'Reddit',
	redditads: 'Reddit Ads',
	redirectpizza: 'redirect.pizza',
	redmine: 'Redmine',
	reducto: 'Reducto',
	referralrock: 'Referral Rock',
	refiner: 'Refiner',
	reloadly: 'Reloadly',
	remarkety: 'Remarkety',
	remoet: 'Remoet',
	remoteretrieval: 'Remote Retrieval',
	removebg: 'remove.bg',
	render: 'Render',
	renderform: 'Renderform',
	rentman: 'Rentman',
	repairshopr: 'RepairShopr',
	replicate: 'Replicate',
	replyio: 'Reply.io',
	resend: 'Resend',
	respondio: 'respond.io',
	retailed: 'Retailed',
	retellai: 'Retell AI',
	retently: 'Retently',
	retool: 'Retool',
	revai: 'RevAI',
	revenuecat: 'RevenueCat',
	reversecontact: 'Reverse Contact',
	revolt: 'Revolt (Stoat)',
	revolutbusiness: 'Revolut Business',
	ridewithgps: 'Ride with GPS',
	ringcentral: 'RingCentral',
	ringover: 'Ringover',
	rippling: 'Rippling',
	ritekit: 'RiteKit',
	rizamo: 'Rizamo',
	roam: 'Roam HQ',
	roboflow: 'Roboflow',
	rocketadmin: 'Rocketadmin',
	rocketlane: 'Rocketlane',
	rocketreach: 'RocketReach',
	rollbar: 'Rollbar',
	rootly: 'Rootly',
	ror: 'Research Organization Registry (ROR)',
	rosette: 'Rosette',
	route4me: 'Route4Me',
	rubygems: 'RubyGems',
	rudderstacktransform: 'RudderStack Transformations',
	runpod: 'RunPod',
	runway: 'Runway',
	safetyculture: 'Mitti (SafetyCulture)',
	sageaccounting: 'Sage Accounting',
	sageintacct: 'Sage Intacct',
	salesflare: 'Salesflare',
	salesforce: 'Salesforce',
	salesloft: 'Salesloft',
	salesmate: 'Salesmate',
	salesmsg: 'Salesmsg',
	samsara: 'Samsara',
	sanity: 'Sanity',
	sapconcur: 'SAP Concur',
	saperly: 'Saperly',
	sapsuccessfactors: 'SAP SuccessFactors',
	satismeter: 'SatisMeter',
	saucelabs: 'Sauce Labs',
	savvycal: 'SavvyCal',
	scaleai: 'Scale AI',
	scaleway: 'Scaleway',
	scheduleonce: 'ScheduleOnce',
	scispace: 'SciSpace',
	scrapecreators: 'ScrapeCreators',
	scrapedo: 'Scrape.do',
	scrapegraphai: 'ScrapeGraphAI',
	scrapfly: 'Scrapfly',
	scrapingant: 'ScrapingAnt',
	scrapingbee: 'ScrapingBee',
	scrapingrabbit: 'ScrapingRabbit',
	screenshotbase: 'Screenshotbase',
	screenshotfyi: 'Screenshot.fyi',
	screenshotone: 'ScreenshotOne',
	scrubby: 'Scrubby',
	search1api: 'Search1API',
	searchapi: 'SearchAPI',
	seatable: 'SeaTable',
	secedgar: 'SEC EDGAR',
	securitytrails: 'SecurityTrails',
	segment: 'Segment',
	segmetrics: 'SegMetrics',
	sellfy: 'Sellfy',
	sellsy: 'Sellsy',
	semanticscholar: 'Semantic Scholar',
	semgrep: 'Semgrep',
	semrush: 'Semrush',
	sendbird: 'Sendbird',
	sendcloud: 'Sendcloud',
	sender: 'Sender',
	sendfox: 'SendFox',
	sendgrid: 'SendGrid',
	sendlane: 'Sendlane',
	sendpulse: 'SendPulse',
	sendspark: 'Sendspark',
	sensibo: 'Sensibo',
	sentinelone: 'SentinelOne',
	sentry: 'Sentry',
	seqera: 'Seqera',
	sequenzy: 'Sequenzy',
	seranking: 'SE Ranking',
	serpapi: 'Serpapi',
	serper: 'Serper',
	serply: 'Serply',
	serpstack: 'Serpstack',
	serpstat: 'Serpstat',
	serveravatar: 'ServerAvatar',
	servicefusion: 'Service Fusion',
	servicem8: 'ServiceM8',
	servicenow: 'ServiceNow',
	servicetitan: 'ServiceTitan',
	sevdesk: 'Sevdesk',
	sevenio: 'SevenIo',
	sevenshifts: '7shifts',
	seventeentrack: '17TRACK',
	sharefile: 'ShareFile',
	sharepoint: 'SharePoint',
	sharetribe: 'Sharetribe',
	shipbob: 'ShipBob',
	shipday: 'Shipday',
	shipengine: 'ShipStation API (formerly ShipEngine)',
	shippo: 'Shippo',
	shodan: 'Shodan',
	shopify: 'Shopify',
	shopline: 'SHOPLINE',
	shopware: 'Shopware',
	shortcut: 'Shortcut',
	shortenrest: 'Shorten.REST',
	shortio: 'Short.io',
	shortpixel: 'ShortPixel',
	shotstack: 'Shotstack',
	sidetracker: 'Sidetracker',
	signalwire: 'SignalWire',
	signeasy: 'Signeasy',
	signnow: 'SignNow',
	signpath: 'SignPath',
	signrequest: 'SignRequest',
	signwell: 'SignWell',
	similarweb: 'Similarweb',
	simlacom: 'Simla.com',
	simpleanalytics: 'Simple Analytics',
	simplekpi: 'SimpleKPI',
	simplelocalize: 'SimpleLocalize',
	simplero: 'Simplero',
	simplesat: 'Simplesat',
	sinch: 'Sinch',
	site24x7: 'Site24x7',
	siteleaf: 'Siteleaf',
	sitespeakai: 'SiteSpeakAI',
	sixtyfour: 'Sixtyfour',
	skio: 'Skio',
	skyfire: 'Skyfire',
	skyvern: 'Skyvern',
	slack: 'Slack',
	slackbot: 'Slackbot',
	slazzer: 'Slazzer',
	slite: 'Slite',
	smartlead: 'Smartlead',
	smartrecruiters: 'SmartRecruiters',
	smartsheet: 'Smartsheet',
	smartsuite: 'SmartSuite',
	smolmachines: 'SmolMachines',
	smsalert: 'SMS Alert',
	smtp2go: 'SMTP2GO',
	smugmug: 'SmugMug',
	snapchat: 'Snapchat',
	snipeit: 'Snipe-IT',
	snowflake: 'Snowflake',
	snyk: 'Snyk',
	socialfetch: 'Social Fetch',
	softr: 'Softr',
	solapi: 'SOLAPI',
	sonarqube: 'SonarQube',
	sonos: 'Sonos',
	sophoscentral: 'Sophos Central',
	sourcegraph: 'Sourcegraph',
	speechmatics: 'Speechmatics',
	spendesk: 'Spendesk',
	spider: 'Spider',
	splitwise: 'Splitwise',
	splunk: 'Splunk',
	spondyr: 'Spondyr',
	spoki: 'Spoki',
	spotlightr: 'Spotlightr',
	spotify: 'Spotify',
	spreaker: 'Spreaker',
	sproutsocial: 'Sprout Social',
	square: 'Square',
	squarespace: 'Squarespace',
	stability: 'Stability AI',
	stackai: 'StackAI',
	stackby: 'Stackby',
	stackexchange: 'Stack Exchange',
	stannp: 'Stannp',
	starton: 'Starton',
	statsig: 'Statsig',
	statuscake: 'StatusCake',
	statuspal: 'StatusPal',
	steel: 'Steel',
	stepfun: 'StepFun',
	storeganise: 'Storeganise',
	storerocket: 'Storerocket',
	stormboard: 'Stormboard',
	stormglass: 'Stormglass',
	strale: 'Strale',
	strava: 'Strava',
	streak: 'Streak',
	streamtime: 'Streamtime',
	stripe: 'Stripe',
	storyblok: 'Storyblok',
	studiobyai21labs: 'StudioByAI21Labs',
	stytch: 'Stytch',
	suitedash: 'SuiteDash',
	sumble: 'Sumble',
	sumologic: 'Sumo Logic',
	superchat: 'Superchat',
	supermemory: 'Supermemory',
	supersaas: 'SuperSaaS',
	sumup: 'SumUp',
	supabase: 'Supabase',
	supabird: 'SupaBird',
	supadata: 'Supadata',
	superset: 'Apache Superset',
	supportbee: 'Supportbee',
	surecontact: 'SureContact',
	surf: 'Surf',
	surfe: 'Surfe',
	surge: 'Surge',
	surveymonkey: 'SurveyMonkey',
	swaggerhub: 'SwaggerHub',
	suzanne: 'Suzanne',
	svix: 'Svix',
	sympla: 'Sympla',
	synthesia: 'Synthesia',
	synthflowai: 'Synthflow AI',
	tableau: 'Tableau',
	taggun: 'Taggun',
	tailscale: 'Tailscale',
	talenthr: 'TalentHR',
	talentlms: 'TalentLMS',
	tapfiliate: 'Tapfiliate',
	tally: 'Tally',
	taskade: 'Taskade',
	tave: 'Tave',
	teamcity: 'TeamCity',
	teamleader: 'Teamleader Focus',
	teamtailor: 'Teamtailor',
	teamup: 'TeamUp',
	teamviewer: 'TeamViewer',
	telnyx: 'Telnyx',
	teltel: 'TelTEL',
	templatefox: 'TemplateFox',
	tempo: 'Tempo Timesheets',
	tenable: 'Tenable',
	terraform: 'HCP Terraform',
	testrail: 'TestRail',
	thanksio: 'Thanks.io',
	tavily: 'Tavily',
	taxjar: 'TaxJar',
	tavilymcp: 'Tavily MCP',
	templated: 'Templated',
	textcortex: 'TextCortex',
	teable: 'Teable',
	teamcamp: 'Teamcamp',
	teams: 'Teams',
	teamwork: 'Teamwork',
	telegram: 'Telegram',
	textit: 'TextIt',
	theirstack: 'TheirStack',
	thejobsapi: 'The Jobs API',
	theoddsapi: 'The Odds API',
	textrazor: 'TextRazor',
	thesportsdb: 'TheSportsDB',
	thinkific: 'Thinkific',
	threads: 'Threads',
	threecx: '3CX',
	thrivecart: 'ThriveCart',
	ticketmaster: 'Ticketmaster',
	tickettailor: 'Ticket Tailor',
	ticktick: 'TickTick',
	tidycal: 'TidyCal',
	tiingo: 'Tiingo',
	tikhub: 'TikHub',
	tiktokads: 'TikTok Ads',
	tiktok: 'TikTok',
	timecamp: 'TimeCamp',
	timelinesai: 'TimelinesAI',
	timelink: 'Timelink',
	timely: 'Timely',
	timetastic: 'Timetastic',
	tinyfish: 'TinyFish',
	tinypng: 'TinyPNG',
	tinyurl: 'TinyURL',
	tipalti: 'Tipalti',
	tisane: 'Tisane',
	tldv: 'tl;dv',
	todoist: 'Todoist',
	togetherai: 'Together AI',
	tomba: 'Tomba',
	tomorrowio: 'TomorrowIO',
	tomtom: 'TomTom',
	toggl: 'Toggl',
	tokenmetrics: 'Token Metrics',
	toneden: 'ToneDen',
	toodledo: 'Toodledo',
	tpscheck: 'TPSCheck',
	trackingmore: 'TrackingMore',
	trakt: 'Trakt',
	transistor: 'Transistor',
	transloadit: 'Transloadit',
	trello: 'Trello',
	tremendous: 'Tremendous',
	trestleiq: 'Trestle',
	triggercmd: 'TRIGGERcmd',
	triggerdev: 'Trigger.dev',
	tripadvisor: 'Tripadvisor',
	triplewhale: 'Triple Whale',
	tripo: 'Tripo',
	trustpilot: 'Trustpilot',
	truvera: 'Truvera',
	tsheets: 'QuickBooks Time',
	tumblr: 'Tumblr',
	turbotpipes: 'Turbot Pipes',
	turso: 'Turso',
	tuya: 'Tuya',
	twelvedata: 'Twelve Data',
	twentycrm: 'Twenty CRM',
	twentyfirst: '21st',
	twentyonerisk: 'TwentyOneRisk',
	twilio: 'Twilio',
	twist: 'Twist',
	twitch: 'Twitch',
	twitter: 'Twitter',
	twitterapiio: 'Twitter API IO',
	twitterdata: 'Twitterdata',
	twittrapi: 'TwittrAPI',
	twocaptcha: '2Captcha',
	twochat: 'TwoChat',
	typecast: 'Typecast',
	typeform: 'Typeform',
	typefully: 'Typefully',
	typesafe: 'TypeSafe',
	u301: 'U301',
	umami: 'Umami',
	unbounce: 'Unbounce',
	unione: 'Unione',
	unipile: 'Unipile',
	uniprot: 'UniProt',
	unisender: 'Unisender',
	uniswapapi: 'Uniswap',
	unkey: 'Unkey',
	unleash: 'Unleash',
	unsplash: 'Unsplash',
	unstructured: 'Unstructured',
	updownio: 'Updown.io',
	uploadcare: 'Uploadcare',
	upstash: 'Upstash',
	uptimerobot: 'UptimeRobot',
	urlscan: 'Urlscan.io',
	uscreen: 'Uscreen',
	userflow: 'Userflow',
	userlist: 'Userlist',
	userstack: 'Userstack',
	usgsearthquakes: 'USGS Earthquakes',
	usgswater: 'USGS Water',
	valyu: 'Valyu',
	vanta: 'Vanta',
	vapi: 'Vapi',
	vaquill: 'Vaquill',
	vastai: 'Vastai',
	vectorshift: 'VectorShift',
	veed: 'VEED',
	veevavault: 'Veeva Vault',
	vercel: 'Vercel',
	verifiedemail: 'VerifiedEmail',
	verifiemail: 'VerifiEmail',
	veriphone: 'Veriphone',
	vestaboard: 'Vestaboard',
	videoask: 'VideoAsk',
	vidyard: 'Vidyard',
	vikunja: 'Vikunja',
	vimeo: 'Vimeo',
	vincere: 'Vincere',
	virtuous: 'Virtuous',
	virustotal: 'VirusTotal',
	visualping: 'Visualping',
	vitally: 'Vitally',
	vivaengage: 'Viva Engage',
	vlmrun: 'VLM Run',
	voiceflow: 'Voiceflow',
	vonage: 'Vonage',
	voyage: 'Voyage',
	vpndetection: 'VPNDetection',
	vtex: 'VTEX',
	vtiger: 'Vtiger',
	vultr: 'Vultr',
	vwo: 'VWO',
	waboxapp: 'Waboxapp',
	wachete: 'Wachete',
	waitwhile: 'Waitwhile',
	waiverfile: 'WaiverFile',
	wakatime: 'WakaTime',
	walmart: 'Walmart Marketplace',
	wati: 'Wati',
	wave: 'Wave',
	wealthbox: 'Wealthbox',
	weatherapi: 'WeatherAPI',
	weatherstack: 'Weatherstack',
	weaviate: 'Weaviate',
	web3career: 'Web3Career',
	webcrawlerapi: 'WebCrawlerAPI',
	webex: 'Webex',
	webflow: 'Webflow',
	webinargeek: 'WebinarGeek',
	webscraperio: 'WebScraper.io',
	webscrapingai: 'WebScraping.AI',
	webvizio: 'Webvizio',
	wetravel: 'WeTravel',
	whatconverts: 'WhatConverts',
	whatsapp: 'WhatsApp',
	whautomate: 'Whautomate',
	whoisfreaks: 'Whoisfreaks',
	whoop: 'WHOOP',
	whop: 'Whop',
	wikidata: 'Wikidata',
	wikijs: 'Wiki.js',
	wikipedia: 'Wikipedia',
	windmill: 'Windmill',
	winstonai: 'Winston AI',
	wise: 'Wise',
	wisprflow: 'Wispr Flow',
	wistia: 'Wistia',
	witai: 'WitAi',
	wix: 'Wix',
	wiza: 'Wiza',
	woocommerce: 'WooCommerce',
	woodpeckerco: 'Woodpecker Co',
	word: 'Word',
	wordpress: 'WordPress',
	workable: 'Workable',
	workato: 'Workato',
	workday: 'Workday',
	workdayadaptiveplanning: 'Workday Adaptive Planning',
	workflowy: 'Workflowy',
	workfront: 'Adobe Workfront',
	workiom: 'Workiom',
	workiz: 'Workiz',
	workos: 'WorkOS',
	worksnaps: 'Worksnaps',
	worldbank: 'World Bank',
	worldnewsapi: 'World News API',
	wpforms: 'WPForms',
	wrike: 'Wrike',
	writer: 'Writer',
	wufoo: 'Wufoo',
	xai: 'xAI',
	xata: 'Xata',
	xendit: 'Xendit',
	xero: 'Xero',
	xquik: 'XQuik',
	yandex: 'Yandex',
	yelp: 'Yelp',
	ynab: 'YNAB',
	youcanbookme: 'YouCanBookMe',
	youcom: 'You.com',
	youform: 'Youform',
	youtrack: 'YouTrack',
	youtube: 'YouTube',
	zammad: 'Zammad',
	zeffy: 'Zeffy',
	zendesk: 'Zendesk',
	zendesksell: 'Zendesk Sell',
	zenefits: 'TriNet HR Platform',
	zenrows: 'ZenRows',
	zenserp: 'Zenserp',
	zep: 'Zep',
	zeplin: 'Zeplin',
	zernio: 'Zernio',
	zerobounce: 'ZeroBounce',
	zerodha: 'Zerodha Kite',
	zettle: 'PayPal Point of Sale (Zettle)',
	zigpoll: 'Zigpoll',
	zilliz: 'Zilliz',
	zohoanalytics: 'Zoho Analytics',
	zohobigin: 'Zoho Bigin',
	zohobilling: 'Zoho Billing',
	zohobookings: 'Zoho Bookings',
	zohobooks: 'Zoho Books',
	zohobugtracker: 'Zoho BugTracker',
	zohocalendar: 'Zoho Calendar',
	zohocampaigns: 'Zoho Campaigns',
	zohocliq: 'Zoho Cliq',
	zohocreator: 'Zoho Creator',
	zohocrm: 'Zoho CRM',
	zohodesk: 'Zoho Desk',
	zohoexpense: 'Zoho Expense',
	zohoforms: 'Zoho Forms',
	zohofsm: 'Zoho FSM',
	zohoinventory: 'Zoho Inventory',
	zohoinvoice: 'Zoho Invoice',
	zohomail: 'Zoho Mail',
	zohomeeting: 'Zoho Meeting',
	zohopeople: 'Zoho People',
	zohoprojects: 'Zoho Projects',
	zohorecruit: 'Zoho Recruit',
	zohosalesiq: 'Zoho SalesIQ',
	zohosheet: 'Zoho Sheet',
	zohosign: 'Zoho Sign',
	zohoworkdrive: 'Zoho WorkDrive',
	zoom: 'Zoom',
	zoominfo: 'ZoomInfo',
	zotero: 'Zotero',
	zulip: 'Zulip',
	zuora: 'Zuora',
	zyte: 'Zyte',
} as const satisfies Record<(typeof BaseProviders)[number], string>;

export function formatProviderDisplayName(plugin: string): string {
	const knownName =
		ProviderDisplayNames[plugin as keyof typeof ProviderDisplayNames];
	if (knownName) return knownName;
	return plugin.charAt(0).toUpperCase() + plugin.slice(1);
}

export type AllProviders =
	| 'ablefy'
	| 'ably'
	| 'abstract'
	| 'abuseipdb'
	| 'abyssale'
	| 'accrediblecertificates'
	| 'accuweather'
	| 'activecampaign'
	| 'activepieces'
	| 'adafruitio'
	| 'adobeanalytics'
	| 'adobecommerce'
	| 'adobefirefly'
	| 'adobepdfservices'
	| 'adobesign'
	| 'adrapid'
	| 'adtraction'
	| 'activetrail'
	| 'acuityscheduling'
	| 'acumbamail'
	| 'adapty'
	| 'addevent'
	| 'addressfinder'
	| 'addresszen'
	| 'adguardhome'
	| 'adyen'
	| 'adyntel'
	| 'aeroleads'
	| 'affinda'
	| 'affinity'
	| 'aftership'
	| 'agencyzoom'
	| 'agent37'
	| 'agentline'
	| 'agentmail'
	| 'agentphone'
	| 'agentql'
	| 'agenty'
	| 'agilecrm'
	| 'agiled'
	| 'agilitycms'
	| 'agiloft'
	| 'aha'
	| 'ahrefs'
	| 'aiark'
	| 'aikido'
	| 'aimfox'
	| 'aimlapi'
	| 'aimtell'
	| 'airbyte'
	| 'aircall'
	| 'airflow'
	| 'airparser'
	| 'airtable'
	| 'airtop'
	| 'airwallex'
	| 'aivoov'
	| 'akta'
	| 'alchemy'
	| 'algodocs'
	| 'algolia'
	| 'alibaba'
	| 'allimagesai'
	| 'alpaca'
	| 'alphavantage'
	| 'altoviz'
	| 'alttextai'
	| 'alttextlab'
	| 'amara'
	| 'amazingmarvin'
	| 'amazonsellingpartner'
	| 'ambee'
	| 'ambientweather'
	| 'amcards'
	| 'amika'
	| 'amplitude'
	| 'anchorbrowser'
	| 'anonyflow'
	| 'anrok'
	| 'anthropic'
	| 'anthropicadministrator'
	| 'anyapi'
	| 'anydb'
	| 'anymailfinder'
	| 'apaleo'
	| 'api2pdf'
	| 'apibible'
	| 'apiflash'
	| 'apiframe'
	| 'apify'
	| 'apilabz'
	| 'apininjas'
	| 'apipie'
	| 'apisports'
	| 'apitemplate'
	| 'apollo'
	| 'appcues'
	| 'appointo'
	| 'appsflyer'
	| 'appveyor'
	| 'appwrite'
	| 'argocd'
	| 'arizephoenix'
	| 'artificialanalysis'
	| 'arxiv'
	| 'aryeo'
	| 'aryn'
	| 'asana'
	| 'ascora'
	| 'ashby'
	| 'asindataapi'
	| 'assembled'
	| 'assemblyai'
	| 'asticaai'
	| 'asyncinterview'
	| 'atera'
	| 'athenahealth'
	| 'attentive'
	| 'attio'
	| 'audd'
	| 'auth0'
	| 'authentik'
	| 'autobound'
	| 'autodesk'
	| 'autom'
	| 'avalara'
	| 'aviationstack'
	| 'aviato'
	| 'avoma'
	| 'aweber'
	| 'awork'
	| 'aws'
	| 'axiom'
	| 'axonaut'
	| 'ayrshare'
	| 'azureblobstorage'
	| 'azuredevops'
	| 'backblaze'
	| 'backendless'
	| 'bamboohr'
	| 'bandwidth'
	| 'bannerbear'
	| 'bart'
	| 'base44'
	| 'basecamp'
	| 'baselinker'
	| 'baserow'
	| 'baseten'
	| 'basin'
	| 'beaconstac'
	| 'beamer'
	| 'beds24'
	| 'beehiiv'
	| 'beeminder'
	| 'benchmarkemail'
	| 'bento'
	| 'benzinga'
	| 'bestbuy'
	| 'bettercontact'
	| 'betterproposals'
	| 'betterstack'
	| 'bexio'
	| 'bidsketch'
	| 'bigcartel'
	| 'bigcommerce'
	| 'bigdatacloud'
	| 'bigmailer'
	| 'bigmarker'
	| 'bigml'
	| 'bigpictureio'
	| 'bikaai'
	| 'billcom'
	| 'bingwebmaster'
	| 'bird'
	| 'birdeye'
	| 'bitbucket'
	| 'bitly'
	| 'bitrix24'
	| 'bitwarden'
	| 'blackbaud'
	| 'blackforestlabs'
	| 'blandai'
	| 'blazemeter'
	| 'blitzapi'
	| 'blocknative'
	| 'blockrun'
	| 'blooio'
	| 'bloomerang'
	| 'bluebeam'
	| 'bluesky'
	| 'boat'
	| 'bolcom'
	| 'boldsign'
	| 'boloforms'
	| 'boltiot'
	| 'bonsai'
	| 'bonzo'
	| 'bookingmood'
	| 'bookstack'
	| 'booqable'
	| 'borneo'
	| 'botbaba'
	| 'botpenguin'
	| 'botpress'
	| 'botsonic'
	| 'bounceban'
	| 'bouncer'
	| 'bouncify'
	| 'box'
	| 'boxd'
	| 'boxhero'
	| 'braintree'
	| 'braintrust'
	| 'brandfetch'
	| 'bravesearch'
	| 'braze'
	| 'breathehr'
	| 'breezyhr'
	| 'brevo'
	| 'brex'
	| 'brightdata'
	| 'brilliantdirectories'
	| 'browseai'
	| 'browseract'
	| 'browserbase'
	| 'browserless'
	| 'browsertool'
	| 'browseruse'
	| 'btcpay'
	| 'bubble'
	| 'buddyworks'
	| 'budibase'
	| 'buffer'
	| 'bugbug'
	| 'bugcrowd'
	| 'bugherd'
	| 'bugsnag'
	| 'builderio'
	| 'buildium'
	| 'buildkite'
	| 'builtwith'
	| 'bulkemailchecker'
	| 'bullhorn'
	| 'bunnycdn'
	| 'businesscentral'
	| 'buttondown'
	| 'buzzsprout'
	| 'bytedance'
	| 'byteforms'
	| 'cal'
	| 'calendly'
	| 'callerapi'
	| 'callingly'
	| 'callpage'
	| 'callrail'
	| 'calltrackingmetrics'
	| 'campaigncleaner'
	| 'campaignmonitor'
	| 'campayn'
	| 'canny'
	| 'canva'
	| 'canvas'
	| 'capsulecrm'
	| 'captivate'
	| 'capturekit'
	| 'carbone'
	| 'cardly'
	| 'carta'
	| 'cartesia'
	| 'cashfree'
	| 'castingwords'
	| 'cdrplatform'
	| 'celigo'
	| 'censusbureau'
	| 'censusdata'
	| 'centralstationcrm'
	| 'certifier'
	| 'certn'
	| 'certspotter'
	| 'channel3'
	| 'chargebee'
	| 'chartmogul'
	| 'chaser'
	| 'chatbase'
	| 'chatbotkit'
	| 'chatfai'
	| 'chatwoot'
	| 'chatwork'
	| 'checkfront'
	| 'checkly'
	| 'checkoutcom'
	| 'checkr'
	| 'checkvist'
	| 'chilipiper'
	| 'chmeetings'
	| 'cin7'
	| 'cincopa'
	| 'circleback'
	| 'circleci'
	| 'circleso'
	| 'claidai'
	| 'clarify'
	| 'classmarker'
	| 'clay'
	| 'clearout'
	| 'clerk'
	| 'cleverreach'
	| 'clickfunnels'
	| 'clickhouse'
	| 'clickmeeting'
	| 'clicksend'
	| 'clickup'
	| 'clientary'
	| 'clientify'
	| 'climatiq'
	| 'clio'
	| 'clockify'
	| 'cloro'
	| 'close'
	| 'cloud66'
	| 'cloudcart'
	| 'cloudconvert'
	| 'cloudflare'
	| 'cloudflareapikey'
	| 'cloudflarebrowserrendering'
	| 'cloudinary'
	| 'cloudlayer'
	| 'cloudpdf'
	| 'cloudsmith'
	| 'cloudtalk'
	| 'clover'
	| 'cloze'
	| 'coassemble'
	| 'cobot'
	| 'cockroachdb'
	| 'coda'
	| 'codacy'
	| 'codecov'
	| 'codeinterpreter'
	| 'codemagic'
	| 'codereadr'
	| 'cody'
	| 'cognitoforms'
	| 'cohere'
	| 'coinbase'
	| 'coingecko'
	| 'coinlayer'
	| 'coinmarketcal'
	| 'coinmarketcap'
	| 'coinranking'
	| 'collegefootballdata'
	| 'cometapi'
	| 'commas'
	| 'commcare'
	| 'commercelayer'
	| 'commercetools'
	| 'companieshouse'
	| 'companycam'
	| 'companyenrich'
	| 'composio'
	| 'conductorone'
	| 'configcat'
	| 'confluence'
	| 'congressgov'
	| 'connecteam'
	| 'constantcontact'
	| 'contactout'
	| 'contentdrips'
	| 'contentful'
	| 'contentfulgraphql'
	| 'contentsnare'
	| 'contentstack'
	| 'contentstudio'
	| 'contextdev'
	| 'contextsevenmcp'
	| 'controld'
	| 'conversiontools'
	| 'convertapi'
	| 'convex'
	| 'convoloai'
	| 'coolify'
	| 'copernicus'
	| 'copper'
	| 'coresignal'
	| 'coros'
	| 'cosmic'
	| 'countdownapi'
	| 'courier'
	| 'craftmypdf'
	| 'cratesio'
	| 'crawl4ai'
	| 'crawlbase'
	| 'creatomate'
	| 'creem'
	| 'crelate'
	| 'crisp'
	| 'cronitor'
	| 'crossref'
	| 'crowdin'
	| 'crowdstrike'
	| 'crowterminal'
	| 'crustdata'
	| 'curated'
	| 'currencyapi'
	| 'currencylayer'
	| 'currencyscoop'
	| 'currentsapi'
	| 'cursor'
	| 'customerio'
	| 'customgpt'
	| 'customjs'
	| 'cuttly'
	| 'cvent'
	| 'd2lbrightspace'
	| 'dadataru'
	| 'daffy'
	| 'daily'
	| 'dailybot'
	| 'darkeye'
	| 'dart'
	| 'data247'
	| 'databox'
	| 'databricks'
	| 'databuddy'
	| 'datacite'
	| 'datadog'
	| 'dataforseo'
	| 'datagma'
	| 'datalegion'
	| 'datarobot'
	| 'datascope'
	| 'dattormm'
	| 'dayforce'
	| 'daytona'
	| 'dbtcloud'
	| 'debounce'
	| 'deel'
	| 'deepgram'
	| 'deepimage'
	| 'deepl'
	| 'deepline'
	| 'deepseek'
	| 'defillama'
	| 'demio'
	| 'demodesk'
	| 'deployhq'
	| 'deputy'
	| 'descope'
	| 'desearch'
	| 'desktime'
	| 'detrack'
	| 'devcycle'
	| 'devinmcp'
	| 'devto'
	| 'dialmycalls'
	| 'dialpad'
	| 'dictionary'
	| 'didit'
	| 'diffbot'
	| 'dify'
	| 'digicert'
	| 'digistore24'
	| 'digitalocean'
	| 'digits'
	| 'directus'
	| 'discord'
	| 'discourse'
	| 'dittofeed'
	| 'dixa'
	| 'dnsfilter'
	| 'dnsimple'
	| 'docamatic'
	| 'dockerhub'
	| 'docmosis'
	| 'docparser'
	| 'docraptor'
	| 'docsautomator'
	| 'docsbotai'
	| 'docsumo'
	| 'docugenerate'
	| 'documenso'
	| 'document360'
	| 'documentero'
	| 'documint'
	| 'docupipe'
	| 'docupotion'
	| 'docuware'
	| 'docupilot'
	| 'docupost'
	| 'docuseal'
	| 'docusign'
	| 'dodopayments'
	| 'dokploy'
	| 'dolibarr'
	| 'domo'
	| 'donately'
	| 'doorloop'
	| 'doppler'
	| 'dopplermarketingautomation'
	| 'dotdigital'
	| 'doublehq'
	| 'dovetail'
	| 'draftable'
	| 'drata'
	| 'dreamstudio'
	| 'dribbble'
	| 'drip'
	| 'dripcel'
	| 'dromo'
	| 'dropbox'
	| 'dropboxsign'
	| 'dropcontact'
	| 'dropleads'
	| 'drupal'
	| 'dub'
	| 'duffel'
	| 'dungeonfighteronline'
	| 'duo'
	| 'dynamicmockups'
	| 'dynapictures'
	| 'dynatrace'
	| 'e2b'
	| 'eagledoc'
	| 'easypost'
	| 'ebay'
	| 'echtpost'
	| 'ecologi'
	| 'edenai'
	| 'egnyte'
	| 'elasticemail'
	| 'elasticsearch'
	| 'electricitymaps'
	| 'eledopdf'
	| 'elevenlabs'
	| 'elorus'
	| 'emailable'
	| 'emaillistverify'
	| 'emailoctopus'
	| 'emarsys'
	| 'emelia'
	| 'employmenthero'
	| 'encodian'
	| 'endorsal'
	| 'engagebay'
	| 'enginemailer'
	| 'enigma'
	| 'enrichlayer'
	| 'envoy'
	| 'eodhd'
	| 'epicgames'
	| 'esignatures'
	| 'erpnext'
	| 'espocrm'
	| 'esputnik'
	| 'etermin'
	| 'etsy'
	| 'eurostat'
	| 'evenium'
	| 'eventbrite'
	| 'eventee'
	| 'eventzilla'
	| 'everhour'
	| 'evernote'
	| 'eversign'
	| 'everyinfra'
	| 'evoliz'
	| 'exa'
	| 'exactonline'
	| 'excel'
	| 'exceptionless'
	| 'exist'
	| 'expensify'
	| 'expo'
	| 'extractaai'
	| 'eztexting'
	| 'facebook'
	| 'facebookleadads'
	| 'faceup'
	| 'factorial'
	| 'fairing'
	| 'fal'
	| 'faraday'
	| 'fashn'
	| 'fastly'
	| 'fathom'
	| 'fathomai'
	| 'fathomanalytics'
	| 'fattureincloud'
	| 'favro'
	| 'feedbin'
	| 'feathery'
	| 'fellow'
	| 'felt'
	| 'fergus'
	| 'fiberai'
	| 'fibery'
	| 'fidel'
	| 'fieldpulse'
	| 'figma'
	| 'filescom'
	| 'filevine'
	| 'filloutforms'
	| 'filtrat'
	| 'finage'
	| 'financialdatasets'
	| 'findymail'
	| 'finerworks'
	| 'finlight'
	| 'finmei'
	| 'finmo'
	| 'finnhub'
	| 'firebase'
	| 'fireberry'
	| 'firecrawl'
	| 'fireflies'
	| 'fireflyiii'
	| 'fireworks'
	| 'firstbase'
	| 'fishaudio'
	| 'fitbit'
	| 'fivetran'
	| 'fixer'
	| 'flagsmith'
	| 'flatfile'
	| 'fleetio'
	| 'flexisign'
	| 'float'
	| 'floo'
	| 'flotiq'
	| 'flutterwave'
	| 'fluxguard'
	| 'fly'
	| 'folk'
	| 'followupboss'
	| 'fomo'
	| 'fooddatacentral'
	| 'forcemanager'
	| 'formbricks'
	| 'formcarry'
	| 'formcrafts'
	| 'formdesk'
	| 'formidableforms'
	| 'formio'
	| 'formsite'
	| 'formstackdocuments'
	| 'fortnox'
	| 'foursquare'
	| 'fourthwall'
	| 'foxyio'
	| 'frameio'
	| 'fraudlabspro'
	| 'fred'
	| 'freeagent'
	| 'freshbooks'
	| 'freshdesk'
	| 'freshsales'
	| 'freshservice'
	| 'frigade'
	| 'frigate'
	| 'front'
	| 'fullenrich'
	| 'fullstory'
	| 'fundable'
	| 'fundmomentum'
	| 'fundraiseup'
	| 'fuseai'
	| 'gagelist'
	| 'gamma'
	| 'gandi'
	| 'garmin'
	| 'gatherup'
	| 'gelato'
	| 'gem'
	| 'gemini'
	| 'genderapi'
	| 'genderapiio'
	| 'genderize'
	| 'genesys'
	| 'geoapify'
	| 'geocodio'
	| 'geokeo'
	| 'getaccept'
	| 'getdpd'
	| 'getleadsio'
	| 'getprospect'
	| 'getresponse'
	| 'gettyimages'
	| 'getxapi'
	| 'ghost'
	| 'giftup'
	| 'gigasheet'
	| 'giphy'
	| 'gitbook'
	| 'gitea'
	| 'github'
	| 'gitlab'
	| 'givebutter'
	| 'gladia'
	| 'glean'
	| 'gleap'
	| 'glide'
	| 'globalping'
	| 'glpi'
	| 'gmail'
	| 'gmailmcp'
	| 'gmicloud'
	| 'gocanvas'
	| 'gocardless'
	| 'godaddy'
	| 'godial'
	| 'gong'
	| 'goodbits'
	| 'goody'
	| 'googleaddressvalidation'
	| 'googleadmin'
	| 'googleads'
	| 'googleadsense'
	| 'googleanalytics'
	| 'googleappsscript'
	| 'googlebigquery'
	| 'googlebusinessprofile'
	| 'googlecalendar'
	| 'googlecalendarmcp'
	| 'googlechat'
	| 'googlecloud'
	| 'googledriveactivity'
	| 'googleforms'
	| 'googlemerchantcenter'
	| 'googlephotos'
	| 'googleclassroom'
	| 'googlecloudvision'
	| 'googlecontacts'
	| 'googledocs'
	| 'googledrive'
	| 'googledrivemcp'
	| 'googlekeep'
	| 'googlemaps'
	| 'googlemeet'
	| 'googleplay'
	| 'googlesheets'
	| 'googlesearchconsole'
	| 'googlesiteverification'
	| 'googleslides'
	| 'googletagmanager'
	| 'googletasks'
	| 'gorgias'
	| 'gosquared'
	| 'gotomeeting'
	| 'govee'
	| 'gradium'
	| 'grafana'
	| 'grain'
	| 'granola'
	| 'granolamcp'
	| 'graphhopper'
	| 'gravityforms'
	| 'greenhouse'
	| 'greptile'
	| 'greynoise'
	| 'griptape'
	| 'grist'
	| 'groqcloud'
	| 'growthbook'
	| 'gtmetrix'
	| 'guesty'
	| 'gumroad'
	| 'guru'
	| 'gusto'
	| 'habitica'
	| 'hackernews'
	| 'hackerone'
	| 'hackerrankwork'
	| 'hackmd'
	| 'hail'
	| 'halopsa'
	| 'handwrytten'
	| 'happyscribe'
	| 'hardcover'
	| 'harness'
	| 'harvest'
	| 'harvestapi'
	| 'hashnode'
	| 'hasura'
	| 'haveibeenpwned'
	| 'headout'
	| 'healthchecks'
	| 'heap'
	| 'heartbeat'
	| 'helicone'
	| 'helixdb'
	| 'helloasso'
	| 'helpdesk'
	| 'helpscout'
	| 'helpwise'
	| 'here'
	| 'heroku'
	| 'hetzner'
	| 'aiven'
	| 'artic'
	| 'bitrise'
	| 'chembl'
	| 'clinicaltrials'
	| 'confluent'
	| 'eia'
	| 'ensembl'
	| 'europepmc'
	| 'gbif'
	| 'hotmart'
	| 'hyros'
	| 'immich'
	| 'inngest'
	| 'instapage'
	| 'invoiceninja'
	| 'jellyfin'
	| 'jobtread'
	| 'jumpseller'
	| 'karakeep'
	| 'kestra'
	| 'kisi'
	| 'karbon'
	| 'kiwify'
	| 'krisp'
	| 'langflow'
	| 'learndash'
	| 'lessannoyingcrm'
	| 'litellm'
	| 'littlegreenlight'
	| 'lofty'
	| 'manus'
	| 'matomo'
	| 'matrix'
	| 'mautic'
	| 'mealie'
	| 'memberful'
	| 'memberpress'
	| 'memos'
	| 'meraki'
	| 'methodcrm'
	| 'metricool'
	| 'mindee'
	| 'nginxproxymanager'
	| 'nifty'
	| 'ninety'
	| 'ninjaforms'
	| 'oddsrelay'
	| 'officernd'
	| 'novu'
	| 'onepagecrm'
	| 'onfleet'
	| 'onshape'
	| 'ontraport'
	| 'openobserve'
	| 'ortto'
	| 'ovhcloud'
	| 'ownerrez'
	| 'paperlessngx'
	| 'partnerstack'
	| 'payloadcms'
	| 'pihole'
	| 'pipefy'
	| 'planday'
	| 'plugandpay'
	| 'plunk'
	| 'pocketbase'
	| 'portainer'
	| 'practicebetter'
	| 'proxmox'
	| 'pushpress'
	| 'redash'
	| 'repairdesk'
	| 'prefect'
	| 'productive'
	| 'propertyradar'
	| 'publer'
	| 'rescuetime'
	| 'rezdy'
	| 'rocketchat'
	| 'runware'
	| 'sakari'
	| 'saleor'
	| 'samcart'
	| 'seam'
	| 'sendblue'
	| 'sierrainteractive'
	| 'signoz'
	| 'simplybook'
	| 'skilljar'
	| 'smallestai'
	| 'snovio'
	| 'slicktext'
	| 'smoobu'
	| 'stirlingpdf'
	| 'strapi'
	| 'surveysparrow'
	| 'swoogo'
	| 'systemeio'
	| 'tavus'
	| 'tawkto'
	| 'teamupcalendar'
	| 'teamworkdesk'
	| 'temporal'
	| 'tidio'
	| 'trengo'
	| 'trilium'
	| 'typesense'
	| 'unifi'
	| 'hevy'
	| 'hex'
	| 'hexpm'
	| 'heygen'
	| 'heymarket'
	| 'heypocket'
	| 'heyreach'
	| 'heyy'
	| 'heyzine'
	| 'hibob'
	| 'higgsfield'
	| 'highlevel'
	| 'hireflix'
	| 'hitpay'
	| 'hive'
	| 'hlrlookup'
	| 'holded'
	| 'holidayapi'
	| 'homeassistant'
	| 'honeybadger'
	| 'honeycomb'
	| 'honeyhive'
	| 'hookdeck'
	| 'hostaway'
	| 'hostinger'
	| 'hotspotsystem'
	| 'housecallpro'
	| 'htmlcsstoimage'
	| 'htmltoimage'
	| 'hubplanner'
	| 'hubrise'
	| 'hubspot'
	| 'hubstaff'
	| 'huggingface'
	| 'humaans'
	| 'humanitix'
	| 'hunterio'
	| 'huntress'
	| 'hydradb'
	| 'hypeauditor'
	| 'hyperbrowser'
	| 'hystruct'
	| 'icloudcalendar'
	| 'icloudcontacts'
	| 'icloudmail'
	| 'icons8'
	| 'icypeas'
	| 'idealpostcodes'
	| 'identitycheck'
	| 'ideogram'
	| 'ignisign'
	| 'ilert'
	| 'ilovepdf'
	| 'imagekit'
	| 'imagior'
	| 'imejisio'
	| 'imgbb'
	| 'imgix'
	| 'impact'
	| 'importly'
	| 'inboxkit'
	| 'incidentio'
	| 'infisical'
	| 'inflow'
	| 'influxdb'
	| 'infobip'
	| 'inkbox'
	| 'inoreader'
	| 'insightly'
	| 'insightoai'
	| 'instabox'
	| 'instacart'
	| 'instagram'
	| 'instantly'
	| 'instapaper'
	| 'instatus'
	| 'intercom'
	| 'internetarchive'
	| 'intervalsicu'
	| 'interzoid'
	| 'ip2location'
	| 'ip2proxy'
	| 'ip2whois'
	| 'ipdataco'
	| 'ipinfo'
	| 'iplocate'
	| 'ipstack'
	| 'iqair'
	| 'ironclad'
	| 'iterable'
	| 'itglue'
	| 'jamf'
	| 'jazzhr'
	| 'jenkins'
	| 'jfrog'
	| 'jibble'
	| 'jigsawstack'
	| 'jiminny'
	| 'jina'
	| 'jinko'
	| 'jira'
	| 'jiradatacenter'
	| 'jiraservicemanagement'
	| 'jobadder'
	| 'jobber'
	| 'jobdiva'
	| 'jobnimbus'
	| 'joggai'
	| 'jotform'
	| 'jsdelivr'
	| 'judgeme'
	| 'jumpcloud'
	| 'junglescout'
	| 'justcall'
	| 'justworks'
	| 'kadoa'
	| 'kaggle'
	| 'kajabi'
	| 'kalshi'
	| 'kanbanize'
	| 'kanbantool'
	| 'kandji'
	| 'kapso'
	| 'keap'
	| 'keen'
	| 'keenable'
	| 'kernel'
	| 'keycloak'
	| 'keyword'
	| 'kibana'
	| 'kick'
	| 'kickbox'
	| 'kintone'
	| 'kit'
	| 'kittai'
	| 'klaviyo'
	| 'klazify'
	| 'kling'
	| 'klipfolio'
	| 'knack'
	| 'knock'
	| 'knowbe4'
	| 'kobotoolbox'
	| 'kofi'
	| 'kommo'
	| 'kontentai'
	| 'koyeb'
	| 'kraken'
	| 'krakenio'
	| 'krea'
	| 'kroger'
	| 'kustomer'
	| 'kvcore'
	| 'labs64netlicensing'
	| 'lagrowthmachine'
	| 'landbot'
	| 'langfuse'
	| 'langsmith'
	| 'languagetool'
	| 'laposta'
	| 'lark'
	| 'launchdarkly'
	| 'layerre'
	| 'leadboxer'
	| 'leadfeeder'
	| 'leadmagic'
	| 'leadocean'
	| 'leadsforge'
	| 'leadsimple'
	| 'leadsquared'
	| 'leapcrm'
	| 'leapsome'
	| 'learnworlds'
	| 'leewou'
	| 'leexi'
	| 'leiga'
	| 'lemlist'
	| 'lemonsqueezy'
	| 'leonardo'
	| 'letta'
	| 'lever'
	| 'lexoffice'
	| 'lichess'
	| 'lifx'
	| 'lightspeedretail'
	| 'line'
	| 'linear'
	| 'linguapop'
	| 'linkedin'
	| 'linkedpulse'
	| 'linkhut'
	| 'linkly'
	| 'linkup'
	| 'linode'
	| 'linq'
	| 'listclean'
	| 'listenbrainz'
	| 'listennotes'
	| 'listmonk'
	| 'litescrape'
	| 'litmos'
	| 'livechat'
	| 'livekit'
	| 'livesession'
	| 'livestorm'
	| 'llamacloud'
	| 'llmwhisperer'
	| 'lob'
	| 'lodgify'
	| 'logbrew'
	| 'logfire'
	| 'logodev'
	| 'lokalise'
	| 'looker'
	| 'lookerstudio'
	| 'loomio'
	| 'loopreturns'
	| 'loops'
	| 'lovable'
	| 'loyaltylion'
	| 'loyverse'
	| 'lucid'
	| 'lulu'
	| 'luma'
	| 'lumos'
	| 'magichour'
	| 'magicpatterns'
	| 'lusha'
	| 'mailbluster'
	| 'mailboxlayer'
	| 'mailboxvalidator'
	| 'mailchannels'
	| 'mailcheck'
	| 'mailchimp'
	| 'mailcoach'
	| 'maildroppa'
	| 'mailercheck'
	| 'mailercloud'
	| 'mailerlite'
	| 'mailersend'
	| 'mailgun'
	| 'mailjet'
	| 'mailmanapi'
	| 'mailslurp'
	| 'mailsso'
	| 'mailtrap'
	| 'mailup'
	| 'mailvalid'
	| 'maintainx'
	| 'make'
	| 'malwarebytes'
	| 'manatal'
	| 'mandrill'
	| 'manychat'
	| 'mapbox'
	| 'maritime'
	| 'marketo'
	| 'marketstack'
	| 'martllm'
	| 'mastodon'
	| 'mathpix'
	| 'mattermost'
	| 'matterport'
	| 'maximizer'
	| 'maxio'
	| 'mediastack'
	| 'meetgeek'
	| 'meilisearch'
	| 'meistertask'
	| 'melo'
	| 'mem'
	| 'mem0'
	| 'memberstack'
	| 'memberspace'
	| 'memberspot'
	| 'membervault'
	| 'mendeley'
	| 'mercury'
	| 'merriamwebsterdict'
	| 'meshy'
	| 'metaads'
	| 'metabase'
	| 'metaview'
	| 'metronome'
	| 'mezmo'
	| 'microsoftadvertising'
	| 'microsoftbookings'
	| 'microsoftclarity'
	| 'microsoftdataverse'
	| 'microsoftdefender'
	| 'microsoftentraid'
	| 'microsoftfabric'
	| 'microsoftintune'
	| 'microsoftplanner'
	| 'microsoftpurview'
	| 'microsoftsentinel'
	| 'microsofttodo'
	| 'mightynetworks'
	| 'millionphones'
	| 'millionverifier'
	| 'mimecast'
	| 'mindbody'
	| 'minerstat'
	| 'minimax'
	| 'mireye'
	| 'miro'
	| 'miru'
	| 'missive'
	| 'mistralai'
	| 'mitti'
	| 'mixmax'
	| 'mixpanel'
	| 'mobbin'
	| 'mocean'
	| 'moco'
	| 'modal'
	| 'modelry'
	| 'modmed'
	| 'mollie'
	| 'monday'
	| 'mondaymcp'
	| 'moneybird'
	| 'mongodbatlas'
	| 'moodle'
	| 'moonclerk'
	| 'moosend'
	| 'mopinion'
	| 'moretrees'
	| 'motherduck'
	| 'moz'
	| 'motion'
	| 'mrscraper'
	| 'msg91'
	| 'mural'
	| 'musicbrainz'
	| 'mux'
	| 'mxtechnologies'
	| 'mxtoolbox'
	| 'myemailverifier'
	| 'myob'
	| 'n8n'
	| 'nagerdate'
	| 'namecheap'
	| 'namely'
	| 'namsor'
	| 'nango'
	| 'nanonets'
	| 'nasa'
	| 'nasdaq'
	| 'nationalparks'
	| 'nationbuilder'
	| 'needle'
	| 'neo4j'
	| 'neon'
	| 'neoncrm'
	| 'netapi'
	| 'nethunt'
	| 'netlify'
	| 'neuronwriter'
	| 'netsuite'
	| 'neutrino'
	| 'newrelic'
	| 'ngrok'
	| 'niftyimages'
	| 'ninjaone'
	| 'ninox'
	| 'neverbounce'
	| 'newsapi'
	| 'nextcloud'
	| 'nextdns'
	| 'nmbrs'
	| 'noaa'
	| 'nocodb'
	| 'nocrm'
	| 'northflank'
	| 'notion'
	| 'nozbeteams'
	| 'npm'
	| 'ntfy'
	| 'nuget'
	| 'numverify'
	| 'nusiiproposals'
	| 'nutrient'
	| 'nutshell'
	| 'nylas'
	| 'ocrspace'
	| 'ocrwebservice'
	| 'octen'
	| 'octopusdeploy'
	| 'odoo'
	| 'ohdear'
	| 'okendo'
	| 'oksign'
	| 'okta'
	| 'ollama'
	| 'olostep'
	| 'omnisend'
	| 'onedesk'
	| 'onedrive'
	| 'oneflow'
	| 'onelogin'
	| 'onenote'
	| 'onepassword'
	| 'onesignal'
	| 'openai'
	| 'openalex'
	| 'opencage'
	| 'openexchangerates'
	| 'openfda'
	| 'openfoodfacts'
	| 'opengraph'
	| 'openlayer'
	| 'openlibrary'
	| 'openmeteo'
	| 'openproject'
	| 'openrouter'
	| 'opensea'
	| 'opensearch'
	| 'openseo'
	| 'openstreetmap'
	| 'openverse'
	| 'openweathermap'
	| 'opik'
	| 'opnform'
	| 'opoint'
	| 'optimizely'
	| 'optimoroute'
	| 'orb'
	| 'orbit'
	| 'orderdesk'
	| 'ordinal'
	| 'orshot'
	| 'oura'
	| 'outbounddev'
	| 'outline'
	| 'outlook'
	| 'outreach'
	| 'packagist'
	| 'paddle'
	| 'pagerduty'
	| 'pandadoc'
	| 'paradym'
	| 'paperform'
	| 'parallel'
	| 'parma'
	| 'parsehub'
	| 'parsera'
	| 'parseur'
	| 'parsio'
	| 'passcreator'
	| 'passslot'
	| 'patreon'
	| 'paychex'
	| 'paycor'
	| 'payfit'
	| 'payhere'
	| 'payhip'
	| 'paylocity'
	| 'paypal'
	| 'paystack'
	| 'pcloud'
	| 'pdf4me'
	| 'pdfapi'
	| 'pdfblocks'
	| 'pdfco'
	| 'pdfgen'
	| 'pdfless'
	| 'pdfmonkey'
	| 'pdfvector'
	| 'pdl'
	| 'pennylane'
	| 'perplexityai'
	| 'personio'
	| 'phantombuster'
	| 'phoneburner'
	| 'photoroom'
	| 'phrase'
	| 'piapi'
	| 'piggy'
	| 'pigment'
	| 'pinata'
	| 'pinecone'
	| 'pingdom'
	| 'pingone'
	| 'pinterest'
	| 'pipedream'
	| 'pipedrive'
	| 'pendo'
	| 'penpot'
	| 'perigon'
	| 'pipelinecrm'
	| 'placekey'
	| 'placid'
	| 'persistiq'
	| 'plaid'
	| 'plain'
	| 'persona'
	| 'pexels'
	| 'piloterr'
	| 'pilvio'
	| 'pixabay'
	| 'plane'
	| 'planetscale'
	| 'planly'
	| 'planningcenteronline'
	| 'platerecognizer'
	| 'plausible'
	| 'planyo'
	| 'pleo'
	| 'plivo'
	| 'ploid'
	| 'podbean'
	| 'podio'
	| 'podium'
	| 'pointagram'
	| 'pokeapi'
	| 'polar'
	| 'polygon'
	| 'polygonio'
	| 'polymarket'
	| 'porkbun'
	| 'positionstack'
	| 'postalytics'
	| 'postgrid'
	| 'postgridverify'
	| 'postiz'
	| 'postmark'
	| 'postonce'
	| 'powerbi'
	| 'powerpoint'
	| 'predicthq'
	| 'predictleads'
	| 'prerender'
	| 'prestashop'
	| 'printful'
	| 'prismic'
	| 'proabono'
	| 'posthog'
	| 'postman'
	| 'printify'
	| 'printnode'
	| 'prisma'
	| 'processstreet'
	| 'procore'
	| 'productboard'
	| 'productlane'
	| 'promptlayer'
	| 'proofly'
	| 'prospeo'
	| 'publora'
	| 'pubmed'
	| 'pulumi'
	| 'pumble'
	| 'pushbullet'
	| 'pushbytechulus'
	| 'pushinator'
	| 'pushover'
	| 'pushpaychms'
	| 'pylon'
	| 'pypi'
	| 'qdrant'
	| 'qonto'
	| 'quaderno'
	| 'qualtrics'
	| 'quickbase'
	| 'quickbooks'
	| 'quickenrich'
	| 'quicknode'
	| 'quire'
	| 'quo'
	| 'qwilr'
	| 'radar'
	| 'ragie'
	| 'ragic'
	| 'raindrop'
	| 'raisely'
	| 'railway'
	| 'ramp'
	| 'rapid7'
	| 'rawg'
	| 'razorpay'
	| 'rcsbpdb'
	| 'rdstation'
	| 'readai'
	| 'readme'
	| 'readwise'
	| 'realphonevalidation'
	| 'reamaze'
	| 'reapi'
	| 'rebrandly'
	| 'recallai'
	| 'recharge'
	| 'recraft'
	| 'recruitcrm'
	| 'recruitee'
	| 'recruiterflow'
	| 'recurly'
	| 'redcircle'
	| 'reddit'
	| 'redditads'
	| 'redirectpizza'
	| 'redmine'
	| 'reducto'
	| 'referralrock'
	| 'refiner'
	| 'reloadly'
	| 'remarkety'
	| 'remoet'
	| 'remoteretrieval'
	| 'removebg'
	| 'render'
	| 'renderform'
	| 'rentman'
	| 'repairshopr'
	| 'replicate'
	| 'replyio'
	| 'resend'
	| 'respondio'
	| 'retailed'
	| 'retellai'
	| 'retently'
	| 'retool'
	| 'revai'
	| 'revenuecat'
	| 'reversecontact'
	| 'revolt'
	| 'revolutbusiness'
	| 'ridewithgps'
	| 'ringcentral'
	| 'ringover'
	| 'rippling'
	| 'ritekit'
	| 'rizamo'
	| 'roam'
	| 'roboflow'
	| 'rocketadmin'
	| 'rocketlane'
	| 'rocketreach'
	| 'rollbar'
	| 'rootly'
	| 'ror'
	| 'rosette'
	| 'route4me'
	| 'rubygems'
	| 'rudderstacktransform'
	| 'runpod'
	| 'runway'
	| 'safetyculture'
	| 'sageaccounting'
	| 'sageintacct'
	| 'salesflare'
	| 'salesforce'
	| 'salesloft'
	| 'salesmate'
	| 'salesmsg'
	| 'samsara'
	| 'sanity'
	| 'sapconcur'
	| 'saperly'
	| 'sapsuccessfactors'
	| 'satismeter'
	| 'saucelabs'
	| 'savvycal'
	| 'scaleai'
	| 'scaleway'
	| 'scheduleonce'
	| 'scispace'
	| 'scrapecreators'
	| 'scrapedo'
	| 'scrapegraphai'
	| 'scrapfly'
	| 'scrapingant'
	| 'scrapingbee'
	| 'scrapingrabbit'
	| 'screenshotbase'
	| 'screenshotfyi'
	| 'screenshotone'
	| 'scrubby'
	| 'search1api'
	| 'searchapi'
	| 'seatable'
	| 'secedgar'
	| 'securitytrails'
	| 'segment'
	| 'segmetrics'
	| 'sellfy'
	| 'sellsy'
	| 'semanticscholar'
	| 'semgrep'
	| 'semrush'
	| 'sendbird'
	| 'sendcloud'
	| 'sender'
	| 'sendfox'
	| 'sendgrid'
	| 'sendlane'
	| 'sendpulse'
	| 'sendspark'
	| 'sensibo'
	| 'sentinelone'
	| 'sentry'
	| 'seqera'
	| 'sequenzy'
	| 'seranking'
	| 'serpapi'
	| 'serper'
	| 'serply'
	| 'serpstack'
	| 'serpstat'
	| 'serveravatar'
	| 'servicefusion'
	| 'servicem8'
	| 'servicenow'
	| 'servicetitan'
	| 'sevdesk'
	| 'sevenio'
	| 'sevenshifts'
	| 'seventeentrack'
	| 'sharefile'
	| 'sharepoint'
	| 'sharetribe'
	| 'shipbob'
	| 'shipday'
	| 'shipengine'
	| 'shippo'
	| 'shodan'
	| 'shopify'
	| 'shopline'
	| 'shopware'
	| 'shortcut'
	| 'shortenrest'
	| 'shortio'
	| 'shortpixel'
	| 'shotstack'
	| 'sidetracker'
	| 'signalwire'
	| 'signeasy'
	| 'signnow'
	| 'signpath'
	| 'signrequest'
	| 'signwell'
	| 'similarweb'
	| 'simlacom'
	| 'simpleanalytics'
	| 'simplekpi'
	| 'simplelocalize'
	| 'simplero'
	| 'simplesat'
	| 'sinch'
	| 'site24x7'
	| 'siteleaf'
	| 'sitespeakai'
	| 'sixtyfour'
	| 'skio'
	| 'skyfire'
	| 'skyvern'
	| 'slack'
	| 'slackbot'
	| 'slazzer'
	| 'slite'
	| 'smartlead'
	| 'smartrecruiters'
	| 'smartsheet'
	| 'smartsuite'
	| 'smolmachines'
	| 'smsalert'
	| 'smtp2go'
	| 'smugmug'
	| 'snapchat'
	| 'snipeit'
	| 'snowflake'
	| 'snyk'
	| 'socialfetch'
	| 'softr'
	| 'solapi'
	| 'sonarqube'
	| 'sonos'
	| 'sophoscentral'
	| 'sourcegraph'
	| 'speechmatics'
	| 'spendesk'
	| 'spider'
	| 'splitwise'
	| 'splunk'
	| 'spondyr'
	| 'spoki'
	| 'spotlightr'
	| 'spotify'
	| 'spreaker'
	| 'sproutsocial'
	| 'square'
	| 'squarespace'
	| 'stability'
	| 'stackai'
	| 'stackby'
	| 'stackexchange'
	| 'stannp'
	| 'starton'
	| 'statsig'
	| 'statuscake'
	| 'statuspal'
	| 'steel'
	| 'stepfun'
	| 'storeganise'
	| 'storerocket'
	| 'stormboard'
	| 'stormglass'
	| 'strale'
	| 'strava'
	| 'streak'
	| 'streamtime'
	| 'stripe'
	| 'storyblok'
	| 'studiobyai21labs'
	| 'stytch'
	| 'suitedash'
	| 'sumble'
	| 'sumologic'
	| 'superchat'
	| 'supermemory'
	| 'supersaas'
	| 'sumup'
	| 'supabase'
	| 'supabird'
	| 'supadata'
	| 'superset'
	| 'supportbee'
	| 'surecontact'
	| 'surf'
	| 'surfe'
	| 'surge'
	| 'surveymonkey'
	| 'swaggerhub'
	| 'suzanne'
	| 'svix'
	| 'sympla'
	| 'synthesia'
	| 'synthflowai'
	| 'tableau'
	| 'taggun'
	| 'tailscale'
	| 'talenthr'
	| 'talentlms'
	| 'tapfiliate'
	| 'tally'
	| 'taskade'
	| 'tave'
	| 'teamcity'
	| 'teamleader'
	| 'teamtailor'
	| 'teamup'
	| 'teamviewer'
	| 'telnyx'
	| 'teltel'
	| 'templatefox'
	| 'tempo'
	| 'tenable'
	| 'terraform'
	| 'testrail'
	| 'thanksio'
	| 'tavily'
	| 'taxjar'
	| 'tavilymcp'
	| 'templated'
	| 'textcortex'
	| 'teable'
	| 'teamcamp'
	| 'teams'
	| 'teamwork'
	| 'telegram'
	| 'textit'
	| 'textrazor'
	| 'theirstack'
	| 'thejobsapi'
	| 'theoddsapi'
	| 'thesportsdb'
	| 'thinkific'
	| 'threads'
	| 'threecx'
	| 'thrivecart'
	| 'ticketmaster'
	| 'tickettailor'
	| 'ticktick'
	| 'tidycal'
	| 'tiingo'
	| 'tikhub'
	| 'tiktok'
	| 'tiktokads'
	| 'timecamp'
	| 'timelinesai'
	| 'timelink'
	| 'timely'
	| 'timetastic'
	| 'tinyfish'
	| 'tinypng'
	| 'tinyurl'
	| 'tipalti'
	| 'tisane'
	| 'tldv'
	| 'todoist'
	| 'togetherai'
	| 'tomba'
	| 'tomorrowio'
	| 'tomtom'
	| 'toggl'
	| 'tokenmetrics'
	| 'toneden'
	| 'toodledo'
	| 'tpscheck'
	| 'trackingmore'
	| 'trakt'
	| 'transistor'
	| 'transloadit'
	| 'trello'
	| 'tremendous'
	| 'trestleiq'
	| 'triggercmd'
	| 'triggerdev'
	| 'tripadvisor'
	| 'triplewhale'
	| 'tripo'
	| 'trustpilot'
	| 'truvera'
	| 'tsheets'
	| 'tumblr'
	| 'turbotpipes'
	| 'turso'
	| 'tuya'
	| 'twelvedata'
	| 'twentycrm'
	| 'twentyfirst'
	| 'twentyonerisk'
	| 'twilio'
	| 'twist'
	| 'twitch'
	| 'twitter'
	| 'twitterapiio'
	| 'twitterdata'
	| 'twittrapi'
	| 'twocaptcha'
	| 'twochat'
	| 'typecast'
	| 'typeform'
	| 'typefully'
	| 'typesafe'
	| 'u301'
	| 'umami'
	| 'unbounce'
	| 'unione'
	| 'unipile'
	| 'uniprot'
	| 'unisender'
	| 'uniswapapi'
	| 'unkey'
	| 'unleash'
	| 'unsplash'
	| 'unstructured'
	| 'updownio'
	| 'uploadcare'
	| 'upstash'
	| 'uptimerobot'
	| 'urlscan'
	| 'uscreen'
	| 'userflow'
	| 'userlist'
	| 'userstack'
	| 'usgsearthquakes'
	| 'usgswater'
	| 'valyu'
	| 'vanta'
	| 'vapi'
	| 'vaquill'
	| 'vastai'
	| 'vectorshift'
	| 'veed'
	| 'veevavault'
	| 'vercel'
	| 'verifiedemail'
	| 'verifiemail'
	| 'veriphone'
	| 'vestaboard'
	| 'videoask'
	| 'vidyard'
	| 'vikunja'
	| 'vimeo'
	| 'vincere'
	| 'virtuous'
	| 'virustotal'
	| 'visualping'
	| 'vitally'
	| 'vivaengage'
	| 'vlmrun'
	| 'voiceflow'
	| 'vonage'
	| 'voyage'
	| 'vpndetection'
	| 'vtex'
	| 'vtiger'
	| 'vultr'
	| 'vwo'
	| 'waboxapp'
	| 'wachete'
	| 'waitwhile'
	| 'waiverfile'
	| 'wakatime'
	| 'walmart'
	| 'wati'
	| 'wave'
	| 'wealthbox'
	| 'weatherapi'
	| 'weatherstack'
	| 'weaviate'
	| 'web3career'
	| 'webcrawlerapi'
	| 'webex'
	| 'webflow'
	| 'webinargeek'
	| 'webscraperio'
	| 'webscrapingai'
	| 'webvizio'
	| 'wetravel'
	| 'whatconverts'
	| 'whatsapp'
	| 'whautomate'
	| 'whoisfreaks'
	| 'whoop'
	| 'whop'
	| 'wikidata'
	| 'wikijs'
	| 'wikipedia'
	| 'windmill'
	| 'winstonai'
	| 'wise'
	| 'wisprflow'
	| 'wistia'
	| 'witai'
	| 'wix'
	| 'wiza'
	| 'woocommerce'
	| 'woodpeckerco'
	| 'word'
	| 'wordpress'
	| 'workable'
	| 'workato'
	| 'workday'
	| 'workdayadaptiveplanning'
	| 'workflowy'
	| 'workfront'
	| 'workiom'
	| 'workiz'
	| 'workos'
	| 'worksnaps'
	| 'worldbank'
	| 'worldnewsapi'
	| 'wpforms'
	| 'wrike'
	| 'writer'
	| 'wufoo'
	| 'xai'
	| 'xata'
	| 'xendit'
	| 'xero'
	| 'xquik'
	| 'yandex'
	| 'yelp'
	| 'ynab'
	| 'youcanbookme'
	| 'youcom'
	| 'youform'
	| 'youtrack'
	| 'youtube'
	| 'zammad'
	| 'zeffy'
	| 'zendesk'
	| 'zendesksell'
	| 'zenefits'
	| 'zenrows'
	| 'zenserp'
	| 'zep'
	| 'zeplin'
	| 'zernio'
	| 'zerobounce'
	| 'zerodha'
	| 'zettle'
	| 'zigpoll'
	| 'zilliz'
	| 'zohoanalytics'
	| 'zohobigin'
	| 'zohobilling'
	| 'zohobookings'
	| 'zohobooks'
	| 'zohobugtracker'
	| 'zohocalendar'
	| 'zohocampaigns'
	| 'zohocliq'
	| 'zohocreator'
	| 'zohocrm'
	| 'zohodesk'
	| 'zohoexpense'
	| 'zohoforms'
	| 'zohofsm'
	| 'zohoinventory'
	| 'zohoinvoice'
	| 'zohomail'
	| 'zohomeeting'
	| 'zohopeople'
	| 'zohoprojects'
	| 'zohorecruit'
	| 'zohosalesiq'
	| 'zohosheet'
	| 'zohosign'
	| 'zohoworkdrive'
	| 'zoom'
	| 'zoominfo'
	| 'zotero'
	| 'zulip'
	| 'zuora'
	| 'zyte'
	| (string & {});

export type AuthTypes =
	| 'oauth_2'
	| 'api_key'
	| 'bot_token'
	| 'managed'
	| 'managed_pricing';

export type PickAuth<T extends AuthTypes> = T;
