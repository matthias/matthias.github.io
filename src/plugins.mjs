// The site has a page for each repository. The words about a plugin come from its README; here is only what the README doesn't say.

export const SITE = "https://matthias.github.io/";
export const ROAM = "https://pi.dev/roam";

/**
 * Which repositories the site shows. One that is off has no page, no entry in the menu and no card, and the others
 * don't mention it. Its page stays below, ready to be switched on.
 */
export const ON = { apps: false, connections: true, themes: true };

/**
 * Which repositories people can get: public, and with a way to install that was tried. The page of one that isn't out says so, and has
 * no ways to install and no links to its code or packages; neither have the other pages.
 */
export const RELEASED = { apps: true, connections: true, themes: true };

const picture = (name, width, height, phone, alt) => ({ name, width, height, phone, alt });
const ORGANIZATION = picture("organization", 1960, 1328, [860, 1240], "Organization in Pi, for Larkfield Studio, with its info, its brand, its pricing and its own data.");
const SOURCES = picture("sources", 1960, 1328, [860, 1240], "The website larkfield.example as a source in Knowledge: it is read every week, was last read just now, and its six pages are listed below.");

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
		headline: "Connect your mail, files and tools",
		preview: "Connections in Pi Roam: Gmail, Google Drive and Linear only for you, another Gmail account and Notion shared with the team.",
		lead: "With Connections, Pi’s agents can work with Gmail, Outlook, Google Drive, GitHub, Slack, Notion and many other services. Each account is yours alone until you share it with the team, and you decide what agents may do there.",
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
					{ name: "Many apps at once", text: "Executor and Composio hold your apps and their accounts. Connect one of them, and agents can use those apps.", logos: { executor: "Executor", composio: "Composio" } },
				],
				after: "Eighteen more open their own page to sign in, among them Linear, Jira, Canva, Airtable, Trello and Stripe. Any other service with a public MCP server can be added by search or by its address.",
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
						name: "In the chat",
						text: "When an agent needs a service that isn’t connected, it shows a card and waits. Once you have signed in, it goes on by itself.",
						picture: picture("connections-chat", 1535, 410, undefined, "A card in the chat: Your agent would like to use Gmail, with the buttons Not now and Connect Gmail."),
					},
					{
						name: "Executor",
						text: "The apps behind your Executor account, each with rules of its own.",
						picture: picture("connections-executor", 1960, 1309, [1000, 876], "An Executor account in Connections, with the apps GitHub, Gmail, Google Calendar, Linear and Notion. For Gmail, looking things up and everything else ask first."),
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
		short: "Colors, styles, fonts and backgrounds for Pi, and order in the sidebar.",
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
					{ name: "Rounded", text: "The page is set into the frame, with round corners.", picture: picture("themes-rounded", 1400, 900, [621, 900], "A chat in the style Rounded and the light green colors Forest.") },
					{ name: "Pixel", text: "Square corners and a fixed-width font.", picture: picture("themes-pixel", 1400, 900, [621, 900], "The same chat in the style Pixel.") },
					{ name: "Petrol", text: "One of the darker sets. Cobalt, Violet, Berry and Brick are the others.", picture: picture("themes-petrol", 2000, 1422, [981, 1422], "A chat in the dark blue green colors Petrol, with a plan for an online shop as a table.") },
					{ name: "High contrast", text: "Black on white with clear outlines, or white on black.", picture: picture("themes-contrast", 1600, 1000, [690, 1000], "A chat in High contrast, black on white with clear outlines.") },
				],
				plugins: [],
			},
			{
				id: "backgrounds",
				name: "Backgrounds",
				text: "Scenes that move behind your work. You choose how much shows through.",
				slides: [
					{ name: "Open sea", text: "A lighthouse and a sailing boat.", picture: picture("themes-open-sea", 2000, 1250, [862, 1250], "A chat in front of the open sea, with a lighthouse and a sailing boat.") },
					{ name: "Sky", text: "Hills, clouds and soap bubbles. Flowers grow on the message field.", picture: picture("themes-sky", 1600, 1000, [690, 1000], "A chat in front of green hills, clouds and soap bubbles.") },
					{ name: "Mountains", text: "Northern lights over the snow. Some of it lies on the message field.", picture: picture("themes-snowy-mountains", 1600, 1000, [690, 1000], "A chat in front of snowy mountains at night, with northern lights and a hut.") },
					{ name: "Under water", text: "Plants, corals, fish and a jellyfish.", picture: picture("themes-under-water", 1600, 1000, [690, 1000], "A chat in front of an underwater scene with plants, corals and fish.") },
					{ name: "City", text: "The light follows the time of day where you are.", picture: picture("themes-city", 1600, 1000, [690, 1000], "A chat in front of Vienna at dusk, with lit windows by the river.") },
				],
				after: "There are more, most of them quieter, and you can make your own. They stand still if your system asks for less motion.",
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
				id: "themes",
				name: "The plugin",
				text: "Its page shows all the colors and more backgrounds.",
				plugins: [{ id: "themes", folder: "plugins/themes", name: "Themes", text: "Colors, styles and fonts for all of Pi Roam, moving backgrounds, and order in the sidebar." }],
			},
		],
	},
];
