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
		title: 'Under the Influence – of What? A Controlled Evaluation of Influence Functions',
		venue: 'EACL 2027 (Main Conference)',
		venueShort: "EACL '27",
		venueType: 'conference',
		year: 2027,
		description:
			'Do influence functions applied to LLMs actually identify qualitatively relevant training samples? Using re-training with controlled data splits, we test GradSim, TrackStar, and K-FAC on linguistic phenomena and factual knowledge in GPT-2-type models trained on 68M to 5.6B tokens. They largely do — and the influential samples that do not directly contain the target property tend to surface "neighbouring" information related to it.',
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
		authors: 'John Ziegler, Johannes Sindlinger, Marina Walther, Michael Gertz '
	}
];
