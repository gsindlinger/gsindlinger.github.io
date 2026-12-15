export interface Publication {
	title: string;
	venue: string;
	venueShort: string;
	venueType: 'preprint' | 'conference' | 'workshop' | 'journal';
	year: number;
	description: string;
	links: {
		paper?: string;
		code?: string;
		demo?: string;
		project?: string;
	};
	authors?: string;
}

export const publications: Publication[] = [
	{
		title: 'Separating Ambiguity from Ignorance: Explaining Data Influence by Uncertainty Reduction',
		venue: 'arXiv preprint',
		venueShort: 'arXiv',
		venueType: 'preprint',
		year: 2026,
		description:
			'We measure the influence of a training example as the change in predictive uncertainty its removal causes, and split it into an epistemic and an aleatoric part. The two can partially cancel for ambiguous queries.',
		links: {
			paper: 'https://arxiv.org/abs/2612.15174'
		},
		authors:
			'Johannes Gabriel Sindlinger*, Nils Grünefeld*, Anna Rogers, Jes Frellsen, Christian Hardmeier'
	},
	{
		title: 'Under the Influence – of What? A Controlled Evaluation of Influence Functions',
		venue: 'EACL 2027 (Main Conference)',
		venueShort: "EACL '27 Main",
		venueType: 'conference',
		year: 2027,
		description:
			'Do influence functions (IFs) applied to LLMs actually identify qualitatively relevant training samples? We tested this by retraining GPT-2-type models on controlled data splits, covering linguistic phenomena and factual knowledge. On average they do, though how often varies by setting. Qualitative analysis suggests that influential samples lacking the target property often contain "neighbouring" information related to it.',
		links: {
			paper: 'https://arxiv.org/abs/2611.34373'
		},
		authors: 'Johannes Gabriel Sindlinger, Arzu Burcu Güven, Rob van der Goot, Anna Rogers'
	},
	{
		title: 'TrendTracker: Temporal, network-based exploration of long-term Twitter trends',
		venue: "ASONAM '23",
		venueShort: "ASONAM '23",
		venueType: 'conference',
		year: 2023,
		description:
			'A web application for interactive exploration of social media trends using hashtag co-occurrence networks, enabling temporal analysis, multi-perspective trend investigation, and trend comparison — demonstrated on a German political Twitter dataset.',
		links: {
			paper: 'https://dl.acm.org/doi/10.1145/3625007.3627335'
		},
		authors: 'John Ziegler, Johannes Gabriel Sindlinger, Marina Walther, Michael Gertz '
	}
];
