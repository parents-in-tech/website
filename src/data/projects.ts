type ProjectStatus = "active" | "in-development" | "coming-soon";

interface Project {
	slug: string;
	name: string;
	tagline: string;
	description?: string;
	status: ProjectStatus;
	repo?: string;
	landing?: string;
	demo?: string;
}

// Keep archived projects out of this catalog. Only expose repo URLs for public repositories.
export const projects: Project[] = [
	{
		slug: "balakatha",
		name: "Balakatha",
		tagline:
			"Illustrated Hindu mythology stories for children, read aloud in English, Nepali and Hindi.",
		description:
			"A multilingual story library with illustrations and read-aloud narration.",
		status: "active",
		landing: "https://balakatha.app",
	},
	{
		slug: "craftyhands",
		name: "Crafty Hands",
		tagline: "Step-by-step animated paper crafts for children.",
		description:
			"A mobile-first web app with interactive 3D folding guides, 2D diagrams, read-aloud instructions, and offline support.",
		status: "active",
		landing: "https://craftyhands.app",
	},
	{
		slug: "helloguru",
		name: "HelloGuru",
		tagline:
			"Learn Nepali letters and numbers through playful tracing, typing, and listening.",
		description:
			"A cross-platform app for Android, Android TV, and iOS with Devanagari stroke guides, audio cues, and parent controls.",
		status: "in-development",
		landing: "https://helloguru.app",
	},
];
