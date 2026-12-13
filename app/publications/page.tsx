import type { Metadata } from "next";
import { BookOpen, Newspaper, ScrollText } from "lucide-react";

export const metadata: Metadata = {
	title: "Publications & Scholarship | Dr. Esther Oluwashina Ajayi-Lowo",
	description: "Peer-reviewed articles, edited volume chapters, public feminist writing, and pedagogical resources by Dr. Esther Ajayi-Lowo.",
};

const scholarlyWorks = [
	{
		type: "Book Chapter",
		date: "November 2025",
		title: "Decolonial Pedagogy: Resisting Through Transnational WGS Introductory Courses",
		authors: "Ajayi-Lowo, Esther O.",
		citation: "Decolonial Feminist Genealogies & Futures, edited by Annie Isabel Fukushima and K. Melchor Quick Hall (Eds.), University of Illinois Press, November 2025, pp. 175-199.",
	},
	{
		type: "Journal Article",
		date: "April 2025",
		title: "Gendered Returns and Rebirth: Exploring African Diasporic Women’s Reclamation of African Birthing Epistemologies and Healing Practices",
		authors: "Ajayi-Lowo, Esther O. and Mohammed S. Iddrisu",
		citation: "Agenda: Empowering Women for Gender Equity, April 2025, pp. 1-14.",
	},
	{
		type: "Journal Article",
		date: "April 2024",
		title: "Safe Motherhood Initiative: Whither African Indigenous Birthing Knowledge?",
		authors: "Ajayi-Lowo, Esther O.",
		citation: "Meridians: Feminism, Race, Transnationalism, Vol. 23, No. 1, Indigenous Feminism across the World, April 2024, pp. 263-294.",
	},
	{
		type: "Reference Volume",
		date: "2022",
		title: "Natural Birth Movement",
		authors: "Ajayi-Lowo, Esther O.",
		citation: "Women’s Health: Understanding Issues and Influences, Jillian M. Duquaine-Watson (Ed.), Bloomsbury Publishing USA, 2022, pp. 466-468.",
	},
	{
		type: "Reference Volume",
		date: "2022",
		title: "Sex Education",
		authors: "Ajayi-Lowo, Esther O.",
		citation: "Women’s Health: Understanding Issues and Influences, Jillian M. Duquaine-Watson (Ed.), Bloomsbury Publishing USA, 2022, pp. 592-594.",
	},
	{
		type: "Book Chapter",
		date: "2018",
		title: "The Same-Sex Marriage (Prohibition) Act in Nigeria: A Critique of Body Policing",
		authors: "Ajayi-Lowo, Esther O.",
		citation: "The Politics of Gender, ed. by Adrienne Trier-Bieniek, Brill Sense, 2018, pp. 71-92.",
	},
	{
		type: "Policy Journal",
		date: "2011",
		title: "Women’s Rights: A Necessity for Economic Development",
		authors: "Ajayi-Lowo, Esther O.",
		citation: "African Policy Watch: Center for African Affairs and Global Peace, Issue No. 7, January-March 2011, pp. 1-9.",
	},
	{
		type: "Human Rights Journal",
		date: "2008",
		title: "Sexuality Education: A Reproductive Health Right",
		authors: "Ajayi-Lowo, Esther O.",
		citation: "Under the BAOBAB Tree: BAOBAB for Women’s Rights, Vol. 7, 2008, pp. 15-16.",
	},
	{
		type: "Expert Report",
		date: "2006",
		title: "Child Rights in Nigeria: Problem and Panacea",
		authors: "Ajayi, Esther",
		citation: "International Child Rights Expert Project in Understanding Children’s Rights, No. 9, edited by Marie Wernham, Savina Geerinckx & Kathy Vilieghe, Ghent Papers on Children’s Rights, November-December 2006, pp. 66-67.",
	},
];

