// Folders in the home page's "Featured Projects" section.

export interface Project {
	cta: string;
	description: string;
	kicker: string;
	links: { href: string; label: string }[];
	stack: string[];
	title: string;
}

export const projects: Project[] = [
	{
		cta: "Read case study",
		description:
			"Built the dlp-endpoints service from scratch in Go, moving performance-critical APIs off a ~1.8s path to sub-second responses. Also shipped AI-driven interlinking between CLP, DLP and PDP pages using OpenAI embeddings.",
		kicker: "AdeptMind · Case study",
		links: [{ href: "https://www.adeptmind.ai/", label: "AdeptMind" }],
		stack: ["Go", "Next.js", "OpenAI embeddings", "GraphQL"],
		title: "DLP Endpoints",
	},
	{
		cta: "View project",
		description:
			"Drop-in AI chat popup for any React site, published on npm as thikanaa. Streams answers through the Vercel AI SDK with Groq and Gemini, typed end to end with Zod.",
		kicker: "npm package",
		links: [
			{ href: "https://thikana.malaymishra.com", label: "Live" },
			{ href: "https://www.npmjs.com/package/thikanaa", label: "npm" },
			{ href: "https://github.com/hi-malay/thikana", label: "GitHub" },
		],
		stack: ["TypeScript", "Vercel AI SDK", "Groq", "Gemini", "Zod", "tsup"],
		title: "Thikanaa",
	},
	{
		cta: "View project",
		description:
			"Agentic AI backend behind Thikanaa. A ReAct loop that searches the web, does maths and re-queries PDFs before it answers, with RAG on Qdrant and chat memory in Neo4j. Runs as one serverless function on Vercel.",
		kicker: "Agentic AI backend",
		links: [
			{ href: "https://thikana.malaymishra.com", label: "Live demo" },
			{ href: "https://github.com/hi-malay/cerebro", label: "GitHub" },
		],
		stack: ["LangGraph", "Groq", "Qdrant", "Neo4j", "Gemini embeddings", "Express"],
		title: "Cerebro",
	},
	{
		cta: "View project",
		description:
			"Watches Blinkit, Zepto and Instamart products at your pincode and pings you on Telegram the moment one is back in stock. A headless Chromium checker runs as a Cloud Run job every 30 minutes, deployed keyless from GitHub Actions.",
		kicker: "Restock alerts",
		links: [
			{ href: "https://stockping-beryl.vercel.app", label: "Live" },
			{ href: "https://github.com/hi-malay/Stockping", label: "GitHub" },
		],
		stack: ["Next.js", "Playwright", "Cloud Run", "Cloud Scheduler", "GitHub Actions", "Telegram Bot API"],
		title: "Stockping",
	},
	{
		cta: "View project",
		description: "13+ machine coding challenges solved the way an interview expects: clean React, accessible components, tests.",
		kicker: "Frontend challenges",
		links: [
			{ href: "https://code.malaymishra.com", label: "Live" },
			{ href: "https://github.com/hi-malay/machine_coding", label: "GitHub" },
		],
		stack: ["React", "Radix UI", "Tailwind", "Jest"],
		title: "Machine Coding",
	},
	{
		cta: "View project",
		description: "Pulls LinkedIn profile data through Apify and commits it to a GitHub repo, so this site's content updates without a redeploy.",
		kicker: "Data pipeline",
		links: [{ href: "https://github.com/hi-malay/scrape_profile_data", label: "GitHub" }],
		stack: ["Next.js", "Apify", "GitHub API", "TanStack Query"],
		title: "Profile Sync",
	},
];
