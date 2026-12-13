import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Research | Dr. Esther Oluwashina Ajayi-Lowo",
	description:
		"Explore Dr. Esther Ajayi-Lowo's research in African Indigenous birthing knowledge, African and transnational feminisms, Black maternal health, and reproductive justice.",
};

const researchAreas = [
	{
		number: "01",
		title: "African Indigenous Birthing Knowledge",
		description:
			"Interrogating the historical marginalization of African Indigenous birthing knowledge within global public-health discourses such as the Safe Motherhood Initiative. Examining the cultural, spiritual, and embodied wisdom of traditional birth attendants and how Indigenous midwifery offers restorative models for contemporary birth.",
		publications: ["Meridians 2024", "Bloomsbury 2022"],
		icon: "birth",
	},
	{
		number: "02",
		title: "African & Transnational Feminisms",
		description:
			"Tracing decolonial feminist genealogies across Africa and the African Diaspora. Examining how women resist colonial legal frameworks, patriarchal body policing, and systemic gender-based discrimination through grassroots organizing and transnational solidarity.",
		publications: ["Agenda 2025", "Brill Sense 2018"],
		icon: "feminism",
	},
	{
		number: "03",
		title: "Black Maternal Health & Birthing Complexities",
		description:
			"Analyzing racial disparities, institutional neglect, and the over-medicalization of maternal healthcare. Synthesizing lessons from COVID-19 to champion holistic doula support, maternal health advocacy, and community-centered birthing rights for Black women across the United States and the Global South.",
		publications: ["YWCA Health Equity", "TWU Symposium"],
		icon: "health",
	},
	{
		number: "04",
		title: "Decolonial Pedagogy & Reproductive Justice",
		description:
			"Bridging academic theory with social activism in university classrooms. Developing decolonial curricula for Women and Gender Studies, advancing comprehensive sexuality education as a reproductive health right, and empowering students to negotiate power, privilege, and social transformation.",
		publications: ["University of Illinois Press 2025", "Teaching Justice 2016"],
		icon: "pedagogy",
	},
];

function ResearchIcon({ type }: { type: string }) {
	const iconClass = "h-7 w-7";
	if (type === "health") {
		return (
			<svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
				<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
				<path d="M3.5 12h4l1.5-3 3 6 2-3h6.5" />
			</svg>
		);
	}
	if (type === "pedagogy") {
		return (
			<svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
				<path d="M12 3 2 8l10 5 10-5-10-5Z" />
				<path d="M6 10.5V16c3 3 9 3 12 0v-5.5M22 8v7" />
			</svg>
		);
	}
	if (type === "feminism") {
		return (
			<svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
				<circle cx="9" cy="8" r="4" />
				<path d="M9 12v9M5 17h8M15 8h6M18 5v6M17 15l4 4M21 15l-4 4" />
			</svg>
		);
	}
	return (
		<svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
			<circle cx="12" cy="5" r="2.5" />
			<path d="M12 7.5c-4.5 1-7 4-7 7.5 0 3 2.5 5.5 7 5.5s7-2.5 7-5.5c0-3.5-2.5-6.5-7-7.5Z" />
			<path d="M8 13c2.5 1 5.5 1 8 0M12 21v-6" />
		</svg>
	);
}