const publicWorks = [
	{
		type: "Public Scholarship",
		date: "March 8, 2025",
		title: "60 Questions NOT to ASK Someone Who has Been Sexually Harassed, Assaulted, Molested, or Brutalized",
		authors: "Ajayi-Lowo, Esther O.",
		publisher: "Published on Medium, International Women’s Day 2025.",
		linkLabel: "Read essay on Medium",
		link: "https://medium.com/@estarjayi/60-questions-not-to-ask-someone-who-has-been-sexually-harassed-assaulted-molested-or-brutalized-e64c972bb800",
	},
	{
		type: "Feminist Essay",
		date: "November 5, 2024",
		title: "My Father: A Feminist’s Father",
		authors: "Ajayi-Lowo, Esther O.",
		publisher: "Published on Medium, November 2024.",
		linkLabel: "Read essay on Medium",
		link: "https://medium.com/@estarjayi/my-father-a-feminists-father-cb42d251057a",
	},
	{
		type: "Advocacy Article",
		date: "December 7, 2017",
		title: "Denying Education to a Girl Child is a Form of Abuse",
		authors: "Ajayi-Lowo, Esther O.",
		publisher: "Center for 21st Century Issues (Nigeria), 7 December 2017.",
		linkLabel: "Read article",
		link: "https://c21stnigeria.wordpress.com/2017/12/07/denying-education-to-a-girl-child-is-a-form-of-violence/",
	},
	{
		type: "Pedagogy & Syllabus",
		date: "April 2017",
		title: "Negotiating Privilege: Teaching, Learning, and Acknowledging Privilege",
		authors: "Ajayi-Lowo, Esther, Dennis Barbee, Karen Bravo, and Hannah Nji",
		publisher: "Is It in the Syllabus? Navigating Feminist Pedagogies in the Classroom, April 2017.",
		linkLabel: "View syllabus resource",
		link: "https://isitinthesyllabus.wordpress.com/group-two-negotiating-privilege/",
	},
	{
		type: "Teaching Resource",
		date: "August 2016",
		title: "Sexuality Education for Reproductive Justice",
		authors: "Ajayi-Lowo, Esther O.",
		publisher: "Teaching Justice / Reproductive Justice, August 2016.",
		linkLabel: "View teaching module",
		link: "https://reprojusticesyllabi.wordpress.com/esther/",
	},
];

const overviewCards = [
	{
		title: "Peer-Reviewed & Press Volumes",
		detail: "University of Illinois Press, Bloomsbury, Brill Sense, Meridians, Agenda",
		border: "border-[#203653]",
	},
	{
		title: "Public Feminist Scholarship",
		detail: "Medium essays, Center for 21st Century Issues, reproductive justice forums",
		border: "border-[#d2a64a]",
	},
	{
		title: "Pedagogical Resources",
		detail: "Feminist syllabi, teaching guides, and children’s human-rights policy papers",
		border: "border-[#a94f5c]",
	},
];

function PublicationIcon({ type }: { type: string }) {
	const iconClass = "h-6 w-6";

	if (type === "Journal Article") {
		return <Newspaper className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
	}

	if (type === "Policy Journal" || type === "Human Rights Journal" || type === "Expert Report") {
		return <ScrollText className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
	}

	return <BookOpen className={iconClass} strokeWidth={1.8} aria-hidden="true" />;
}

