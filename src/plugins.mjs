// The site has a page for each repository. The words about a plugin come from its README; here is only what the README doesn't say.

export const SITE = "https://matthias.github.io/";
export const ROAM = "https://pi.dev/roam";

/**
 * Which repositories the site shows. One that is off has no page, no entry in the menu and no card, and the others
 * don't mention it. Its page stays below, ready to be switched on.
 */
export const ON = { apps: false, connections: true, themes: true, directory: true, things: true, move: true };

/**
 * Which repositories people can get: public, and with a way to install that was tried. The page of one that isn't out says so, and has
 * no ways to install and no links to its code or packages; neither have the other pages.
 */
export const RELEASED = { apps: true, connections: true, themes: true, directory: true, things: true, move: true };

const picture = (name, width, height, phone, alt) => ({ name, width, height, phone, alt });
const ORGANIZATION = picture("organization", 1960, 1328, [860, 1240], "Organization in Pi, for Larkfield Studio, with its info, its brand, its pricing and its own data.");
const SOURCES = picture("sources", 1960, 1328, [860, 1240], "The website larkfield.example as a source in Knowledge: it is read every week, was last read just now, and its six pages are listed below.");

const DIRECTORY = picture("directory-start", 1960, 1327, [860, 1240], "The Plugin Directory in Pi: a search field, buttons for thirteen categories, four trending plugins, and the topic A tidier sidebar with four more.");
const THEMES = picture("theme-settings", 1960, 1328, [860, 1240], "The settings under Themes: Pi’s own colours and seven more, light or dark mode, and rounded or Pi’s own shapes. Pi is chosen.");

/** From a real run in the apps with sample records: the request, the agent’s answer and the offer it wrote. */
const CHAT = picture("chat", 1328, 1820, [900, 1032], "A chat about the offer New website. The person asks: The client can spend 9,000 euros before tax at most. How can we get there? The agent answers that version 2 comes to €8,860 instead of €13,600, that the order form stays in full, and what it left out or made smaller, with the saving and the reason for each.");
const OFFER = picture("offer", 2176, 2536, undefined, "The new version of the offer with seven positions, from the workshop to the training, and a net total of €8,860.");
const BILL = picture("bill", 1328, 1868, [900, 1216], "The agent wrote two drafts for December. Before they go out, your own details, the address of Hotel Alpenblick and the price of the travel are missing. And it asks whether to bill Harbour Bakery by the hour at all, because an offer has a fixed price for this work.");
const INVOICE = picture("invoice", 1852, 1714, undefined, "The draft for Harbour Bakery, written from the hours in December: consulting, design and development, €3,549 in all.");

/**
 * The pages. `slug` is the repository's name and the page's address; `folder` its checkout, beside this repository or in
 * `sources`. `figures`: kind, and size in pixels of the square it stands in.
 * `show`: pictures side by side that tell one story. `ask`: a request that was tried in the app.
 */
/** The start of the site, with a card for each page below. */
export const OVERVIEW = {
	id: "overview",
	name: "All plugins",
	slug: "",
	headline: "Plugins for Pi Roam",
	short: "Connect your services, make files with agents, bring over your work from Claude or Codex, change how Pi looks and find more plugins.",
	preview: "The plugins for Pi Roam on this site, each with a picture.",
	lead: "Connect your services, make files with agents, bring over your work from Claude or Codex, change how Pi looks and find more plugins. Each one installs on its own and is open source.",
	figures: [["round", 200], ["bean", 170]],
	topics: [],
};