export default function ResearchPage() {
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
					<p className="mb-5 text-xs font-bold tracking-[0.18em] text-[#f0c96f] uppercase">
						Research &amp; epistemologies
					</p>
					<h1 className="max-w-4xl font-serif text-4xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-6xl">
						Current research interests
					</h1>
					<p className="mt-6 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">
						Indigenous birthing epistemologies, African feminisms, Black maternal health, and decolonial pedagogy.
					</p>
				</div>
			</section>

			<section className="bg-[#f7f6f2] px-6 py-14 sm:px-10 sm:py-18 lg:px-12 lg:py-20">
				<div className="mx-auto max-w-7xl">
					<article className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,#14263d_0%,#203653_62%,#277c7a_100%)] p-6 text-white shadow-[0_24px_60px_rgba(20,38,61,0.18)] sm:p-8 lg:p-12">
						<div
							aria-hidden="true"
							className="absolute top-0 right-0 h-56 w-56 translate-x-1/3 -translate-y-1/3 rounded-full border border-[#d2a64a]/25"
						/>
						<div className="relative grid items-center gap-8 lg:grid-cols-[1.45fr_0.55fr]">
							<div>
								<p className="inline-flex rounded-full bg-[#d2a64a] px-4 py-2 text-[0.68rem] font-bold tracking-[0.12em] text-[#14263d] uppercase">
									Forthcoming book manuscript
								</p>
								<h2 className="mt-6 max-w-3xl font-serif text-3xl leading-tight font-semibold sm:text-4xl">
									Decolonizing Childbirth: Mothers, Midwives, and Modernity in Nigeria
								</h2>
								<p className="mt-5 max-w-3xl text-sm leading-7 text-white/75 sm:text-base">
									An in-depth ethnographic exploration of contemporary African Indigenous
									birthing epistemologies. Investigating how traditional birth attendants,
									community elders, and mothers remember, reclaim, and resist the
									over-medicalization of birthwork in postcolonial African contexts.
								</p>
								<div className="mt-6 flex flex-wrap gap-2">
									{[
										"Supported by SSRC",
										"AAUW Research Fellow",
										"Ethnographic Fieldwork",
										"P.E.O International Peace Scholar",
									].map((badge) => (
										<span
											key={badge}
											className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-2 text-xs text-white/85">
											{badge}
										</span>
									))}
								</div>
							</div>
							<div className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 text-center backdrop-blur-sm">
								<div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#f0c96f]/40 bg-[#d2a64a]/10 text-[#f0c96f]">
									<svg
										className="h-7 w-7"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.6"
										aria-hidden="true">
										<path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H11v17H7.5A3.5 3.5 0 0 0 4 22.5v-17ZM20 5.5A3.5 3.5 0 0 0 16.5 2H13v17h3.5a3.5 3.5 0 0 1 3.5 3.5v-17Z" />
									</svg>
								</div>
								<h3 className="mt-4 font-serif text-xl font-semibold">Book manuscript</h3>
								<p className="mt-2 text-sm leading-6 text-white/65">
									Currently in preparation for academic press release.
								</p>
								<Link
									href="/contact"
									className="mt-5 inline-flex rounded-full border border-[#f0c96f]/50 px-5 py-3 text-sm font-bold text-[#f0c96f] transition hover:bg-[#f0c96f] hover:text-[#14263d]">
									Inquire about the manuscript
								</Link>
							</div>
						</div>
					</article>

					<div className="mt-16 text-center">
						<p className="text-xs font-bold tracking-[0.18em] text-[#805d1c] uppercase">Scholarly agenda</p>
						<h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#203653] sm:text-4xl">
							Core research areas
						</h2>
						<p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#596777] sm:text-base">
							Dr. Ajayi-Lowo’s scholarly agenda interrogates how Indigenous philosophies and feminist
							frameworks dismantle entrenched inequities in healthcare, education, and human rights.
						</p>
						<div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#203653] to-[#d2a64a]" />
					</div>

					<div className="mt-10 grid gap-5 md:grid-cols-2">
						{researchAreas.map((area) => (
							<article
								key={area.title}
								className="group flex min-h-full flex-col rounded-2xl border border-[#203653]/8 bg-white p-6 shadow-[0_8px_24px_rgba(32,54,83,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#d2a64a]/45 hover:shadow-[0_16px_35px_rgba(32,54,83,0.12)] sm:p-8">
								<div className="flex items-start justify-between gap-4">
									<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf2f1] text-[#203653] transition group-hover:bg-[#203653] group-hover:text-[#f0c96f]">
										<ResearchIcon type={area.icon} />
									</div>
									<span className="font-serif text-sm text-[#a37a2a]">{area.number}</span>
								</div>
								<h3 className="mt-6 font-serif text-2xl font-semibold text-[#203653]">
									{area.title}
								</h3>
								<p className="mt-4 flex-1 text-sm leading-7 text-[#596777] sm:text-[0.95rem]">
									{area.description}
								</p>
								<div className="mt-6 flex flex-wrap gap-2 border-t border-[#e5e9e9] pt-5">
									{area.publications.map((publication) => (
										<span
											key={publication}
											className="rounded-full bg-[#edf2f1] px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-[#345477] uppercase">
											{publication}
										</span>
									))}
								</div>
							</article>
						))}
					</div>

					<section
						className="mt-16 rounded-[2rem] border border-[#203653]/8 bg-white p-6 shadow-[0_12px_35px_rgba(32,54,83,0.08)] sm:p-8 lg:p-10"
						aria-labelledby="research-honors">
						<div className="grid items-center gap-8 lg:grid-cols-[0.7fr_1.3fr]">
							<div>
								<p className="text-xs font-bold tracking-[0.16em] text-[#805d1c] uppercase">
									Fellowships &amp; support
								</p>
								<h2
									id="research-honors"
									className="mt-3 font-serif text-3xl font-semibold text-[#203653]">
									Research honors &amp; grants
								</h2>
								<p className="mt-3 text-sm leading-7 text-[#596777]">
									Supported by premier academic associations and research councils globally.
								</p>
							</div>
							<div className="grid gap-4 sm:grid-cols-2">
								<article className="rounded-2xl border-l-4 border-[#203653] bg-[#edf2f1]/70 p-5">
									<h3 className="font-semibold text-[#203653]">
										Social Science Research Council (SSRC)
									</h3>
									<p className="mt-2 text-sm leading-6 text-[#596777]">
										International Dissertation Research Fellowship &amp; scholarly support
									</p>
								</article>
								<article className="rounded-2xl border-l-4 border-[#d2a64a] bg-[#edf2f1]/70 p-5">
									<h3 className="font-semibold text-[#203653]">AAUW Educational Foundation</h3>
									<p className="mt-2 text-sm leading-6 text-[#596777]">
										American Association of University Women Fellowship
									</p>
								</article>
							</div>
						</div>
					</section>
				</div>
			</section>
		</main>
	);
}