export default function PublicationsPage() {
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
					<p className="mb-5 text-xs font-bold tracking-[0.18em] text-[#f0c96f] uppercase">Scholarship &amp; writing</p>
					<h1 className="max-w-4xl font-serif text-4xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-6xl">
						Publications &amp; scholarship
					</h1>
					<p className="mt-6 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">
						Peer-reviewed articles, edited volume chapters, public feminist writing, and pedagogical resources.
					</p>
				</div>
			</section>

			<section className="bg-[#f7f6f2] px-6 py-14 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
				<div className="mx-auto max-w-7xl">
					<div className="grid gap-4 md:grid-cols-3">
						{overviewCards.map((card) => (
							<article
								key={card.title}
								className={`rounded-2xl border border-[#203653]/8 border-l-4 ${card.border} bg-white p-5 shadow-[0_8px_24px_rgba(32,54,83,0.06)]`}>
								<h2 className="font-semibold text-[#203653]">{card.title}</h2>
								<p className="mt-2 text-sm leading-6 text-[#596777]">{card.detail}</p>
							</article>
						))}
					</div>

					<section className="mt-16" aria-labelledby="scholarly-heading">
						<div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#203653]/10 pb-5">
							<div>
								<p className="text-xs font-bold tracking-[0.16em] text-[#805d1c] uppercase">
									Academic record
								</p>
								<h2
									id="scholarly-heading"
									className="mt-2 font-serif text-3xl font-semibold text-[#203653] sm:text-4xl">
									Peer-reviewed articles &amp; book chapters
								</h2>
								<p className="mt-3 text-sm text-[#596777]">
									Scholarly contributions in gender studies, maternal health, and decolonial
									methodologies.
								</p>
							</div>
							<span className="rounded-full border border-[#203653]/12 bg-white px-4 py-2 text-xs font-bold text-[#203653]">
								9 works
							</span>
						</div>

						<div className="space-y-4">
							{scholarlyWorks.map((work) => (
								<article
									key={work.title}
									className="group grid gap-4 rounded-2xl border border-[#203653]/8 bg-white p-5 shadow-[0_6px_22px_rgba(32,54,83,0.05)] transition hover:-translate-y-0.5 hover:border-[#d2a64a]/40 hover:shadow-[0_12px_30px_rgba(32,54,83,0.10)] sm:grid-cols-[3.25rem_1fr] sm:p-6">
									<div
										className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-[#edf2f1] text-[#203653] transition group-hover:bg-[#203653] group-hover:text-[#f0c96f]"
										aria-hidden="true">
										<PublicationIcon type={work.type} />
									</div>
									<div>
										<div className="mb-3 flex flex-wrap gap-2">
											<span className="rounded-full bg-[#edf2f1] px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-[#345477] uppercase">
												{work.type}
											</span>
											<span className="rounded-full border border-[#203653]/10 px-3 py-1.5 text-[0.68rem] font-bold text-[#596777]">
												{work.date}
											</span>
										</div>
										<h3 className="font-serif text-xl leading-snug font-semibold text-[#203653] sm:text-[1.35rem]">
											“{work.title}”
										</h3>
										<p className="mt-2 text-sm font-medium text-[#596777]">
											{work.authors}
										</p>
										<p className="mt-2 text-sm leading-7 text-[#596777]">
											{work.citation}
										</p>
									</div>
								</article>
							))}
						</div>
					</section>

					<section className="mt-16" aria-labelledby="public-heading">
						<div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#203653]/10 pb-5">
							<div>
								<p className="text-xs font-bold tracking-[0.16em] text-[#805d1c] uppercase">
									Beyond the academy
								</p>
								<h2
									id="public-heading"
									className="mt-2 font-serif text-3xl font-semibold text-[#203653] sm:text-4xl">
									Public scholarship &amp; digital essays
								</h2>
								<p className="mt-3 text-sm text-[#596777]">
									Accessible writing on gender-based violence, feminist parenting, pedagogical
									privilege, and human-rights advocacy.
								</p>
							</div>
							<span className="rounded-full bg-[#d2a64a] px-4 py-2 text-xs font-bold text-[#14263d]">
								5 online works
							</span>
						</div>

						<div className="grid gap-5 md:grid-cols-2">
							{publicWorks.map((work) => (
								<article
									key={work.title}
									className="group flex flex-col rounded-2xl border border-[#203653]/8 bg-white p-6 shadow-[0_8px_24px_rgba(32,54,83,0.07)] transition hover:-translate-y-1 hover:border-[#d2a64a]/40 hover:shadow-[0_16px_35px_rgba(32,54,83,0.12)]">
									<div className="flex flex-wrap gap-2">
										<span className="rounded-full bg-[#edf2f1] px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-[#345477] uppercase">
											{work.type}
										</span>
										<span className="rounded-full border border-[#203653]/10 px-3 py-1.5 text-[0.68rem] font-bold text-[#596777]">
											{work.date}
										</span>
									</div>
									<h3 className="mt-5 font-serif text-xl leading-snug font-semibold text-[#203653] sm:text-[1.35rem]">
										“{work.title}”
									</h3>
									<p className="mt-3 text-sm font-medium text-[#596777]">{work.authors}</p>
									<p className="mt-2 flex-1 text-sm leading-7 text-[#596777]">
										{work.publisher}
									</p>
									<a
										href={work.link}
										target="_blank"
										rel="noreferrer"
										className="mt-5 inline-flex items-center gap-2 self-start border-b border-[#203653]/20 pb-1 text-sm font-bold text-[#203653] transition group-hover:border-[#d2a64a] group-hover:text-[#805d1c]">
										{work.linkLabel} <span aria-hidden="true">↗</span>
									</a>
								</article>
							))}
						</div>
					</section>

					<section className="mt-16 overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#14263d_0%,#203653_62%,#277c7a_100%)] p-7 text-center text-white shadow-[0_20px_45px_rgba(20,38,61,0.18)] sm:p-10">
						<p className="text-xs font-bold tracking-[0.16em] text-[#f0c96f] uppercase">Complete bibliography</p>
						<h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
							Looking for full bibliographic details?
						</h2>
						<p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/72 sm:text-base">
							Access the complete, updated curriculum vitae for a full record of academic courses taught,
							conference presentations, awards, and advisory roles.
						</p>
						<a
							href="https://docs.google.com/document/d/1X0JhwEbv8cHkb0I58TmnPBc52tW5GTsY/edit?usp=sharing&ouid=112978066714034917840&rtpof=true&sd=true"
							target="_blank"
							rel="noreferrer"
							className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#d2a64a] px-6 py-3 text-sm font-bold text-[#14263d] transition hover:-translate-y-0.5 hover:bg-[#f0c96f]">
							View complete curriculum vitae{" "}
							<span aria-hidden="true" className="ml-2">
								↗
							</span>
						</a>
					</section>
				</div>
			</section>
		</main>
	);
}
