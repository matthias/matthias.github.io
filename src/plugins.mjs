// The site has a page for each repository. The words about a plugin come from its README; here is only what the README doesn't say.

export const SITE = "https://matthias.github.io/";
export const ROAM = "https://pi.dev/roam";

/**
 * Which repositories the site shows. One that is off has no page, no entry in the menu and no card, and the others
 * don't mention it. Its page stays below, ready to be switched on.
 */
export const ON = { apps: false, connections: true };

/**
 * Which repositories people can get: public, and with a way to install that was tried. The page of one that isn't out says so, and has
 * no ways to install and no links to its code or packages; neither have the other pages.
 */
export const RELEASED = { apps: true, connections: true };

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
		short: "Contacts, offers, invoices, projects, time and knowledge.",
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
				text: "From the first offer to the paid invoice.",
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
					{
						id: "time",
						folder: "plugins/time",
						name: "Time tracking",
						package: "@getwizards/pi-roam-time",
						text: "Hours by person, project and task, in a week or a calendar, with reports. Invoices can be written from them.",
						picture: picture("time", 1688, 816, [860, 1096], "A week in Time tracking with hours on the tasks of the project Harbour Bakery website."),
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
		short: "Gmail, Google Drive and other services for your agents.",
		slug: "pi-roam-connections",
		owner: "matthias",
		folder: "wizards-google",
		headline: "Connect your mail and files",
		preview: "Connections in Pi Roam: Gmail, Google Drive and Linear only for you, another Gmail account and Notion shared with the team.",
		lead: "With Connections, Pi’s agents can work with Gmail, Google Drive, Google Calendar, Notion and many other services. Each account is yours alone until you share it with the team, and you decide what agents may do there.",
		note: "This is an early version. Google Docs, Sheets, Slides, Tasks, Contacts and Chat, and gSales, LinkedIn and X, have only been tested against simulated services so far, not with real accounts.",
		figures: [["round", 220], ["sprout", 180]],
		start: {
			package: "@getwizards/pi-roam-connections",
			git: "git:github.com/matthias/pi-roam-connections@plugin",
			// While npm is behind; take it out when the newest version is there.
			npm: "npm still has version 0.1.0, without the button under a new chat, Connections in Cmd+K, the shorter Google setup and Google services other than Gmail and Drive. There, open Connections in your settings.",
			name: "Install Connections",
			last: {
				name: "Connect a service",
				text: "Press <strong>Connect Accounts &amp; Services</strong> under a new chat. Once something is connected, press Cmd+K and choose <strong>Connections</strong>. Then press <strong>Connect</strong> beside a service, and say whether the account is only for you or for the team. The first time with a Google account, Pi asks for a key you make at Google, and shows you how. Private @gmail.com addresses work too.",
			},
		},
		topics: [
			{
				id: "accounts",
				name: "Your accounts, your rules",
				text: "Nothing is shared or sent unless you say so.",
				slides: [
					{
						name: "Services",
						text: "Your own accounts are at the top, the ones you share with the team below. You can have several of the same service, such as one for work and one for home.",
						picture: picture("connections", 1960, 1328, [860, 1240], "Connections in Pi. Only for you: Gmail with two accounts, Google Drive and Linear. Shared with the team: the Gmail account office@larkfield.example and Notion."),
					},
					{
						name: "Who may use it",
						text: "A new account is for you alone. Agents then use it only in your own chats, and not even Admins see it. For a mailbox like office@, share it with the team.",
						picture: picture("connections-who", 1960, 1328, [860, 1240], "Connecting a Gmail account. The question is who may use it: only me, which is chosen, or share with the team."),
					},
					{
						name: "Rules",
						text: "For each account you choose what agents may do: allow, ask first or never. Further down you see what they did.",
						picture: picture("connections-rules", 1960, 1328, [860, 1240], "Gmail in Connections, with two accounts. In the first, agents may read mail and write drafts, and never send. In the second they ask before reading, and never write drafts or send."),
					},
					{
						name: "Sending mail",
						text: "Sending is off until you switch it on. Then you see the whole mail before it goes out, and your yes counts for this one mail.",
						picture: picture("connections-mail", 1960, 1328, [860, 1240], "A chat in which an agent wants to send a mail to a client. The mail is shown in full, with the buttons Don’t send and Send."),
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
];
