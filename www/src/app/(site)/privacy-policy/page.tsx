import type { Metadata } from 'next';

import {
	LegalDivider,
	LegalDocument,
	LegalSection,
	LegalSubsection,
	legalLinkClassName,
} from '@/components/legal/legal-document';
import { socialMetadata } from '@/lib/social-metadata';

const TITLE = 'Privacy Policy';
const DESCRIPTION =
	'How Corsair handles information for hub.corsair.dev, the Corsair SDK, Corsair Cloud, and related services.';

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: {
		canonical: '/privacy-policy',
	},
	...socialMetadata({
		title: TITLE,
		description: DESCRIPTION,
		path: '/privacy-policy',
	}),
};

const CONTACT_EMAIL = 'team@corsair.dev';
const LAST_UPDATED = 'January 2, 2027';
const LOG_RETENTION_PERIOD = '90 days';

export default function PrivacyPolicyPage() {
	return (
		<LegalDocument
			title="Privacy Policy"
			lastUpdated={LAST_UPDATED}
			relatedLink={{ href: '/terms-of-service', label: 'Terms of Service' }}
		>
			<section className="space-y-4">
				<p>
					This Privacy Policy describes how Demeter AI, Inc., doing business as
					Corsair (&ldquo;
					<strong className="font-medium text-foreground">Corsair</strong>
					,&rdquo; &ldquo;
					<strong className="font-medium text-foreground">we</strong>,&rdquo;
					&ldquo;
					<strong className="font-medium text-foreground">us</strong>,&rdquo; or
					&ldquo;
					<strong className="font-medium text-foreground">our</strong>
					&rdquo;) handles information in connection with our integration
					infrastructure, hosted platform at hub.corsair.dev, open-source SDK (
					<code translate="no" className="text-sm">
						corsair
					</code>{' '}
					and plugin packages), and hosted runtime offering (&ldquo;
					<strong className="font-medium text-foreground">Corsair Cloud</strong>
					&rdquo;) (collectively, the &ldquo;
					<strong className="font-medium text-foreground">Service</strong>
					&rdquo;).
				</p>
				<p>
					Please read this policy carefully. If you have questions, contact us
					at{' '}
					<a href={`mailto:${CONTACT_EMAIL}`} className={legalLinkClassName}>
						{CONTACT_EMAIL}
					</a>
					.
				</p>
			</section>

			<LegalDivider />

			<LegalSection title="1. Who This Policy Applies To">
				<p>
					Corsair is developer infrastructure. Our direct customers are
					developers and companies (&ldquo;
					<strong className="font-medium text-foreground">Customers</strong>
					&rdquo;) who integrate the Corsair SDK into their own applications
					(&ldquo;
					<strong className="font-medium text-foreground">
						Customer Applications
					</strong>
					&rdquo;) so those applications can connect to third-party services on
					behalf of the Customer&apos;s own end users (&ldquo;
					<strong className="font-medium text-foreground">End Users</strong>
					&rdquo;).
				</p>
				<p>This policy explains:</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						What information Corsair collects as the operator of Hub accounts,
						billing, and the control plane;
					</li>
					<li>
						How Corsair handles{' '}
						<strong className="font-medium text-foreground">
							third-party integration data
						</strong>{' '}
						(including credentials and data obtained through integrated APIs)
						under each deployment option described in Section 2; and
					</li>
					<li>
						Your choices and rights with respect to information for which
						Corsair acts as a controller.
					</li>
				</ul>
				<p>
					Customers are independently responsible for their own privacy
					disclosures to their End Users. This policy does not govern how a
					Customer Application uses third-party integration data once obtained —
					that is between the Customer and their End Users. If you are an End
					User of a Customer Application and have questions about your personal
					data, contact that Customer Application directly.
				</p>
			</LegalSection>

			<LegalSection title="2. Deployment Options">
				<p>
					Customers may use Corsair in one of two primary configurations. The
					option you choose determines where integration credentials and related
					data are stored and whether Corsair processes integration payloads in
					the course of providing the Service.
				</p>

				<LegalSubsection title="SDK with Corsair Hub">
					<p>
						In this configuration, you run the Corsair SDK in your own
						application infrastructure and use Corsair Hub (hub.corsair.dev) for
						managed OAuth connect flows, token refresh, webhooks, and related
						control-plane features.{' '}
						<strong className="font-medium text-foreground">
							OAuth tokens, API keys, and other integration credentials are
							stored in a database you operate
						</strong>{' '}
						(not in Corsair&apos;s integration datastore). The SDK encrypts
						stored credentials at rest using envelope encryption; the encryption
						key (
						<code translate="no" className="text-sm">
							CORSAIR_KEK
						</code>
						) is held and managed in your application environment.
					</p>
					<p>
						Calls from your application to third-party APIs are made from your
						infrastructure using the SDK. Corsair does not receive, log, or
						store the substantive content of those API requests or responses as
						part of this path, except as described in Section 4: Hub control
						plane and operational metadata, webhook notifications Hub delivers
						to you, workflow run records if you use Workflows, and data your
						workflows send to Corsair&apos;s optional AI features.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Corsair Cloud">
					<p>
						In this configuration, Corsair hosts a managed SDK runtime for your
						project.{' '}
						<strong className="font-medium text-foreground">
							Third-party integration data flows through Corsair-operated
							servers
						</strong>{' '}
						when your Customer Application invokes integrations through the
						hosted runtime. Corsair processes that data only to provide the
						Service: to run the integrations you configure and to maintain
						connections on your and your End Users&apos; behalf. We do{' '}
						<strong className="font-medium text-foreground">not</strong> use it
						for advertising, sell or license it, use it to train or improve
						machine learning or AI models, analyze its content, or use it to
						develop other products or features.
					</p>
					<p>
						Corsair Cloud{' '}
						<strong className="font-medium text-foreground">
							retains and stores
						</strong>{' '}
						the integration credentials and SDK database contents your project
						needs to operate — including OAuth access and refresh tokens, API
						keys, connection and tenant records, and related metadata — in
						either:
					</p>
					<ul className="list-disc space-y-2 pl-6">
						<li>
							a{' '}
							<strong className="font-medium text-foreground">
								Corsair-managed database
							</strong>{' '}
							on infrastructure Corsair operates (the default for many Cloud
							projects), or
						</li>
						<li>
							a{' '}
							<strong className="font-medium text-foreground">
								database you choose and provide
							</strong>{' '}
							(for example, via a connection URL you supply), where the hosted
							runtime writes the same encrypted SDK data to your database.
						</li>
					</ul>
					<p>
						In both cases, credentials and keys are{' '}
						<strong className="font-medium text-foreground">
							encrypted at rest
						</strong>
						. For Corsair Cloud, Corsair manages the encryption keys for data
						held in the hosted runtime (including Corsair-managed databases);
						for SDK with Hub, you manage{' '}
						<code translate="no" className="text-sm">
							CORSAIR_KEK
						</code>{' '}
						in your environment as described above.
					</p>
					<p>
						A connection&apos;s credentials (such as an End User&apos;s OAuth
						tokens) and the data the SDK stores for that connection are{' '}
						<strong className="font-medium text-foreground">
							retained until you remove the connection or delete the applicable
							Hub project or Cloud environment
						</strong>
						. Integration-level settings, such as your OAuth application&apos;s
						client ID and client secret, and approval requests are retained
						until you delete the applicable Hub project or Cloud environment (or
						as otherwise described in Section 10). This is separate from
						operational logging: when integration calls pass through the hosted
						runtime, Corsair also retains call{' '}
						<strong className="font-medium text-foreground">metadata</strong>{' '}
						(such as timestamps, tenant and plugin identifiers, operation names,
						and success or error signals). It does not keep third-party API
						responses in that record. When an AI assistant makes the request,
						Corsair also keeps what the assistant sent, as described under
						&ldquo;Using Corsair from ChatGPT, Claude, and other
						assistants&rdquo; in Section 4.
					</p>
					<p>
						Corsair Cloud is designed so that one Customer&apos;s data is not
						accessible to other Customers: hosted environments and stored
						credentials are isolated by project and organization, and End Users
						within a Customer Application are isolated logically by tenant
						identifiers in the SDK — not on separate physical hosts per End
						User.
					</p>
				</LegalSubsection>
			</LegalSection>

			<LegalSection title="3. End User Connect Experience">
				<p>
					When an End User connects a third-party account to a Customer
					Application through Corsair Hub, they see a Corsair connect screen
					that identifies the Customer Application by name and states that the
					application is{' '}
					<strong className="font-medium text-foreground">
						powered by Corsair
					</strong>{' '}
					before being redirected to the third party&apos;s authorization flow.
					The connect screen explains that the named Customer Application will
					receive access to the data and permissions the End User approves with
					that third party. The specific scopes or permissions depend on the
					Customer Application&apos;s implemented features.
				</p>
			</LegalSection>

			<LegalSection title="4. Information Corsair Collects and Processes">
				<LegalSubsection title="Hub control plane (all Customers)">
					<p>
						To operate hub.corsair.dev, we collect and process limited
						categories of information, including:
					</p>
					<ul className="list-disc space-y-2 pl-6">
						<li>
							<strong className="font-medium text-foreground">
								Customer account and project information
							</strong>{' '}
							— such as organization and project names, API keys, signing
							secrets, billing and contact details, and team membership;
						</li>
						<li>
							<strong className="font-medium text-foreground">
								Encrypted OAuth application credentials
							</strong>{' '}
							— when you use managed or bring-your-own OAuth applications,
							client identifiers and secrets may be stored encrypted in
							Corsair&apos;s control-plane database to facilitate connect and
							token refresh;
						</li>
						<li>
							<strong className="font-medium text-foreground">
								Webhook notifications and delivery history
							</strong>{' '}
							— the notifications providers send to Hub (including their
							contents), routing identifiers, and delivery status, kept so Hub
							can deliver, retry, and replay notifications to your registered
							endpoints;
						</li>
						<li>
							<strong className="font-medium text-foreground">
								Operational and diagnostic logs
							</strong>{' '}
							— metadata about Service operations (for example, timestamps,
							response codes, and project or environment identifiers). For
							Customers{' '}
							<strong className="font-medium text-foreground">not</strong> using
							Corsair Cloud, these logs are retained for {LOG_RETENTION_PERIOD}{' '}
							and then deleted or anonymized, as described in Section 10.
						</li>
					</ul>
				</LegalSubsection>

				<LegalSubsection title="Token refresh (SDK with Hub)">
					<p>
						When your application refreshes an OAuth access token through Hub,
						we transiently process the refresh token and new access token to
						complete the exchange with the third-party provider. For SDK with
						Hub, we do not persist end-user OAuth tokens in the{' '}
						<strong className="font-medium text-foreground">
							Hub control plane
						</strong>{' '}
						after the refresh completes; tokens remain in your SDK database (or,
						for Corsair Cloud, in the Corsair-managed or customer-provided
						database configured for that project, as described in Section 2).
					</p>
				</LegalSubsection>

				<LegalSubsection title="Corsair Cloud — stored credentials and SDK data">
					<p>
						For Corsair Cloud projects, end-user and application integration
						credentials, tenant connection state, and other data the SDK
						persists to serve your Customer Application are{' '}
						<strong className="font-medium text-foreground">
							stored and retained
						</strong>{' '}
						in your project&apos;s database — either Corsair&apos;s managed
						database or one you provide. Corsair processes and stores this data
						only to operate your hosted runtime, and never for the purposes
						excluded in Section 2.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Third-party integration data we process on your behalf">
					<p>
						Depending on your deployment option, Corsair may process third-party
						integration data (including personal data contained in credentials
						or API payloads) as a{' '}
						<strong className="font-medium text-foreground">
							processor or service provider
						</strong>{' '}
						on your instructions — principally when you use Corsair Cloud, or
						when Hub handles OAuth or webhooks on your behalf. We process that
						data only to provide the Service. We do not have a direct
						relationship with End Users; if you are an End User, contact the
						Customer Application you used to exercise privacy rights regarding
						data processed through Corsair on that Customer&apos;s behalf.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Files returned by integrations">
					<p>
						When an integration call in Corsair Cloud returns a file, such as a
						document downloaded from Google Drive or OneDrive or an email
						attachment, Corsair reads its text so the agent can use it and holds
						a copy, encrypted at rest, only while the file is in use:
					</p>
					<ul className="list-disc space-y-2 pl-6">
						<li>
							A file read from a connected app is held for one hour after it was
							last used, and never more than 24 hours after Corsair fetched it.
							Then the copy and its text are deleted. Corsair keeps a record of
							the file (its name, type, size and the request that returned it,
							with the request encrypted) for up to 30 days after its last use,
							so the file can be fetched from the app again if it is needed.
						</li>
						<li>
							Any other file, such as one an integration generates, is held for
							24 hours.
						</li>
						<li>
							A file is held longer only when you or your agent ask Corsair to
							keep it, and then until it is deleted.
						</li>
					</ul>
					<p>
						Removing a connection deletes the files and records that came from
						it. Corsair does not use these files for any other purpose.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Trakt">
					<p>
						When you connect your Trakt account, Corsair sends Trakt your access
						token and what each request needs: the title, list, or user you ask
						about, and any change you ask for, such as a watchlist entry, a play
						in your history, a rating, a list, a note, a check-in, or a comment.
						Trakt sends back the answer, and Corsair passes it to the AI
						assistant or Customer Application that asked. Corsair stores your
						Trakt sign-in tokens and username. It does not keep a copy of your
						Trakt watchlist, history, ratings, or lists. The activity record and
						workflow runs described below follow their own rules.
					</p>
					<p>
						To disconnect, remove the Trakt connection in Corsair. Corsair then
						deletes its Trakt tokens. You can also remove Corsair&apos;s access
						on Trakt&apos;s{' '}
						<a
							href="https://app.trakt.tv/settings/apps/connected"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							connected apps page
						</a>
						, or email {CONTACT_EMAIL} to have your data deleted. Corsair uses
						Trakt but is not endorsed or certified by Trakt.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Using Corsair from ChatGPT, Claude, and other assistants">
					<p>
						When you connect an AI assistant to Corsair, it sends us your
						requests and we send back the results. The assistant&apos;s provider
						handles that data under its own terms.
					</p>
					<ul className="list-disc space-y-2 pl-6">
						<li>
							<strong className="font-medium text-foreground">
								Activity record.
							</strong>{' '}
							For each request we keep the tool and actions used, the time,
							whether it worked, the IDs of the records involved, a short label
							for what you asked, and what the assistant sent us, such as a
							search question or a script. That can include text from your apps,
							including Google apps, such as an email it is about to send. What
							the assistant sent is encrypted and cut at 8 KB. We do not keep
							the results in this record. Records older than 90 days are deleted
							as you continue to use Corsair. For requests that use YouTube,
							what the assistant sent is deleted within 30 days.
						</li>
						<li>
							<strong className="font-medium text-foreground">
								Files you upload.
							</strong>{' '}
							We hold a file you upload for up to 24 hours so your apps can use
							it, or longer if you ask us to keep it. If your Corsair workspace
							has a connected repo, the file is saved in that repo instead and
							stays there until you delete it.
						</li>
						<li>
							<strong className="font-medium text-foreground">
								Feedback notes.
							</strong>{' '}
							If Corsair can&apos;t do something, your assistant may send us a
							short note about it. We tell assistants not to include anything
							from your apps, and we automatically remove email addresses and
							keys we recognize. People at Corsair read these notes. We keep
							them until your account is deleted.
						</li>
						<li>
							<strong className="font-medium text-foreground">
								Team board.
							</strong>{' '}
							If you&apos;re on a team, your teammates and their assistants can
							read what you and your assistant post, and which actions it took.
							A post you delete is hidden from everyone, and posts are erased
							when the team is deleted.
						</li>
					</ul>
				</LegalSubsection>

				<LegalSubsection title="Workflows">
					<p>
						If you use Corsair Workflows, Hub stores a record of each run so
						that runs can resume after a failure and so you can see their
						history: the event that started the run, and each step&apos;s output
						and any error. These records can contain third-party integration
						data. They are deleted 30 days after the run finishes, as described
						in Section 10.
					</p>
				</LegalSubsection>

				<LegalSubsection title="AI features">
					<p>
						Corsair offers optional AI features in Workflows: AI steps that
						summarize, classify, or extract information from data a workflow
						passes to them, and AI conditions that decide whether an incoming
						event should start a workflow. When a workflow run fails, Corsair
						may also send the workflow&apos;s code and error message to an AI
						model to suggest a fix. Corsair&apos;s assistant for writing
						workflows sends the chat messages it receives, along with the list
						of the Customer&apos;s connected integrations and our public catalog
						of operations, to an AI model. These requests go through a model
						gateway that Corsair operates and are sent to Microsoft Azure OpenAI
						Service under terms that prohibit it from using the data to train or
						improve its models. Section 5 describes how this applies to Google
						user data.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Hub account sign-in">
					<p>
						When you sign in to Corsair Hub with Google or GitHub, we receive
						basic profile information from that provider (such as name, email
						address, profile picture if available, and a unique account
						identifier). We use this information to create and maintain your Hub
						account, authenticate you, display your identity in the dashboard,
						email you about your account, and send you the product and marketing
						emails described in Section 7, which you can unsubscribe from at any
						time. We do not use it to show you ads, and we do not sell, rent, or
						trade it to third parties. You can revoke Hub&apos;s access through
						your{' '}
						<a
							href="https://myaccount.google.com/permissions"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							Google Account permissions
						</a>{' '}
						or{' '}
						<a
							href="https://github.com/settings/applications"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							GitHub authorized applications
						</a>{' '}
						settings, as applicable.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Cookies and analytics">
					<p>
						Both corsair.dev and Hub store cookies and similar data in your
						browser. Hub uses them to keep you signed in. Each site uses
						PostHog, and corsair.dev also uses Google Analytics, to count visits
						and see which pages people open and what they click. PostHog also
						records some visits as session replays. These services set their own
						cookies and receive your IP address and details about your browser
						and device. We use what they collect only to run and improve our
						sites. We don&apos;t show ads on our sites or let third parties
						serve ads there.
					</p>
				</LegalSubsection>
			</LegalSection>

			<LegalSection title="5. Google User Data">
				<p>
					This section applies to data Corsair receives from Google APIs,
					including YouTube API Services, when an End User connects a Google
					account (Gmail, Google Calendar, Google Drive, Google Docs, Google
					Sheets, Google Slides, Google Forms, YouTube, Google Photos, Google
					Tasks, Google Contacts, Google Meet, Google Chat, Google Analytics,
					Google Search Console, Google Ads, Google Apps Script, Google Play
					Console, Google AdSense, Google Tag Manager, Google Merchant Center,
					or Google Health, which includes Fitbit) to a Customer Application
					through Corsair. For that data, it takes precedence over any other
					part of this policy.
				</p>

				<LegalSubsection title="What we access">
					<p>
						The End User chooses which Google account to connect and sees the
						requested permissions on Google&apos;s consent screen. Depending on
						what the Customer Application does, these can include reading,
						drafting, sending, labeling, and deleting email; viewing and editing
						calendar events and free/busy information; and viewing, creating,
						editing, sharing, and deleting files in Google Drive, Docs, Sheets,
						and Slides. They can also include adding photos and videos to Google
						Photos, and viewing and editing the albums and items Corsair added;
						viewing, creating, editing, and deleting tasks and contacts, and
						viewing the other contacts Google saves automatically; creating and
						managing Google Meet meeting spaces, and viewing their conference
						records, participants, recordings, transcripts, and notes; viewing
						Google Analytics reports and managing Analytics account and property
						settings; and viewing Search Console search data and URL inspection
						results, and managing sites and sitemaps. They can include creating
						and editing Google Forms and viewing their responses; viewing and
						managing Google Chat spaces and their members, sending messages,
						adding or removing reactions, and, when a Customer uses its own
						Google app, reading, editing, and deleting messages; viewing Google
						Ads reports and managing Google Ads accounts and campaigns; viewing,
						creating, editing, and deploying Google Apps Script projects, and
						viewing their runs and usage; managing Google Play app releases,
						store listings, products, subscriptions, and orders, and reading and
						replying to reviews; viewing Google AdSense accounts, sites, ad
						units, and earnings reports; viewing, editing, publishing, and
						deleting Google Tag Manager containers, managing who has access to
						them, and, when a Customer uses its own Google app, changing Tag
						Manager account settings; and viewing and managing Google Merchant
						Center accounts, products, inventory, promotions, and reports. The
						Google Health and YouTube parts at the end of this section describe
						access to that data.
					</p>
				</LegalSubsection>

				<LegalSubsection title="How we use it">
					<p>
						We use Google user data only to provide the features the End User
						authorized: running the Customer Application&apos;s requests to
						Google, keeping the connection active, delivering Google&apos;s
						notifications to the Customer Application, and running the workflows
						the Customer has set up. We do not use Google user data for
						advertising, analytics, or market research, to build user profiles,
						or to develop other products or features.
					</p>
				</LegalSubsection>

				<LegalSubsection title="AI features">
					<p>
						If a Customer uses Corsair&apos;s optional AI features (described in
						Section 4) with Google user data, that data is sent to an AI model
						only to produce the result the workflow asks for. If a workflow run
						fails, the error message sent for an automatic fix can contain parts
						of the data being processed. These requests go through a model
						gateway that Corsair operates and are sent to an AI model provider
						under terms that prohibit it from using the data to train or improve
						its models. The provider may keep the data for a limited time only
						to monitor for abuse. Corsair&apos;s assistant for writing workflows
						does not fetch Google user data itself. It receives the chat
						messages sent to it, the list of a Customer&apos;s connected
						integrations, and our public catalog of operations; if a message
						contains Google user data, that message is handled under the same
						terms as the AI requests above.
					</p>
				</LegalSubsection>

				<LegalSubsection title="No AI or machine learning training">
					<p>
						We do not use Google user data, raw or derived, to develop, train,
						or improve any artificial intelligence or machine learning model,
						and we do not transfer it to any AI provider that would use it for
						that purpose. The use of raw or derived user data received from
						Google Workspace APIs will adhere to the{' '}
						<a
							href="https://developers.google.com/terms/api-services-user-data-policy"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							Google API Services User Data Policy
						</a>{' '}
						and the{' '}
						<a
							href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							Google Workspace User Data and Developer Policy
						</a>
						, including the Limited Use requirements.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Who receives it">
					<p>We transfer Google user data only:</p>
					<ul className="list-disc space-y-2 pl-6">
						<li>
							to the Customer Application the End User connected, because the
							End User authorized that application on Corsair&apos;s connect
							screen and Google&apos;s consent screen;
						</li>
						<li>
							to an AI assistant or service the End User connects to Corsair,
							only for requests the End User makes;
						</li>
						<li>
							to the service providers described in Section 9 that host and run
							the Service, under contracts that let them use the data only to
							provide their services to Corsair;
						</li>
						<li>
							to Microsoft Azure OpenAI Service, only when a Customer uses an AI
							feature;
						</li>
						<li>
							when required by law, or to protect against security incidents and
							abuse; and
						</li>
						<li>
							as part of a merger, acquisition, or sale of assets, only after
							obtaining the End User&apos;s explicit prior consent.
						</li>
					</ul>
					<p>
						We do not sell Google user data. Our Terms of Service require every
						Customer to comply with the Google API Services User Data Policy,
						including the Limited Use requirements, for Google user data its
						Customer Application receives through Corsair.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Human access">
					<p>
						No one at Corsair reads Google user data unless the End User agrees
						to it for specific data (for example, in a support request), it is
						needed for security purposes such as investigating abuse, or it is
						required by law.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Storage, retention, and deletion">
					<p>
						With the Corsair SDK and Hub, Google OAuth tokens are stored in the
						Customer&apos;s own database, encrypted with a key the Customer
						holds; Hub handles them only briefly to complete the connection and
						refresh tokens. With Corsair Cloud, the Corsair-managed database is
						encrypted at rest, OAuth tokens are additionally encrypted with keys
						Corsair manages, and Google user data passes through Corsair&apos;s
						servers while an integration runs. Data is encrypted in transit.
					</p>
					<p>
						Corsair Cloud keeps Google OAuth tokens, and the Google user data
						the SDK stores for a connection (such as cached items and received
						events), until the Customer removes the connection or deletes the
						project or environment, and keeps approval requests, which can
						include the details of an action waiting for approval, until the
						project or environment is deleted. Files read from Google services
						during an integration call are held for at most one hour after their
						last use and never more than 24 hours, as described in Section 4.
						Google notifications delivered through Hub are deleted after 14
						days, and workflow run records 30 days after the run finishes. Chats
						with the workflow assistant are kept until the project or
						environment is deleted. An End User can revoke access at any time on
						their{' '}
						<a
							href="https://myaccount.google.com/permissions"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							Google Account permissions page
						</a>{' '}
						and can ask for their data to be deleted by contacting the Customer
						Application or {CONTACT_EMAIL}.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Limited Use">
					<p>
						Corsair&apos;s use and transfer to any other app of information
						received from Google APIs will adhere to the{' '}
						<a
							href="https://developers.google.com/terms/api-services-user-data-policy"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							Google API Services User Data Policy
						</a>
						, including the Limited Use requirements.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Google Health">
					<p>
						This part covers health and fitness data from Google Health,
						including Fitbit and Pixel Watch data, when an End User signs in
						through Corsair&apos;s Google app. Corsair&apos;s connect screen
						says what health data it collects and why before the End User
						reaches Google&apos;s consent screen.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							What we access.
						</strong>{' '}
						With the End User&apos;s permission, Corsair can read activity and
						fitness data (such as steps, distance, calories, and workouts),
						sleep data (such as sleep times and stages), and health metrics and
						measurements (such as heart rate, heart rate variability, blood
						oxygen, breathing rate, body temperature, blood glucose, weight,
						height, and body fat). When the sign-in asks for them, it can also
						read nutrition data (such as meals and water), the Google Health
						profile (such as age and stride length), and settings and paired
						devices (such as time zone, units, and a tracker&apos;s battery).
						Google&apos;s consent screen lists what the sign-in asks for, and
						the End User can leave out any of it.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							What we add or change.
						</strong>{' '}
						When the sign-in asks for it and the End User allows it on
						Google&apos;s consent screen, Corsair can log entries in Google
						Health, such as a meal, a glass of water, a workout, sleep, or a
						weight. It can change or delete only entries that Corsair logged. It
						does this only when the End User&apos;s AI assistant, the Customer
						Application, or the Customer&apos;s workflows ask for it.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							How we use and share it.
						</strong>{' '}
						Corsair uses this data only to run the requests that the End
						User&apos;s AI assistant, the Customer Application, or the
						Customer&apos;s workflows make, such as &ldquo;how did I sleep this
						week?&rdquo;. It goes only to the recipients listed earlier in this
						section, mainly the AI assistant or Customer Application that made
						the request, whose provider handles it under its own terms. Corsair
						does not sync Google Health data in the background. We do not use it
						for advertising, to build profiles, or to train AI models, and we do
						not sell it.
					</p>
					<p>
						The use of information received from the Google Health API will
						adhere to the{' '}
						<a
							href="https://developers.google.com/health/policies/health-api-developer-user-data-policy"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							Google Health API Developer and User Data Policy
						</a>
						, including the Limited Use requirements.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							What we store.
						</strong>{' '}
						Corsair stores the connection&apos;s OAuth tokens, the Google Health
						user identifier for the account, and a record of which operations
						ran and the details each request named, such as the data type and
						dates. For an entry Corsair logs or changes, those details include
						the values in the request, such as a weight. The SDK does not save
						the health records themselves in the project&apos;s database. A
						workout exported as a file is held as described under &ldquo;Files
						returned by integrations&rdquo; in Section 4, and a workflow&apos;s
						run record can contain the data that the workflow read, as described
						earlier in this section.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							Revoking access.
						</strong>{' '}
						An End User can remove the Google Health connection in Corsair at
						any time, and Corsair then deletes its tokens. They can also revoke
						Corsair&apos;s access on their{' '}
						<a
							href="https://myaccount.google.com/permissions"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							Google Account permissions page
						</a>
						, and can ask us to delete their data by contacting {CONTACT_EMAIL}.
					</p>
				</LegalSubsection>

				<LegalSubsection title="YouTube">
					<p>
						Corsair&apos;s YouTube integration uses YouTube API Services. The{' '}
						<a
							href="http://www.google.com/policies/privacy"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							Google Privacy Policy
						</a>{' '}
						covers how Google itself handles YouTube data. The rest of this
						Section 5 applies to YouTube data too. This part describes YouTube
						in Corsair Cloud, where Corsair runs the YouTube calls. One-click
						YouTube sign-in through Corsair&apos;s Google app is available only
						there. A Customer that runs the Corsair SDK on its own servers
						connects YouTube with its own Google OAuth client, and its own
						settings decide approvals and storage.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							Approval before every change.
						</strong>{' '}
						In Corsair Cloud, nothing changes on YouTube unless the End User has
						approved that specific action in Corsair first. This covers
						uploading or editing videos, thumbnails, and captions; posting,
						replying to, editing, or moderating comments; rating or reporting
						videos; creating or changing playlists, channel sections, channel
						settings, or subscriptions; and deleting anything. Corsair&apos;s
						approval page on hub.corsair.dev shows the End User the action and
						its details. After the End User approves, the action runs once, the
						next time the agent tries it. Reads, such as searching YouTube or
						listing a channel&apos;s videos, run without approval, and only when
						the End User&apos;s agent, the Customer Application, or a workflow
						the Customer set up asks for them. Corsair does not sync YouTube
						data in the background.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							What we access.
						</strong>{' '}
						With the End User&apos;s permission, Corsair can read the connected
						channel&apos;s videos, playlists, channel sections and settings,
						subscriptions, comments, caption tracks, channel activity, video
						ratings, live chat messages, and Super Chat events. It can also read
						public YouTube data, such as search results, video details, and
						comments on other channels&apos; videos.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							What we store.
						</strong>{' '}
						Corsair stores the connection&apos;s OAuth tokens. When a request
						returns YouTube records, the SDK keeps a copy in the project&apos;s
						database, described in Section 2. That copy can include video
						details such as title, description, tags, privacy status, and view,
						like, and comment counts; playlists and the videos in them;
						channels; subscriptions; channel activity; the names and languages
						of caption tracks; and comments, with the comment text and the
						author&apos;s display name and channel ID. Corsair does not keep
						uploaded video files, caption text, or live chat messages. An
						approval request keeps the details of the action it is waiting on,
						such as the text of a reply to be posted. Corsair Cloud deletes a
						stored YouTube record within 30 days of last fetching it, and an
						approval request within 30 days of its creation, even while the
						connection stays.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							How we use and share it.
						</strong>{' '}
						Corsair uses YouTube data only to run the requests that the End
						User&apos;s agent, the Customer Application, or the Customer&apos;s
						workflows make, and to keep the connection working. It goes only to
						the recipients listed earlier in this section, mainly the Customer
						Application or AI assistant that made the request. If a Customer
						uses Corsair&apos;s AI features with YouTube data, the AI terms
						earlier in this section apply. We do not use YouTube data for
						advertising or to train AI models, and we do not sell it. Corsair
						doesn&apos;t show ads in Hub or on corsair.dev, or let third parties
						serve ads there. Section 4 describes the cookies our sites use.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							Revoking access.
						</strong>{' '}
						An End User can remove the YouTube connection in Corsair at any
						time. Corsair then deletes its tokens and stored YouTube data,
						following the storage and retention rules earlier in this section.
						The End User can also revoke Corsair&apos;s access to their Google
						account on the{' '}
						<a
							href="https://security.google.com/settings/security/permissions"
							target="_blank"
							rel="noopener noreferrer"
							className={legalLinkClassName}
						>
							Google security settings page
						</a>
						.
					</p>
					<p>
						<strong className="font-medium text-foreground">Questions.</strong>{' '}
						Send questions or complaints about how Corsair handles YouTube data
						to{' '}
						<a href={`mailto:${CONTACT_EMAIL}`} className={legalLinkClassName}>
							{CONTACT_EMAIL}
						</a>
						.
					</p>
				</LegalSubsection>
			</LegalSection>

			<LegalSection title="6. Garmin User Data">
				<p>
					This section applies to data Corsair receives from the Garmin Connect
					Developer Program when an End User signs in with Garmin to connect a
					Garmin Connect account through Corsair. For that data, it takes
					precedence over any other part of this policy. Data an End User
					fetches with their own Garmin Connect Personal API key is handled
					under the rest of this policy.
				</p>

				<LegalSubsection title="What we receive">
					<p>
						The End User sees Garmin&apos;s consent screen and chooses which
						kinds of data to share. Depending on that choice, Garmin sends
						Corsair the End User&apos;s daily summaries (such as steps,
						calories, heart rate, stress, and Body Battery), sleep, heart rate
						variability, Pulse Ox, respiration, body composition, fitness
						metrics, recorded activities and workouts, and women&apos;s health
						data. Garmin sends this data to Corsair after each device sync,
						starting from when the End User connects. We receive Garmin&apos;s
						user identifier for the account and the permissions the End User
						granted.
					</p>
				</LegalSubsection>

				<LegalSubsection title="How we use it">
					<p>
						We use Garmin data only to show the End User their own data when
						they, or an AI assistant or application they connected, ask for it.
						We do not sell Garmin data, use it for advertising, combine it
						across users, or use it to build profiles. We credit Garmin as the
						source wherever we show it.
					</p>
				</LegalSubsection>

				<LegalSubsection title="AI Transparency Statement">
					<p>
						Many End Users connect Corsair to an AI assistant, such as Claude,
						ChatGPT, or Cursor. When the End User&apos;s assistant asks Corsair
						for their Garmin data (for example, &ldquo;how did I sleep this
						week?&rdquo;), Corsair sends the requested records to that assistant
						so it can answer. The assistant is chosen and connected by the End
						User, and its provider handles the data under its own terms. Corsair
						itself does not run AI models over Garmin data, except through the
						optional AI features described in Section 4 when the End User or
						Customer turns them on.
					</p>
					<p>
						Signing in with Garmin on Corsair&apos;s connect screen, after
						reading this notice, is the End User&apos;s explicit consent to this
						processing. The End User can withdraw that consent at any time by
						disconnecting Garmin in Corsair, or by removing Corsair under
						Connected Apps in their Garmin Connect account settings. After that,
						Garmin stops sending data and we delete the Garmin data we hold for
						the account, as described below.
					</p>
					<p>
						We do not use Garmin data, or prompts, responses, or other
						conversation content that contains or is derived from it, to train,
						test, evaluate, or improve any AI or machine learning model, and we
						do not keep it in any form intended for that purpose.
					</p>
				</LegalSubsection>

				<LegalSubsection title="Who receives it">
					<p>We transfer Garmin data only:</p>
					<ul className="list-disc space-y-2 pl-6">
						<li>
							to the AI assistant or application the End User connects to
							Corsair, only for requests made by or for that End User;
						</li>
						<li>
							to the service providers that host and run the Service: Neon
							(database), Fly.io and Vercel (application hosting), and
							Cloudflare (network delivery and security), under contracts that
							let them use the data only to provide their services to Corsair;
						</li>
						<li>
							to Microsoft Azure OpenAI Service, only when the End User or
							Customer turns on an optional AI feature described in Section 4,
							under terms that prohibit it from using the data to train or
							improve its models;
						</li>
						<li>
							when required by law, or to protect against security incidents and
							abuse.
						</li>
					</ul>
				</LegalSubsection>

				<LegalSubsection title="Access, correction, deletion, and export">
					<p>
						We keep Garmin data for as long as the Garmin connection exists, and
						for at most 400 days for any single record. When the End User
						disconnects Garmin in Corsair, we tell Garmin to stop sharing data
						and delete the Garmin data we hold for that account; when Garmin
						tells us the End User removed Corsair on Garmin&apos;s side, we do
						the same. An End User can ask their AI assistant to read their data
						through Corsair at any time, and can ask us to export or delete it
						by contacting {CONTACT_EMAIL}. Corrections are made in Garmin
						Connect, and Garmin sends us the updated records.
					</p>
				</LegalSubsection>
			</LegalSection>

			<LegalSection title="7. How We Use Information">
				<p>We use information we collect to:</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>Provide, operate, maintain, and secure the Service;</li>
					<li>
						Authenticate Hub users and administer Customer accounts, projects,
						and billing;
					</li>
					<li>
						Execute integrations and related features you configure (including
						through Corsair Cloud);
					</li>
					<li>
						Provide support, troubleshoot issues, and protect against abuse or
						security incidents;
					</li>
					<li>
						Email Hub account holders about their account and about Corsair
						products, as described below; and
					</li>
					<li>Comply with applicable law and enforce our terms.</li>
				</ul>
				<p>
					We do not use third-party integration data or End User data processed
					through the Service for advertising, model training, analytics, or
					developing other products. Google user data is also covered by Section
					5.
				</p>

				<LegalSubsection title="Emails to Hub account holders">
					<p>
						<strong className="font-medium text-foreground">
							Account emails:
						</strong>{' '}
						sign-in links, invitations, a one-time welcome email after you sign
						up, notices when a connection stops working or you reach a plan or
						credit limit, security and billing notices, and changes to our terms
						or this policy. You receive these while you have a Hub account.
					</p>
					<p>
						<strong className="font-medium text-foreground">
							Product and marketing emails:
						</strong>{' '}
						news about Corsair, such as product updates and launches, company
						news, tips for getting more out of Hub, event invitations, surveys,
						and offers on plans or credits. Some depend on how you use Hub, for
						example a tip when setup stalls or a plan offer when you near a
						usage limit. Each one has an unsubscribe link, and you can
						unsubscribe from some or all of them. Unsubscribing stops these
						emails but not account emails. We send them only where the
						direct-marketing rules that apply to you allow it. Where data
						protection law requires a legal basis, we rely on our legitimate
						interest in telling customers about our services, and you can object
						at any time by unsubscribing.
					</p>
					<p>
						To decide whether to send an email and which one, we use your Hub
						account details and how you use Hub itself: for example, how you
						signed up, which integrations you have set up, whether you have
						created an MCP link and whether an agent has used it, and how many
						credits and workflow runs you use. We record whether links in
						product and marketing emails are clicked; we do not track whether
						emails are opened. We never use the contents of apps connected
						through Corsair (such as emails, messages, files, or calendar
						events) or any Google user data to write, choose, or target these
						emails.
					</p>
				</LegalSubsection>
			</LegalSection>

			<LegalSection title="8. How We Protect Information">
				<ul className="list-disc space-y-2 pl-6">
					<li>
						Communication between the Corsair SDK and Hub is encrypted and
						authenticated using project-specific signing secrets.
					</li>
					<li>
						Credentials and keys stored through the Service are encrypted at
						rest; encryption keys for Corsair Cloud are managed by Corsair, and
						for SDK with Hub are managed in your application environment.
					</li>
					<li>
						We maintain access controls limiting employee access to production
						systems and logs.
					</li>
					<li>
						Corsair Cloud environments are isolated so that one Customer cannot
						access another Customer&apos;s stored integration data.
					</li>
				</ul>
			</LegalSection>

			<LegalSection title="9. Data Sharing and Subprocessors">
				<p>
					We do not sell third-party integration data or Hub account
					information. We may share information with:
				</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						Cloud hosting providers that run Hub, Corsair Cloud, and our AI
						model gateway, and store Service data;
					</li>
					<li>
						Email delivery providers that send account, product, and marketing
						emails on our behalf;
					</li>
					<li>
						PostHog and Google Analytics, which measure how people use
						corsair.dev and Hub, as described in Section 4;
					</li>
					<li>
						AI model providers (currently Microsoft Azure OpenAI Service), only
						for the optional AI features described in Section 4, under terms
						that prohibit them from training on the data;
					</li>
					<li>
						Government or regulatory authorities where required by law; and
					</li>
					<li>
						A successor entity in connection with a merger, acquisition, or sale
						of assets, subject to this policy continuing to apply or you being
						notified of material changes, and after obtaining End Users&apos;
						explicit prior consent where required.
					</li>
				</ul>
				<p>
					Each service provider is bound by contractual confidentiality and
					security obligations and may use the data only to provide its services
					to Corsair.
				</p>
				<p>
					Integration API calls are made to third-party providers (such as
					Google, Slack, or other services you connect) according to your
					configuration; those providers handle data under their own policies.
				</p>
			</LegalSection>

			<LegalSection title="10. Data Retention">
				<p>
					<strong className="font-medium text-foreground">
						Corsair Cloud — credentials and SDK database:
					</strong>{' '}
					A connection&apos;s OAuth tokens, API keys, and the data the SDK
					stores for it (in a Corsair-managed database or a database you
					provide) are retained until you remove the connection or delete the
					relevant Hub project or Cloud environment. Integration-level OAuth
					application credentials (client ID and client secret), approval
					requests, and other SDK-persisted data are retained until you delete
					the relevant Hub project or Cloud environment (or we delete them
					following account termination, subject to any legal retention
					requirements).
				</p>
				<p>
					<strong className="font-medium text-foreground">
						Corsair Cloud — call metadata:
					</strong>{' '}
					Hosted-runtime call metadata described in Section 2 is retained with
					the project for as long as the project remains active, unless a
					shorter period applies under your agreement.
				</p>
				<p>
					<strong className="font-medium text-foreground">
						AI assistants:
					</strong>{' '}
					Activity records, uploaded files, feedback notes, and team board posts
					are kept for the periods described under &ldquo;Using Corsair from
					ChatGPT, Claude, and other assistants&rdquo; in Section 4.
				</p>
				<p>
					<strong className="font-medium text-foreground">
						Operational logs (SDK with Hub, without Corsair Cloud):
					</strong>{' '}
					Control-plane and diagnostic logs described in Section 4 are retained
					for {LOG_RETENTION_PERIOD} for security and diagnostic purposes, after
					which they are deleted or anonymized.
				</p>
				<p>
					<strong className="font-medium text-foreground">Webhooks:</strong>{' '}
					Webhook notifications and their delivery history are kept for 14 days
					so that failed deliveries can be retried and replayed, and are then
					deleted.
				</p>
				<p>
					<strong className="font-medium text-foreground">Workflows:</strong>{' '}
					Workflow run records, including the triggering event and each
					step&apos;s output and errors, are deleted 30 days after the run
					finishes. Chats with the workflow assistant are kept until you delete
					the relevant Hub project or environment.
				</p>
				<p>
					Hub account profile information from Google or GitHub sign-in is
					retained while your account remains active, or as needed to provide
					the Service.
				</p>
				<p>
					When you delete your Hub account, we end Corsair&apos;s access to your
					connected apps where the app supports it, and delete your account, the
					workspaces only you are in, and the data Corsair keeps for them. We
					keep a record of the deletion without your name or email address: an
					internal ID, when the account was made and deleted, whether it was on
					a paid plan, any app we could not sign out of, and the reason if you
					chose one.
				</p>
				<p>
					If you unsubscribe from product and marketing emails, we keep your
					email address on a suppression list so that we do not send them to you
					again.
				</p>
			</LegalSection>

			<LegalSection title="11. Your Rights">
				<p>
					If you are an End User of a Customer Application, direct requests
					regarding personal data (access, deletion, correction) to the Customer
					Application you interacted with. You may also revoke a third
					party&apos;s access to your account through that provider&apos;s
					settings (for Google, your{' '}
					<a
						href="https://myaccount.google.com/permissions"
						target="_blank"
						rel="noopener noreferrer"
						className={legalLinkClassName}
					>
						Google Account permissions page
					</a>
					).
				</p>
				<p>If you are a Corsair Customer or Hub account holder, you can:</p>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						Revoke Google or GitHub Hub sign-in access using the links in
						Section 4;
					</li>
					<li>
						Unsubscribe from product and marketing emails using the link in any
						of them, or by contacting{' '}
						<a href={`mailto:${CONTACT_EMAIL}`} className={legalLinkClassName}>
							{CONTACT_EMAIL}
						</a>
						;
					</li>
					<li>
						Delete your Hub account and its data yourself: choose &ldquo;Delete
						account&rdquo; in Hub&apos;s account menu and confirm from the link
						we email you. You can also ask us to do it by contacting{' '}
						<a href={`mailto:${CONTACT_EMAIL}`} className={legalLinkClassName}>
							{CONTACT_EMAIL}
						</a>
						;
					</li>
					<li>
						Request a copy of Hub account data we hold as controller by
						contacting{' '}
						<a href={`mailto:${CONTACT_EMAIL}`} className={legalLinkClassName}>
							{CONTACT_EMAIL}
						</a>
						.
					</li>
				</ul>
				<p>
					Where Corsair processes personal data on your behalf through Corsair
					Cloud or related features, you are the controller (or equivalent) for
					that data and Corsair acts as processor — End User requests should be
					handled by you, with our assistance as required by applicable law and
					our agreement with you.
				</p>
			</LegalSection>

			<LegalSection title="12. Children's Privacy">
				<p>
					The Service is not directed to children under 13 (or the relevant age
					of digital consent in your jurisdiction), and we do not knowingly
					collect data from children.
				</p>
			</LegalSection>

			<LegalSection title="13. Changes to This Policy">
				<p>
					We may update this Privacy Policy from time to time. If we make
					material changes to how we handle personal information or third-party
					integration data, we will update this page and, where required, seek
					renewed consent before making use of data in a new way.
				</p>
			</LegalSection>

			<LegalSection title="14. Contact Us">
				<p>Corsair</p>
				<p>
					<a href={`mailto:${CONTACT_EMAIL}`} className={legalLinkClassName}>
						{CONTACT_EMAIL}
					</a>
				</p>
			</LegalSection>
		</LegalDocument>
	);
}