export const PAGES = [
	{
		id: "apps",
		name: "Apps & Plugins",
		short: "Contacts, offers, time, invoices, projects and knowledge.",
		slug: "pi-roam-wizards-apps",
		owner: "matthias",
		folder: "engenty-roam",
		headline: "Run your gig on Pi Roam",
		preview: "An invoice in Pi Roam: a draft with three positions by the hour. In the sidebar are the organization’s plugins, from Contacts to Knowledge.",
		lead: `Pi Roam is the platform where agents and humans can work together on their things. Here you will find some of those things, like contacts (CRM), billing, a company brain and projects, to run your business on Pi.`,
		figures: [["oval", 170], ["drop", 260], ["bean", 190]],
		start: {
			package: "@getwizards/pi-roam-wizards-apps-setup",
			download: { url: "https://github.com/matthias/pi-roam-wizards-apps/releases/latest/download/wizards-apps.tar.gz", folder: "~/wizards-apps" },
			name: "Install the plugins",
			last: {
				name: "Set up your organization",
				text: "Choose <strong>Set up your organization</strong> in the sidebar. Enter a name and choose your plugins. Then Setup reads your website and fills them in with what you choose.",
			},
			more: "The download has all plugins. Turn off what you don’t need. To update them, download the folder again. Installing a single one needs a Pi Roam with npm.",
		},
		topics: [
			{
				id: "whole",
				name: "Whole organization",
				text: "Start here. It sets up the others for you.",
				plugins: [
					{
						id: "setup",
						folder: "plugins/setup",
						name: "Setup",
						package: "@getwizards/pi-roam-wizards-apps-setup",
						text: `Sets up your organization in Pi: it installs the plugins you choose, reads your website and documents, and fills them in with what you keep.`,
					},
				],
			},
			{
				id: "brain",
				name: "Company brain",
				text: "What your organization knows, for people and agents to look up. It reads its sources again on its own, so it stays up to date.",
				slides: [
					{
						name: "Organization",
						text: "Who you are: name, address, opening hours and prices. Agents read this first, and offers and invoices take it from here.",
						picture: ORGANIZATION,
					},
					{
						name: "Brand",
						text: "Logos, colours, fonts and how you speak. Agents follow it in every text for the outside.",
						picture: picture("brand", 1960, 1328, [860, 1240], "The brand of Larkfield Studio: its logo, and its colours with their names, values and what each is used for."),
					},
					{
						name: "Knowledge",
						text: "Pages in folders, documents, tables and frequent questions. Agents look things up here before they answer.",
						picture: picture("knowledge", 1960, 1328, [860, 1240], "Knowledge with the folders Handbook and Contracts, a price list, and two websites it reads. Below, the pages that changed last."),
					},
					{
						name: "Live sources",
						text: "Add a website or a folder from your computer, and choose how often it is read: every hour, day or week. New pages come in, changed ones are updated, and deleted ones go.",
						picture: SOURCES,
					},
				],
				plugins: [
					{
						id: "organization",
						folder: "plugins/organization",
						name: "Organization",
						package: "@getwizards/pi-roam-organization",
						text: "Who you are: address, tax details, bank account, prices, brand and tables of your own. The other plugins and their agents take it from here.",
						picture: ORGANIZATION,
					},
					{
						id: "contacts",
						folder: "plugins/contacts",
						name: "Contacts",
						package: "@getwizards/pi-roam-contacts",
						text: "Clients, suppliers and your team. Each contact shows its offers, invoices and projects, and a history of emails, calls and meetings.",
						picture: picture("contact", 1768, 1520, [860, 1630], "The contact Harbour Bakery with two offers and a project, its owner Ida Moser, and a history with a call, an email, an agent’s work and a meeting."),
					},
					{
						id: "knowledge",
						folder: "plugins/knowledge",
						name: "Knowledge",
						package: "@getwizards/pi-roam-knowledge",
						text: "Pages, documents, tables and frequent questions. It reads your websites and folders again on a schedule, so what agents look up is up to date.",
						picture: SOURCES,
					},
				],
			},
			{
				id: "commercial",
				name: "Commercial",
				text: "From the first offer, through the hours you work, to the paid invoice.",
				slides: [
					{
						name: "Offer",
						text: "Positions with amounts, prices and tax. You send it as a PDF.",
						picture: picture("offer-page", 1960, 1328, [860, 1240], "The offer New website in Offers, with positions such as workshop, design and building the website, each with days, a price per day and a total."),
					},
					{
						name: "From hours",
						text: "An agent writes a draft for each client from the hours of the month, and lists what to check.",
						picture: picture("hours", 1960, 1328, [860, 1240], "A chat. The person asks for the invoices for December, one for each client. The agent lists two drafts with positions, net, VAT and gross, and what to fix before they go out."),
					},
					{
						name: "Invoice",
						text: "A draft until you issue it. Then it gets its number.",
						picture: picture("invoice-page", 1960, 1328, [860, 1240], "A draft for Harbour Bakery in Invoices, with consulting, design and development by the hour, and a gross total of €3,549."),
					},
					{
						name: "Settings",
						text: "Currency, tax rates and hourly rates, once for offers, time and invoices.",
						picture: picture("pricing", 1960, 1328, [860, 1240], "The page Pricing in Organization: the currency, two tax rates, and hourly rates for development, design and consulting."),
					},
				],
				plugins: [
					{
						id: "offers",
						folder: "plugins/offers",
						name: "Offers",
						package: "@getwizards/pi-roam-offers",
						text: "Offers in phases and positions, with versions and a PDF. Tell an agent what the client can spend, and it works out a version that fits.",
						picture: CHAT,
						second: OFFER,
					},
					{
						id: "time",
						folder: "plugins/time",
						name: "Time tracking",
						package: "@getwizards/pi-roam-time",
						text: "Hours by person, project and task, in a week or a calendar, with reports. Invoices can be written from them.",
						picture: picture("time", 1688, 816, [860, 1096], "A week in Time tracking with hours on the tasks of the project Harbour Bakery website."),
					},
					{
						id: "invoices",
						folder: "plugins/invoices",
						name: "Invoices",
						package: "@getwizards/pi-roam-invoices",
						text: "Written from an offer or from the hours of a month, as a PDF and with numbers without gaps. When an agent wants to issue one, it needs your approval.",
						ask: "Write the invoices for December, one for each client. Tell me what I should look at before they go out.",
						picture: BILL,
						second: INVOICE,
					},
				],
			},
			{
				id: "projects",
				name: "Projects",
				text: "The work itself, shared between people and agents.",
				slides: [
					{
						name: "From a note",
						text: "Give an agent your notes from the kick-off. It plans the phases, makes the tasks, and says which dates and people it assumed.",
						picture: picture("note", 1960, 1328, [860, 1240], "A chat about the note Kick-off, 21 December. The person asks for the phases and tasks. The agent answers with five phases and their dates, ten tasks with who does them, and what it assumed."),
					},
					{
						name: "Time plan",
						text: "The phases of a project by day, week or month. Its tasks belong to a phase, with who does them.",
						picture: picture("plan", 1960, 1328, [860, 1240], "The time plan of the project Harbour Bakery website, with five phases from the end of December to March. The tasks stand below it."),
					},
					{
						name: "Tasks",
						text: "The tasks of all projects, for people and agents. You see what is planned, who works on what, and where an agent waits for you.",
						picture: picture("todo", 1960, 1328, [860, 1240], "A list of ten tasks: six are planned, below them those being worked on. Each says who does it: Mia Lark, Tom Reed or Ida Moser."),
					},
				],
				plugins: [
					{
						id: "projects",
						folder: "plugins/projects",
						name: "Projects",
						package: "@getwizards/pi-roam-projects",
						text: "Phases on a time plan, the team and notes. An agent can turn your notes from a kick-off into phases and tasks.",
						ask: "Plan the phases of the project and make tasks of this note, with who does them. Research goes to the agent.",
						picture: picture("project", 1388, 1990, [860, 2054], "The project Harbour Bakery website with five phases on a time plan. The first phase has four tasks: one is done, one is being worked on, and one waits for an answer to the agent."),
					},
					{
						id: "tasks",
						folder: "plugins/tasks",
						name: "Tasks",
						package: "@getwizards/pi-roam-tasks",
						text: "One list of tasks for people and agents. Give one to an agent, and it starts working in a chat.",
						picture: picture("tasks", 1852, 1954, [860, 2052], "Ten tasks in four groups: planned, working, waiting for you and done. They belong to Mia Lark, Tom Reed and Ida Moser, and the one that waits belongs to the agent."),
					},
				],
			},
			{
				id: "look",
				name: "Look",
				text: "How Pi looks for each person.",
				slides: [
					{
						name: "Settings",
						text: "Seven themes besides Pi’s own colours, in light or dark. The shapes can be rounded or Pi’s own.",
						picture: THEMES,
					},
					{
						name: "Pi",
						text: "Pi’s own colours, on the page of a project.",
						picture: picture("theme-pi", 1960, 1328, [860, 1240], "The project Harbour Bakery website in the theme Pi, with the sidebar, the time plan and the first tasks."),
					},
					{
						name: "Cobalt",
						text: "The same page in dark blue with orange.",
						picture: picture("theme-cobalt", 1960, 1328, [860, 1240], "The project Harbour Bakery website in the theme Cobalt, with the sidebar, the time plan and the first tasks."),
					},
					{
						name: "Ocean",
						text: "Ocean is a light theme, and has a dark one too.",
						picture: picture("theme-ocean", 1960, 1328, [860, 1240], "The project Harbour Bakery website in the theme Ocean, with the sidebar, the time plan and the first tasks."),
					},
				],
				plugins: [{ id: "themes", folder: "plugins/themes", name: "Themes", package: "@getwizards/pi-roam-themes", text: "Colours for Pi and our plugins in it. Everyone picks their own in the settings, under Themes.", picture: THEMES }],
			},
		],
	},
	{
		id: "connections",
		name: "Connections",
		short: "Gmail, Outlook, GitHub, Slack and other services for your agents.",
		slug: "pi-roam-connections",
		owner: "matthias",
		folder: "wizards-google",
		headline: "Connect anything",
		preview: "Connections in Pi Roam: Gmail, Google Drive and Linear only for you, another Gmail account and Notion shared with the team.",
		lead: "With Connections, Pi’s agents can work with Gmail, Outlook, Google Drive, GitHub, Slack, Notion and many other services. Through Executor they also write workflows and build apps for you. Each account is yours alone until you share it with the team, and you decide what agents may do there.",
		note: "This is an early version. Feedback is welcome.",
		figures: [["round", 220], ["sprout", 180]],
		start: {
			package: "@getwizards/pi-roam-connections",
			git: "git:github.com/matthias/pi-roam-connections@plugin",
			name: "Install Connections",
			last: {
				name: "Connect a service",
				text: "Press <strong>Connect Accounts &amp; Services</strong> under a new chat. Once something is connected, press Cmd+K and choose <strong>Connections</strong>. Then press <strong>Connect</strong> beside a service, and say whether the account is only for you or for the team. Google, Microsoft and a few others need something you set up there once, and Pi shows you how. Private @gmail.com addresses work too.",
			},
			npm: "On npm, a new version can come later than here.",
		},
		topics: [
			{
				id: "services",
				name: "Services",
				text: "What your agents can work with. You decide what they may do in each.",
				// Logos as in the README, `.github/readme/logos`.
				services: [
					{ name: "Google", text: "Agents search and read, write drafts, and change events, documents, spreadsheets, presentations and tasks.", logos: { gmail: "Gmail", "google-drive": "Drive", "google-calendar": "Calendar", "google-docs": "Docs", "google-sheets": "Sheets", "google-slides": "Slides", "google-tasks": "Tasks", "google-contacts": "Contacts", "google-chat": "Chat" } },
					{ name: "Microsoft", text: "Mail, calendar and files, for company and private accounts. Entra ID looks up people and teams in your company.", logos: { "microsoft-outlook": "Outlook", "microsoft-onedrive": "OneDrive", microsoft: "Entra ID" } },
					{ name: "Code and design", text: "Code, issues and pull requests, designs and comments, domains and DNS records.", logos: { github: "GitHub", gitlab: "GitLab", figma: "Figma", cloudflare: "Cloudflare" } },
					{ name: "Team and customers", text: "Pages, messages, tasks, contacts and deals.", logos: { notion: "Notion", slack: "Slack", asana: "Asana", hubspot: "HubSpot", gsales: "gSales" } },
					{ name: "Posting", text: "Agents publish a post after you have seen it and said yes. On X they can read, too.", logos: { x: "X", linkedin: "LinkedIn" } },
					{ name: "Many apps at once", text: "Executor and Composio hold your apps and their accounts. Connect one of them, and agents can use those apps. At Executor they can also write workflows and build apps for you.", logos: { executor: "Executor", composio: "Composio" } },
				],
				after: "Eighteen more open their own page to sign in, among them Linear, Jira, Canva, Airtable, Trello and Stripe. Any other service with a public MCP server can be added by search or by its address.",
				plugins: [],
			},
			{
				id: "executor",
				name: "Executor",
				text: "All your apps through one account, and workflows and apps your agent makes there.",
				intro: `<a href="https://executor.sh">Executor</a> holds your apps and their accounts in one place and passes your agents’ calls on to them. Connect it once, and agents in Pi can use every app you have there, by the same rules as everything else. Your agent can also write workflows there and build apps with a page of their own, and you use both inside Pi. Executor is made by <a href="https://x.com/RhysSullivan">Rhys Sullivan</a> and open source.`,
				slides: [
					{
						name: "Workflows",
						text: "Your agent writes the steps, and Executor runs them without a chat, once or on a schedule. You see what each run brought.",
						picture: picture("executor-workflows", 1462, 975, undefined, "The app Client digest with a workflow to start, a schedule from Monday to Friday at 8, and its latest runs: one done, one failed."),
					},
					{
						name: "Your own apps",
						text: "Say what you need, and your agent builds an app at Executor that opens inside Pi. This inbox is only an example, after the one on executor.sh.",
						picture: picture("executor-inbox", 1960, 1307, [1200, 1067], "An example app, an inbox, as a page in Pi: four mails with sender, subject and time, and the keys for moving, opening, archiving, notes, writing, searching and taking back."),
					},
					{
						name: "The code",
						text: "Before an agent saves an app or a workflow, you see all of its files.",
						picture: picture("executor-code", 1146, 764, undefined, "The file workflows/digest.ts in color, beside a tree with the other files of the workflow."),
					},
					{
						name: "Your apps",
						text: "Every app behind your account, each with rules of its own: allow, ask first or never.",
						picture: picture("connections-executor", 1960, 1309, [1000, 876], "An Executor account in Connections, with the apps GitHub, Gmail, Google Calendar, Linear and Notion. For Gmail, looking things up and everything else ask first."),
					},
					{
						name: "Add app",
						text: "Search Executor’s catalog and add an app without leaving Pi. Its sign-in opens in a tab, and Pi notices when you are done.",
						picture: picture("executor-add", 1960, 1307, undefined, "The dialog Add an app from Executor, with linear typed: Linear and Linear Insights, each with a button to add it."),
					},
				],
				facts: [
					{
						name: "Apps and workflows of your own",
						list: [
							["Workflows", "With New workflow you say what should happen, and your agent writes the steps. Start it yourself or on a schedule, read its results, and stop or delete it."],
							["Your own apps", "With New app you say what you need, such as a board or a dashboard over your accounts, and your agent builds it. It opens on a card in the chat, and large in a project, in the colors of your Pi."],
							["An example to start from", `Ask for an inbox with keyboard shortcuts, and your agent starts from a ready example for Gmail, after the one on <a href="https://executor.sh">executor.sh</a>. It becomes an app in your Executor, and you can have it changed.`],
							["You see the code first", "Before an agent saves an app or a workflow, you see all of its files, in color and beside a tree of their folders."],
							["Pages stay in their app", "A page reaches only the tools of its own app and nothing on the web. Pi asks once before it changes something."],
						],
					},
					{
						name: "Your apps in Pi",
						list: [
							["Rules per app", "Let agents look things up in one app and ask first in another. What changes something always asks."],
							["Apps in the chat", "Ask which apps you have, and your agent shows them on a card. When one is missing or signed out, a card waits for you, and the agent goes on by itself."],
							["Apps in a project", "Put an app in a project and start chats about it there, or write @ and its name in a message. Others use accounts of their own or shared ones."],
							["Sign in from Pi", "Connect an app’s account at Executor, or renew it, from its place in Pi."],
						],
					},
				],
				steps: {
					name: "Connect Executor",
					list: [
						`Create your team at <a href="https://app.executor.sh">app.executor.sh</a> and add an app there.`,
						"In Pi, open <strong>Connections</strong> and press <strong>Connect</strong> beside Executor.",
						"On Executor’s page, set <strong>Tools</strong> to <strong>All tools</strong>, <strong>Access</strong> to <strong>All apps</strong>, and leave <strong>Approvals</strong> on <strong>In your client</strong>.",
					],
				},
				plugins: [],
			},
			{
				id: "accounts",
				name: "Your accounts, your rules",
				text: "Nothing is shared or sent unless you say so.",
				slides: [
					{
						name: "Accounts",
						text: "Your own accounts are at the top, the ones you share with the team below. You can have several of the same service, such as one for work and one for home.",
						picture: picture("connections", 1960, 1120, [860, 1240], "Connections in Pi. Only for you: Gmail with two accounts, Google Drive and Linear. Shared with the team: the Gmail account office@larkfield.example and Notion."),
					},
					{
						name: "Sharing",
						text: "A new account is for you alone. Agents then use it only in your own chats, and not even Admins see it. For a mailbox like office@, share it with the team.",
						picture: picture("connections-who", 1960, 1328, [860, 1240], "Connecting a Gmail account. The question is who may use it: only me, which is chosen, or share with the team."),
					},
					{
						name: "Rules",
						text: "For each account you choose what agents may do: allow, ask first or never. Further down you see what they did.",
						picture: picture("connections-rules", 1960, 1328, [860, 1240], "Gmail in Connections, with two accounts. In the first, agents may read mail and write drafts, and never send. In the second they ask before reading, and never write drafts or send."),
					},
					{
						name: "Mail",
						text: "Sending is off until you switch it on. Then you see the whole mail before it goes out, and your yes counts for this one mail.",
						picture: picture("connections-mail", 1960, 1328, [860, 1240], "A chat in which an agent wants to send a mail to a client. The mail is shown in full, with the buttons Don’t send and Send."),
					},
					{
						name: "New files",
						text: "Agents can create Google Docs, Sheets and presentations once you allow it. You see each file before it is made.",
						picture: picture("connections-new-file", 816, 391, undefined, "A card in the chat: an agent wants to create the Google Sheet Budget 2027. Its rows are shown, with the buttons Don’t allow and Allow once."),
					},
					{
						name: "In the chat",
						text: "When an agent needs a service that isn’t connected, it shows a card and waits. Once you have signed in, it goes on by itself.",
						picture: picture("connections-chat", 1535, 410, undefined, "A card in the chat: Your agent would like to use Gmail, with the buttons Not now and Connect Gmail."),
					},
				],
				plugins: [],
			},
			{
				id: "care",
				name: "Shared accounts",
				text: "You see whose sign-in an account uses, and what needs you.",
				slides: [
					{ name: "Needs you", text: "Expired sign-ins and shared accounts that wait for someone are at the top, with the button that helps. The others show when agents last used them.", picture: picture("connections-needs-you", 1960, 1307, [1200, 1027], "Connections in Pi. At the top, under Needs you: Google Calendar with an expired sign-in, and two shared accounts to take over. Below are the accounts only for Mia and those shared with the team.") },
					{ name: "Take over", text: "When the person who signed in is removed from your Pi, the account pauses. Someone else takes it over, and its rules stay.", picture: picture("connections-paused", 1434, 956, undefined, "A shared Google Drive account, paused because the person who signed in left this Pi, with the buttons Take over and Disconnect and its rules below.") },
					{ name: "Disconnect", text: "Before you disconnect a shared account, you see which chats used it in the last 7 days.", picture: picture("connections-disconnect", 1500, 1000, undefined, "The question whether to disconnect office@northlight.example, with two chats that used it and two more that Mia can’t open.") },
				],
				facts: [
					{
						name: "Good to know",
						list: [
							["Who signed in", "Every shared account says whose sign-in agents work with."],
							["A pause when someone leaves", "The sign-in of a person you remove is deleted. Agents can’t use the account until an Editor or Admin takes it over, with the same account or another one."],
							["A hint when access ends", "If someone only loses access to the place, the account goes on, and Editors are told."],
							["Clear from the start", "Before you sign in, the page says what agents may do with the new account at first."],
						],
					},
				],
				plugins: [],
			},
			{
				id: "connections",
				name: "The plugin",
				text: "Its page has every step, the rules and how other plugins use it.",
				plugins: [
					{
						id: "connections",
						folder: "plugins/connections",
						readme: "README.md",
						name: "Connections",
						package: "@getwizards/pi-roam-connections",
					},
				],
			},
		],
	},
	{
		id: "themes",
		name: "Themes",
		short: "Colors, styles, fonts, backgrounds and an avatar for Pi, and order in the sidebar.",
		slug: "pi-roam-wizards-themes",
		owner: "matthias",
		folder: "pi-roam-wizards-themes",
		headline: "Make Pi look the way you like",
		preview: "The settings under Themes in Pi Roam: three styles, light or dark, ten sets of colors, background and font.",
		lead: "Themes gives Pi Roam new colors, styles, fonts and moving backgrounds, and lets you put your sidebar in order. Everyone in a Pi picks their own.",
		note: "This is an early version. Feedback is welcome.",
		figures: [["bean", 190], ["drop", 230]],
		start: {
			git: "git:github.com/matthias/pi-roam-wizards-themes",
			name: "Install Themes",
			last: {
				name: "Pick your theme",
				text: "Right-click an empty part of the sidebar and choose <strong>Theme settings</strong>, or open your settings and choose <strong>Themes</strong>. What you pick is only for you.",
			},
		},
		topics: [
			{
				id: "look",
				name: "Colors and styles",
				text: "Ten sets of colors, each light and dark, in three styles.",
				slides: [
					{ name: "Settings", text: "Style, colors, background and font are on one page. Your own colors are made from a single one you pick.", picture: picture("themes-settings", 1960, 1304, [1260, 1088], "The settings under Themes: the styles Pi, Rounded and Pixel, light or dark, ten sets of colors, background and font.") },
					{ name: "Rounded", text: "The page is set into the frame, with round corners. The colors here are Cobalt.", picture: picture("themes-rounded", 2000, 1250, [862, 1250], "A chat in the style Rounded and the dark blue colors Cobalt.") },
					{ name: "Pixel", text: "Square corners and a fixed-width font.", picture: picture("themes-pixel", 2000, 1250, [1120, 1624], "The same chat in the style Pixel.") },
					{ name: "Petrol", text: "One of the darker sets. Cobalt, Violet, Berry and Brick are the others.", picture: picture("themes-petrol", 2000, 1250, [1120, 1624], "The same chat in the dark blue green colors Petrol.") },
					{ name: "High contrast", text: "Black on white with clear outlines, or white on black.", picture: picture("themes-contrast", 2000, 1250, [1120, 1624], "A chat in High contrast, black on white with clear outlines.") },
				],
				plugins: [],
			},
			{
				id: "sidebar",
				name: "Sidebar",
				text: "Your projects and chats, in your order.",
				slides: [
					{ name: "Groups", text: "Make groups of your own, pin projects, files and boards, and sort by name or by what was last updated.", picture: picture("themes-sidebar", 1500, 1000, [1000, 1000], "The sidebar with a pinned project, a group named Customers and the menu of the projects.") },
					{ name: "Menu", text: "A right click on an empty part of the sidebar has its settings and the theme.", picture: picture("themes-menu", 1500, 1100, undefined, "The menu on the sidebar, with the choices of the theme opened beside it and the styles beside those.") },
				],
				plugins: [],
			},
			{
				id: "avatar",
				name: "Avatar",
				text: "A small figure of your own in the sidebar.",
				slides: [
					{ name: "Figures", text: "Put it together from skin, hair, beard, glasses, clothes, shoes and hats.", picture: picture("themes-avatars", 1960, 1057, undefined, "Fourteen figures in two rows, each with different hair, clothes, shoes and extras such as a hat, glasses or headphones.") },
					{ name: "Editor", text: "You make it on your profile page in the settings. Turn it to see it from all sides.", picture: picture("themes-avatar-editor", 1528, 824, undefined, "The avatar editor: the figure on the left, and the choices for its look on the right.") },
				],
				facts: [
					{
						name: "What it does",
						list: [
							["Stands beside your name", "You find it at the top of the sidebar. Its head follows your mouse."],
							["Opens your menu", "Click it for colors, language and your settings."],
							["Looks as you like", "There are 15 hairstyles, and extras such as a scarf, a tie, headphones, a backpack or earrings. With Surprise me you get one at random."],
							["Can be turned off", "Then the sidebar looks as before."],
						],
					},
				],
				plugins: [],
			},
			{
				id: "backgrounds",
				name: "Backgrounds",
				text: "Scenes that move behind your work. You choose how much shows through.",
				slides: [
					{ name: "Curvy road", text: "An old racing game at sunset. Leaves gather on the message field.", picture: picture("themes-curvy-road", 2000, 1250, [860, 1240], "A chat in front of a racing game in large pixels: a car drives into the sunset.") },
					{ name: "Space arcade", text: "A fleet comes down, and a ship fires at it.", picture: picture("themes-space-arcade", 2000, 1250, [860, 1240], "A chat in front of an arcade game in large pixels, with a fleet of little monsters and a planet with a ring.") },
					{ name: "Characters", text: "Letters and signs run down the screen. The green comes from Make your own.", picture: picture("themes-characters", 2000, 1250, [860, 1240], "A chat in front of columns of green letters and signs on black.") },
					{ name: "Under water", text: "Plants, corals, fish and a jellyfish. Small fish swim in the message field.", picture: picture("themes-under-water", 2000, 1250, [860, 1240], "A chat in front of an underwater scene with plants, corals and a jellyfish.") },
					{ name: "Mountains", text: "Northern lights over the snow. Some of it lies on the message field.", picture: picture("themes-snowy-mountains", 2000, 1250, [860, 1240], "A chat in front of snowy mountains at night, with northern lights.") },
					{ name: "City", text: "The light follows the time of day where you are.", picture: picture("themes-city", 2000, 1250, [860, 1240], "A chat in front of Vienna at dusk, with lit windows by the river.") },
				],
				after: "There are more, such as Open sea, Sky and Stars, and you can make your own. They stand still if your system asks for less motion.",
				plugins: [],
			},
			{
				id: "themes",
				name: "The plugin",
				text: "Its page shows all the colors and more backgrounds.",
				plugins: [{ id: "themes", folder: "plugins/themes", name: "Themes", text: "Colors, styles and fonts for all of Pi Roam, moving backgrounds, and order in the sidebar." }],
			},
		],
	},
	{
		id: "directory",
		name: "Plugin Directory",
		menu: "Directory",
		short: "Search, check and install plugins without leaving Pi.",
		slug: "plugins-for-pi",
		owner: "matthias",
		folder: "plugins-for-pi",
		headline: "Find and install plugins within Pi Roam",
		site: { url: "https://plugins-for-pi.directory", name: "Open the directory", search: "Search plugins or @author" },
		preview: "The Plugin Directory in Pi Roam: a search field, categories, trending plugins and topics.",
		lead: "The Plugin Directory brings plugins-for-pi.directory into Pi Roam. Search more than 2,000 plugins by what you want to do, see what each one can reach, and install it.",
		figures: [["oval", 170], ["round", 220]],
		start: {
			git: "git:github.com/matthias/plugins-for-pi",
			name: "Install the Plugin Directory",
			last: {
				name: "Find a plugin",
				text: "Open <strong>Plugins</strong> in Pi and type into the search field at the top, or press Cmd+K and choose <strong>Open Plugin Directory</strong>. Only owners of a Pi see it.",
			},
		},
		topics: [
			{
				id: "find",
				name: "Find",
				text: "Say what Pi should be able to do, or look around.",
				slides: [
					{ name: "Start", text: "Thirteen categories, what is trending on GitHub, and topics such as a tidier sidebar.", picture: DIRECTORY },
					{ name: "Search", text: "Describe it in your own words. Sort by best match, new, updated or stars.", picture: picture("directory-search", 1960, 1327, [860, 1240], "The search for review pull requests with 53 plugins, each with its author, what it does, its stars and a button to install it.") },
					{ name: "On Pi’s own page", text: "The search also stands on Pi’s page Plugins. Type @ to find authors.", picture: picture("directory-plugins", 1960, 1327, undefined, "Pi’s page Plugins with @matthias in the search field. Below it are the author and four of the plugins.") },
					{ name: "Map", text: "Every plugin on one map, grouped by category. Turn it, go closer, or take the tour.", picture: picture("directory-map", 1960, 1327, [860, 1240], "The map: pictures of plugins in groups such as Safety and systems, AI models and Remote access, with lines between them.") },
				],
				plugins: [],
			},
			{
				id: "install",
				name: "Check and install",
				text: "You see what a plugin is before it gets into your Pi.",
				slides: [
					{ name: "Details", text: "Pictures, a description, and what a program found in the code. It is no promise that a plugin is safe.", picture: picture("directory-check", 1960, 1327, [860, 1240], "The page of the plugin Connections with a picture, the button Install, a link to GitHub, its description and the basic checks.") },
					{ name: "Install", text: "Pi looks the plugin up and shows what it found. Nothing is installed until you press Install.", picture: picture("directory-install", 1960, 1327, [860, 1240], "The dialog Install Connections: Pi found version 0.1.9, with what it does, the result of the basic checks, and the buttons Install and Cancel.") },
				],
				facts: [
					{
						name: "Good to know",
						list: [
							["Agents can search too", "Ask in a chat for a plugin that reviews pull requests. Agents only search and read, and you can switch that off."],
							["Remove it there as well", "What you installed can be removed from the same page."],
							["Counting is off", "The directory counts installs only if you say yes, as a daily total without a name."],
							["The site", "The same plugins are on the web at <a href=\"https://plugins-for-pi.directory\">plugins-for-pi.directory</a>."],
						],
					},
				],
				plugins: [],
			},
			{
				id: "directory",
				name: "The plugin",
				text: "Its page says what it sends and what it needs.",
				plugins: [{ id: "directory", folder: "", readme: "README.md", name: "Plugin Directory", text: "Find, check and install Pi Roam plugins, by yourself or with an agent.", picture: DIRECTORY }],
			},
		],
	},
	{
		id: "things",
		name: "Open Things",
		menu: "Things",
		short: "Agents make decks, reports, spreadsheets, dashboards and Office files in Pi.",
		slug: "open-things",
		// The repository was renamed; the page keeps its address. GitHub forwards the old name as long as nobody takes it.
		repo: "pi-roam-open-things",
		owner: "matthias",
		folder: "open-things",
		headline: "Pi Roam for your office documents",
		preview: "The page Things in Pi Roam with previews of slides, an Excel file, a whiteboard, a Word file and more.",
		lead: "Open Things lets you and your agents work on popular document formats such as Excel, Word and PowerPoint. We support 13 formats. Each file is a thing in Pi Roam. Documents, spreadsheets and decks can also go to Google Drive, as Google Docs, Sheets and Slides.",
		leadHtml: `Open Things lets you and your agents work on popular document formats such as Excel, Word and PowerPoint. <a href="#formats">We support 13 formats</a>. Each file is a <a href="https://docs.earendil.com/pi/latest/roam#places-and-things">thing in Pi Roam</a>. Documents, spreadsheets and decks can also go to Google Drive, as Google Docs, Sheets and Slides. Based on <a href="https://github.com/openartifactsai/open-artifacts">Open Artifacts</a> and <a href="https://github.com/genspark-ai/genoffice">GenOffice</a>.`,
		note: "This is an early version. Feedback is welcome.",
		figures: [["sprout", 180], ["oval", 190]],
		pi: "1.12",
		start: {
			name: "Install Open Things",
			downloads: [
				{ name: "Open Things", url: "https://github.com/matthias/pi-roam-open-things/releases/latest/download/open-things.tar.gz", folder: "~/open-things", text: "Keep the folder: Pi runs the plugin from there. It takes about 100 MB." },
				{ name: "Office files", url: "https://github.com/matthias/open-things-office/releases/latest/download/open-things-office.tar.gz", folder: "~/open-things-office", text: "For Word, Excel and PowerPoint, after Open Things. On a Mac with Apple silicon or on Linux (x64). It takes about 200 MB." },
			],
			last: {
				name: "Make something",
				text: "Choose <strong>Things</strong> in the sidebar and press <strong>New thing</strong>. Or ask an agent in a chat, for example for a deck about your next offer.",
			},
			more: "To update, run the same command again and restart Pi. What you made stays.",
		},
		topics: [
			{
				id: "work",
				name: "From request to file",
				text: "You ask in a chat. What you get is a file you can go on with.",
				video: { name: "open-things", width: 1920, height: 1080, sound: true, says: "A deck from a mail, a change in Excel, a copy in Google Drive. With sound.", alt: "An agent looks up a mail and makes a deck beside the chat. It changes the hours in an Excel file, and the changed cells are marked. The page Things opens with files in several formats, and a spreadsheet is saved to Google Drive." },
				slides: [
					{ name: "Beside a chat", text: "Open a chat next to the file. You see what the agent changes while it works.", picture: picture("things-excel", 1960, 1165, undefined, "A chat beside an Excel file. The agent has raised the hours of the workshop from 16 to 24, and the cells that changed are marked.") },
					{ name: "Things", text: "All your files on one page, each with a preview.", picture: picture("things-things", 1960, 1225, undefined, "The page Things in Pi with previews of slides, an Excel file, a whiteboard, a Word file, a doc, a sheet and a poster.") },
					{ name: "Slides", text: "Edit a deck in Pi. Comment on a spot, and an agent can work on it.", picture: picture("things-slides", 1960, 1225, undefined, "A deck with three slides, opened in Pi, with the settings of the slide beside it.") },
					{ name: "Whiteboard", text: "Notes, shapes, arrows and tables on one large sheet.", picture: picture("things-whiteboard", 1960, 1225, undefined, "A whiteboard with colored notes in two groups, three steps joined by arrows, and a small table.") },
				],
				facts: [
					{
						name: "How it works",
						list: [
							["You ask", "Say in a chat what you need. The agent makes it as a file you can open, not as text in the chat."],
							["You both edit", "Change it by hand or let the agent do it. In Excel files the cells it changed are marked."],
							["You comment", "Mark a spot and say what should be different. Agents can read the comments, answer them and make the change."],
							["Your team joins", "Share a file, or the chat with the agent in it. You choose who may look, comment or edit, and that goes for agents too."],
							["It starts from what you have", "Write @ and the name of a file. With <a href=\"../pi-roam-connections/\">Connections</a>, agents also look things up in your mail, files and apps."],
							["You take it along", "Download it as PowerPoint, Word, Excel, PDF, picture or video, depending on the format."],
							["Or save it to Google Drive", "The Download menu puts a new file into your Drive, also as Google Slides, Docs or Sheets, and links to it. This needs <a href=\"../pi-roam-connections/\">Connections</a>."],
						],
					},
				],
				plugins: [],
			},
			{
				id: "formats",
				name: "Formats",
				text: "13 of them. Each one is a small plugin that you can switch on or off.",
				facts: [
					{
						name: "Office and Google files",
						list: [
							["Excel", "Open an .xlsx or start a new one. The cells an agent changed are marked.", "excel"],
							["Google Sheets", "Save a sheet or an Excel file to your Drive as a Google Sheet.", "google-sheets"],
							["Word", "Open a .docx or start a new one. You can download it at any time.", "word"],
							["Google Docs", "Save a doc or a Word file to your Drive as a Google Doc.", "google-docs"],
							["PowerPoint", "Open a .pptx or start a new one, with speaker notes.", "powerpoint"],
							["Google Slides", "Save a deck or a PowerPoint file to your Drive as Google Slides. Saving to Google needs <a href=\"../pi-roam-connections/\">Connections</a>.", "google-slides"],
						],
					},
					{
						name: "Write and calculate",
						list: [
							["Slides", "Decks with your fonts and colors, speaker notes, transitions and a full screen view. Export as PowerPoint or PDF.", "slides"],
							["Doc", "Reports, plans and proposals with tables, charts and tabs. Agents can suggest changes that you accept or reject. Export as Word or PDF.", "doc"],
							["Sheet", "Budgets, trackers and lists with formulas, charts and dropdowns. Export as Excel or CSV.", "sheet"],
							["Data", "Dashboards and reports with charts, numbers and filters, from files you add. Export as PDF.", "data"],
						],
					},
					{
						name: "Draw and design",
						list: [
							["Whiteboard", "Sticky notes, shapes, arrows and tables, for a workshop, a flow or a plan. Export as a picture.", "whiteboard"],
							["Design", "Screens, landing pages, posters and prototypes side by side on one canvas. Export as PDF or pictures.", "design"],
							["Design System", "The colors, fonts and parts of your brand. Slides and designs can use them.", "system"],
							["Motion", "Short films with scenes and sound, such as an explainer or a launch clip. Export as MP4 or GIF.", "motion"],
						],
					},
					{
						name: "And more",
						list: [
							["Page", "A small tool, a poll, a calculator or any other web page. The agent writes it, you comment.", "page"],
							["Checklist", "Sections to fill in. It is also the example for a format of your own.", "checklist"],
							["Your own", "Whatever is missing can be added. See <a href=\"#extend\">Add your own</a>.", "own"],
						],
					},
				],
				after: "From another computer, Slides, Doc, Sheet and Whiteboard open. The others open on the computer Pi runs on.",
				plugins: [],
			},
			{
				id: "office",
				name: "Office files",
				text: "Real Excel, Word and PowerPoint files, with a plugin of their own.",
				slides: [
					{ name: "Excel", text: "An estimate with formulas and formatting, in a real .xlsx.", picture: picture("things-excel-file", 1960, 1225, undefined, "An Excel file opened in Pi: an estimate with services, hours, rates and totals.") },
					{ name: "Word", text: "Use a .docx you have, or start a new one. You can download it at any time.", picture: picture("things-word", 1960, 1225, undefined, "A Word file with a heading, a table and text, opened in Pi.") },
					{ name: "PowerPoint", text: "Slides with speaker notes, saved as .pptx.", picture: picture("things-powerpoint", 1960, 1225, undefined, "A PowerPoint file with five slides, opened in Pi.") },
				],
				after: "These files open on the computer Pi runs on.",
				plugins: [],
			},
			{
				id: "extend",
				name: "Add your own",
				text: "Open Things has no fixed list of formats.",
				slides: [
					{ name: "On one page", text: "A draw.io diagram from a chat, beside slides, an Excel file and a whiteboard.", picture: picture("things-others", 1960, 1225, undefined, "The page Things in Pi. The first card is a draw.io diagram named Cake order flow, followed by slides, an Excel file, a whiteboard and more.") },
					{ name: "draw.io", text: "The diagram opens in Pi, with the plugin that made it.", picture: picture("things-drawio", 1960, 1225, undefined, "A draw.io diagram opened in Pi: a cake order from the website to the pickup in the shop.") },
				],
				facts: [
					{
						name: "A format is a plugin",
						cards: "steps",
						list: [
							["Write or install one", "A format comes as a plugin, from anyone’s repository or <a href=\"#developers\">written by you</a>."],
							["It shows up", "You find it under New thing, and its files on the page Things, with a preview."],
							["Agents use it", "They find it, make files with it and edit them, without a change to Open Things."],
						],
					},
					{
						name: "Other plugins",
						cards: "signs",
						list: [
							["On the same page", "Things also lists what other plugins make, such as diagrams, whiteboards and notebooks.", "grid"],
							["draw.io, for example", "With the <a href=\"https://github.com/rcarmo/pi-roam-plugins\">plugin by rcarmo</a>, your diagrams are next to your decks and open in Pi.", "drawio"],
							["With their own picture", "A plugin can add a <a href=\"#developers\">small preview</a> of its things. Without one, its icon is there.", "picture"],
						],
					},
					{
						name: "The rest comes from Pi",
						cards: "signs",
						list: [
							["Your services", "<a href=\"../pi-roam-connections/\">Connections</a> brings mail, files and other apps to your agents.", "plugin:connections"],
							["More plugins", "The <a href=\"../plugins-for-pi/\">Plugin Directory</a> has plugins for schedules, a shared browser, memory and using the apps on your computer.", "plugin:directory"],
						],
					},
				],
				plugins: [],
			},
			{
				id: "developers",
				name: "For developers",
				text: "Show your plugin’s things on the page Things, or add a format.",
				list: true,
				facts: [
					{
						name: "A preview of your things",
						list: [
							["Listed without any work", "Things shows every kind that has a page and that agents may make. Its card has the kind’s icon."],
							["A picture from your plugin", "Contribute a component named after your kind, with <code>-card</code> at the end, to Pi’s own <code>Components</code>."],
							["No dependency", "You import nothing from Open Things. Your plugin works the same without it."],
							["Draw it or let us", "Give <code>Drawn</code> a table, text, colors, a drawing or a page, or return an element of your own."],
						],
					},
				],
				code: {
					name: "web.tsx, for the kind acme.polls.poll",
					text: `import { Components, componentOf, plugin, useHeld } from "@earendil-works/pi-roam/v1/web";

const Card = plugin("acme.polls").component<CardProps>("poll-card");

self.contribute(Components, [componentOf(Card, PollCard)]);

function PollCard({ workspace, thing, Drawn, icon }: CardProps) {
  const held = useHeld(PollKind.contract, { workspace, thing }, READ);
  if (held.kind !== "ready") return icon;
  const { question } = held.held.data;
  return <Drawn preview={{ show: "text", lines: [{ text: question, as: "title" }] }} />;
}`,
				},
				more: {
					name: "A format of your own",
					list: [
						["Start from an example", "Copy <a href=\"https://github.com/matthias/pi-roam-open-things/tree/main/editors/checklist\">Checklist</a>, the smallest format. In a repository of your own, start from <a href=\"https://github.com/matthias/pi-roam-open-things/tree/main/test/acme-boards\">acme-boards</a>."],
						["Read how it works", "The <a href=\"https://github.com/matthias/pi-roam-open-things/blob/main/artifacts/README.md\">guide for plugin authors</a> describes the files of a format, the preview and its types."],
					],
				},
				plugins: [],
			},
			{
				id: "editors",
				name: "The editors",
				text: "Both projects are open source.",
				intro: `The editors for slides, docs, sheets, whiteboards and the other formats come from <a href="https://github.com/openartifactsai/open-artifacts">Open Artifacts</a>, those for Office files from <a href="https://github.com/genspark-ai/genoffice">GenOffice</a>. Open Things brings them into Pi. The names and logos of Microsoft, Google and draw.io belong to their owners, who have nothing to do with Open Things.`,
				plugins: [],
			},
		],
	},
	{
		id: "move",
		name: "Move in",
		short: "Brings your projects and chats from Claude Code, Cowork and Codex into Pi.",
		slug: "pi-roam-move-in",
		owner: "matthias",
		folder: "wizards-move-in",
		headline: "Move in with your work from Claude or Codex",
		preview: "The page Bring over your work in Pi Roam, with a list of projects and their chats to choose from.",
		lead: "You have worked with Claude Code, Cowork or Codex, and your projects and chats are on your computer. Move in finds them and brings them into Pi Roam, so that you can look things up and go on there.",
		note: "This is an early version. Feedback is welcome.",
		figures: [["drop", 230], ["sprout", 180]],
		pi: "1.12",
		start: {
			git: "git:github.com/matthias/pi-roam-move-in@plugin",
			name: "Install Move in",
			last: {
				name: "Look for your work",
				text: "Open <strong>Move in</strong> in the sidebar and press <strong>Look for my work</strong>. In a new Pi, choose a model provider first; the sidebar comes after that. Only an owner of the Pi can use it, because the chats are in their home folder.",
			},
		},
		topics: [
			{
				id: "how",
				name: "How it works",
				text: "You see what was found, choose, and bring it over.",
				video: { name: "move-in", width: 1920, height: 1080, says: "404 chats from 24 sample projects, from the first look to an open chat. The copying is shown 32 times faster.", alt: "Move in looks for work on this computer and lists the projects it found. All chats and skills are chosen and brought over, the projects fill the sidebar, and a chat opens." },
				slides: [
					{ name: "Choose", text: "All projects or only some, from the last 30 days, the last 90 days or everything.", picture: picture("move-choice", 1960, 1225, [1200, 1131], "The page Bring over your work in Pi, with a list of projects, the app each comes from and its number of chats. All are ticked, and below is the button Bring over.") },
					{ name: "MCP servers", text: "Skills and MCP servers come only if you tick them. Keys stay behind.", picture: picture("move-choice-servers", 1960, 1225, [1200, 788], "The list of MCP servers to bring over: two are ticked, one is not, and one can’t come along because it needs a key or a variable.") },
					{ name: "Go on", text: "A chat you began in the other app, in its project in Pi.", picture: picture("move-chat", 1960, 1225, [1200, 1013], "A chat in Pi that was brought over, with its messages, its steps and the files it changed.") },
					{ name: "Artifacts", text: "Each project lists the artifacts its chats published. They open on claude.ai.", picture: picture("move-artifacts", 1960, 1225, [1200, 523], "The page Artifacts of a project in Pi, with four titles and their dates.") },
				],
				facts: [
					{
						name: "Good to know",
						list: [
							["Nothing is lost", "Your work is copied. The old apps and their files stay as they are."],
							["Again any time", "Nothing comes twice. A chat you went on with in the old app gets its newer messages."],
							["And back", "You can remove what was brought over. Chats you went on with in Pi stay."],
							["Private", "Everything is read on the computer Pi runs on, and only you see the chats. If you go on with one, its history goes to the model you choose."],
						],
					},
				],
				plugins: [],
			},
			{
				id: "what",
				name: "What comes along",
				text: "And what stays behind.",
				facts: [
					{
						name: "Comes along",
						list: [
							["Chats", "With their titles, dates, steps and results, and Pi’s search finds them. Chats you had archived come archived."],
							["Projects", "Each repository becomes one project, with its worktrees. Projects from Cowork come with their folder, instructions and links."],
							["Artifacts", "As links, listed in their project."],
							["Skills", "Linked, so that there is one version of each. Every Pi on the computer can then use them."],
							["Instructions", "Your own CLAUDE.md and AGENTS.md count for all chats in this Pi."],
							["MCP servers", "With their name and their address or command. Where a server offers it, you sign in again in Pi."],
						],
					},
					{
						name: "Stays behind",
						list: [
							["What is only on the web", "Chats, projects and connectors on claude.ai or chatgpt.com."],
							["Keys and sign-ins", "A server that only works with a key can’t come. The page lists it, so you know."],
							["Settings and automation", "Commands, subagents, hooks and schedules."],
							["Pictures from tools", "Such as screenshots an agent took."],
						],
					},
				],
				plugins: [],
			},
		],
	},
];
