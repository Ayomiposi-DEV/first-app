import type { Metadata } from "next";
import { GraduationCap, Landmark, Podcast, ExternalLink, Users, CirclePlay } from "lucide-react";

export const metadata: Metadata = {
	title: "Community Engagement & Public Talks | Dr. Esther Oluwashina Ajayi-Lowo",
	description:
		"Public talks, podcasts, panels, and scholarly presentations by Dr. Esther Oluwashina Ajayi-Lowo on Indigenous birthwork, maternal health, and decoloniality.",
};

const talks = [
	{
		type: "Podcast Interview",
		date: "January 23, 2026",
		title: "Recognizing African Indigenous Birthing Knowledge",
		description:
			"An in-depth conversation on the Africa Simplified Podcast about centuries of African birthing knowledge, postpartum care, and Indigenous midwifery—and how these traditions offer transformative answers for modern reproductive health.",
		link: "https://www.youtube.com/watch?v=A_8p6YwdIfM",
		linkLabel: "Watch on YouTube",
		icon: "podcast",
	},
	{
		type: "Healthcare Panel",
		date: "December 19, 2025",
		title: "Your Health, Your Power: Navigating Bias, Barriers, and Care in NJ",
		description:
			"Expert panelist organized by the Young Women's Christian Association (YWCA). Addressing institutional biases in maternal medicine, practical advocacy strategies for expectant mothers of color, and pathways toward equitable hospital and community care.",
		link: "https://www.youtube.com/watch?v=FCJw8Y1IJxU",
		linkLabel: "Watch on YouTube",
		icon: "panel",
	},
	{
		type: "Invited Keynote",
		date: "September 12, 2025",
		title: "African Indigenous Midwives: Remembering, Reclaiming, and Resisting Through Birthwork",
		description:
			"An invited virtual talk presented at the African Studies Global Virtual Forum: Decoloniality and Southern Epistemologies, centering ancestral birthing technologies and resistance against epistemological violence.",
		link: "https://www.youtube.com/watch?v=zsq3q0yN4SU",
		linkLabel: "Watch on YouTube",
		icon: "keynote",
	},
	{
		type: "Research Symposium",
		date: "2021",
		title: "Rethinking the Over/Compulsory Medicalization of Childbirth",
		description:
			"A scholarly presentation delivered at the Texas Woman’s University Student Creative Arts and Research Symposium, analyzing lessons from COVID-19 disruptions in hospital settings and the urgency of protecting physiological and culturally supportive birth spaces.",
		link: "https://twu-ir.tdl.org/handle/11274/12696",
		linkLabel: "Access institutional repository",
		icon: "symposium",
	},
];

function TalkIcon({ type }: { type: string }) {
	const iconClass = "h-4 w-4";

	if (type === "podcast") return <Podcast className={iconClass} aria-hidden="true" />;
	if (type === "panel") return <Users className={iconClass} aria-hidden="true" />;
	if (type === "keynote") return <Landmark className={iconClass} aria-hidden="true" />;
	return <GraduationCap className={iconClass} aria-hidden="true" />;
}

export default function CommunityEngagementPage() {
	return (
		<main className="flex flex-1 flex-col">
			<section className="relative isolate overflow-hidden bg-[#14263d] px-6 py-16 text-white sm:px-10 sm:py-20 lg:px-12">
				<div
					aria-hidden="true"
					className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_15%,rgba(39,124,122,0.38),transparent_38%),radial-gradient(ellipse_at_15%_90%,rgba(210,166,74,0.14),transparent_35%),linear-gradient(135deg,#14263d_0%,#203653_58%,#183b50_100%)]"
				/>
				<div
					aria-hidden="true"
					className="absolute inset-0 -z-10 opacity-[0.1] [background-image:radial-gradient(rgba(255,255,255,0.42)_0.7px,transparent_0.7px)] [background-size:24px_24px]"
				/>
				<div className="mx-auto max-w-7xl">
					<p className="mb-5 text-xs font-bold tracking-[0.18em] text-[#f0c96f] uppercase">Public scholarship</p>
					<h1 className="max-w-5xl font-serif text-4xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-6xl">
						Community engagement &amp; public talks
					</h1>
					<p className="mt-6 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">
						Translating scholarship into public dialogues, full-spectrum doula practice, and health justice
						advocacy.
					</p>
				</div>
			</section>

			<section className="bg-[#f7f6f2] px-6 py-14 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
				<div className="mx-auto max-w-7xl">
					<div className="text-center">
						<p className="text-xs font-bold tracking-[0.18em] text-[#805d1c] uppercase">Featured conversations</p>
						<h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#203653] sm:text-4xl">
							Public talks &amp; invited presentations
						</h2>
						<p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#596777] sm:text-base">
							Keynote addresses, podcast dialogues, and symposium panels addressing Indigenous birthwork,
							healthcare racism, and decoloniality.
						</p>
						<div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#203653] to-[#d2a64a]" />
					</div>

					<div className="mt-10 grid gap-5 md:grid-cols-2">
						{talks.map((talk) => (
							<article
								key={talk.title}
								className="group flex min-h-full flex-col rounded-2xl border border-[#203653]/8 bg-white p-6 shadow-[0_8px_24px_rgba(32,54,83,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#d2a64a]/45 hover:shadow-[0_16px_35px_rgba(32,54,83,0.12)] sm:p-8">
								<div className="flex flex-wrap items-center justify-between gap-3">
									<span className="inline-flex items-center gap-2 rounded-full bg-[#edf2f1] px-3 py-2 text-[0.68rem] font-bold tracking-wide text-[#345477] uppercase">
										<TalkIcon type={talk.icon} />
										{talk.type}
									</span>
									<span className="rounded-full border border-[#203653]/10 px-3 py-2 text-xs font-bold text-[#596777]">
										{talk.date}
									</span>
								</div>

								<h3 className="mt-6 font-serif text-2xl leading-tight font-semibold text-[#203653]">
									“{talk.title}”
								</h3>
								<p className="mt-4 flex-1 text-sm leading-7 text-[#596777] sm:text-[0.95rem]">
									{talk.description}
								</p>

								<div className="mt-6 border-t border-[#e5e9e9] pt-5">
									<a
										href={talk.link}
										target="_blank"
										rel="noreferrer"
										className="inline-flex items-center gap-2 rounded-full bg-[#203653] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#277c7a]">
										{talk.icon === "symposium" ? (
											<Landmark
												className="h-4 w-4 text-[#f0c96f]"
												aria-hidden="true"
											/>
										) : (
											<CirclePlay
												className="h-5 w-5 text-[#f0c96f]"
												aria-hidden="true"
											/>
										)}
										{talk.linkLabel}
										<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
									</a>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
