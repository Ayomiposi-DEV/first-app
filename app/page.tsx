import Image from "next/image";
import Link from "next/link";

const galleryImages = [
	{ src: "/images/gallery1.jpeg", alt: "Dr. Esther at a community gathering" },
	{ src: "/images/gallery2.jpeg", alt: "Dr. Esther in an academic setting" },
	{ src: "/images/gallery3.jpeg", alt: "Dr. Esther leading a conversation" },
	{ src: "/images/gallery4.jpeg", alt: "Dr. Esther speaking at an event" },
	{ src: "/images/gallery5.jpeg", alt: "Dr. Esther with community members" },
];

const education = [
	{ title: "Ph.D. & M.A. in Multicultural WGS", institution: "Texas Woman’s University, USA", accent: "border-[#203653]" },
	{ title: "Master’s in International Law & Diplomacy", institution: "University of Lagos, Nigeria", accent: "border-[#d2a64a]" },
	{ title: "International Certificates", institution: "United Nations University, Tokyo, Japan", accent: "border-[#d2a64a]" },
	{ title: "B.A., Philosophy · Summa Cum Laude", institution: "Obafemi Awolowo University, Nigeria", accent: "border-[#203653]" },
];

const impact = [
	{ value: "14+", label: "Publications & essays" },
	{ value: "SSRC", label: "& AAUW fellow" },
	{ value: "Doula", label: "Full-spectrum birthwork" },
	{ value: "TCU", label: "Scholar · activist · teacher" },
];

export default function HomePage() {
	return (
		<main className="flex flex-1 flex-col">
			<section className="relative isolate flex flex-1 items-center overflow-hidden bg-[#14263d] px-6 py-20 text-white sm:px-10 lg:px-12 lg:py-28">
				<div
					aria-hidden="true"
					className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_16%,rgba(39,124,122,0.42),transparent_35%),radial-gradient(ellipse_at_8%_90%,rgba(210,166,74,0.16),transparent_34%),linear-gradient(135deg,#14263d_0%,#203653_58%,#183b50_100%)]"
				/>
				<div
					aria-hidden="true"
					className="absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,0.42)_0.7px,transparent_0.7px)] [background-size:22px_22px]"
				/>
				<div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:gap-20">
					<div className="max-w-3xl">
						<p className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-white/90 uppercase sm:text-sm">
							<span className="h-2 w-2 rounded-full bg-[#d2a64a] shadow-[0_0_14px_rgba(210,166,74,0.8)]" />
							Assistant Professor · Texas Christian University
						</p>
						<h1 className="font-serif text-5xl leading-[1.08] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
							Dr. Esther
							<br />
							<span className="text-[#f0c96f]">Oluwashina</span>
							<br />
							Ajayi-Lowo<span className="text-[#d2a64a]">.</span>
						</h1>
						<p className="mt-6 text-lg font-medium text-[#f0c96f] sm:text-xl">
							Global scholar · activist · teacher · doula
						</p>
						<p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
							Exploring African Indigenous birthing epistemologies, transnational feminism, Black maternal
							health, and the possibilities of global reproductive justice.
						</p>
						<div className="mt-9 flex flex-wrap items-center gap-4">
							<Link
								href="/research"
								className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#d2a64a] px-6 py-3 text-sm font-bold text-[#14263d] transition hover:-translate-y-0.5 hover:bg-[#e5bd68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
								Explore research{" "}
								<span aria-hidden="true" className="ml-2">
									↗
								</span>
							</Link>
							<Link
								href="/contact"
								className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#f0c96f] hover:text-[#f0c96f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
								Get in touch{" "}
								<span aria-hidden="true" className="ml-2">
									→
								</span>
							</Link>
							<a
								href="https://drive.google.com/file/d/1KWQlZFyyQTVB3JsP_IVtESdTwYpEVcwn/view?usp=sharing"
								target="_blank"
								rel="noreferrer"
								className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-[#f0c96f] hover:text-[#f0c96f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
								Curriculum vitae{" "}
								<span aria-hidden="true" className="ml-2">
									↗
								</span>
							</a>
						</div>
					</div>

					<div className="flex flex-col gap-6 lg:justify-self-end">
						<div className="flex flex-wrap gap-2 border-t border-white/15 pt-5 text-xs text-white/80 sm:text-sm">
							<span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-2">
								TCU Faculty · Sociology &amp; Anthropology
							</span>
							<span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-2">
								SSRC-IDRF · AAUW-IF · P.E.O-IPS
							</span>
							<span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-2">
								Forthcoming: <em>Decolonizing Childbirth</em>
							</span>
						</div>
						<aside className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-2 shadow-[0_28px_80px_rgba(5,18,32,0.35)]">
							<div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#203653]">
								<Image
									src="/images/hero-image-prof-esther.jpeg"
									alt="Portrait of Dr. Esther Oluwashina Ajayi-Lowo"
									fill
									priority
									sizes="(max-width: 1024px) 90vw, 38vw"
									className="object-cover object-top"
								/>
								<div
									aria-hidden="true"
									className="absolute inset-0 bg-gradient-to-t from-[#14263d]/85 via-transparent to-[#14263d]/10"
								/>
								<span className="absolute top-5 right-5 rounded-full border border-white/40 bg-[#f0c96f] px-4 py-2 text-xs font-bold tracking-wide text-[#14263d] shadow-lg">
									Scholar &amp; Doula
								</span>
								<div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/20 bg-[#14263d]/85 p-4 text-white backdrop-blur-md sm:p-5">
									<p className="text-[0.65rem] font-semibold tracking-[0.16em] text-white/60 uppercase">
										Global advocacy
									</p>
									<p className="mt-1 font-serif text-xl font-semibold sm:text-2xl">
										Reproductive justice
									</p>
								</div>
							</div>
						</aside>
					</div>
				</div>
			</section>

			<section id="gallery" className="bg-[#f7f6f2] px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
				<div className="mx-auto max-w-7xl">
					<div className="mb-9 text-center sm:mb-12">
						<p className="text-xs font-bold tracking-[0.18em] text-[#805d1c] uppercase">
							Moments &amp; milestones
						</p>
						<h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#203653] sm:text-4xl">
							A life in community
						</h2>
						<div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#203653] to-[#d2a64a]" />
					</div>
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
						{galleryImages.map((image) => (
							<figure
								key={image.src}
								className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#d9e3e6] shadow-[0_10px_28px_rgba(32,54,83,0.1)]">
								<Image
									src={image.src}
									alt={image.alt}
									fill
									sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
									className="object-cover transition duration-500 group-hover:scale-105"
								/>
								<div
									aria-hidden="true"
									className="absolute inset-0 bg-gradient-to-t from-[#14263d]/45 to-transparent opacity-70 transition group-hover:opacity-100"
								/>
							</figure>
						))}
					</div>
				</div>
			</section>

			<section id="education" className="bg-white px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
				<div className="mx-auto max-w-7xl">
					<div className="mb-9 text-center sm:mb-12">
						<p className="text-xs font-bold tracking-[0.18em] text-[#805d1c] uppercase">Academic foundation</p>
						<h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#203653] sm:text-4xl">
							Education &amp; diplomas
						</h2>
						<p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#596777] sm:text-base">
							Multidisciplinary training across multicultural gender studies, philosophy, international law,
							and United Nations systems.
						</p>
					</div>
					<div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
						{education.map((item) => (
							<article
								key={item.title}
								className={`rounded-2xl border border-[#e5e9e9] border-l-4 ${item.accent} bg-[#f7f6f2]/70 p-5 transition hover:-translate-y-1 hover:shadow-lg sm:p-6`}>
								<h3 className="font-semibold text-[#203653]">{item.title}</h3>
								<p className="mt-2 text-sm text-[#596777]">{item.institution}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section id="impact" className="bg-[#edf2f1] px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
				<div className="mx-auto max-w-7xl">
					<div className="mb-9 text-center sm:mb-12">
						<p className="text-xs font-bold tracking-[0.18em] text-[#805d1c] uppercase">Selected highlights</p>
						<h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#203653] sm:text-4xl">
							Impact &amp; recognition
						</h2>
					</div>
					<div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
						{impact.map((item) => (
							<div
								key={item.value}
								className="flex min-h-36 flex-col items-center justify-center rounded-2xl border border-white/70 bg-gradient-to-br from-[#203653] to-[#277c7a] p-5 text-center text-white shadow-[0_12px_30px_rgba(32,54,83,0.12)] transition hover:-translate-y-1 hover:shadow-xl sm:min-h-40 sm:p-6">
								<p className="font-serif text-3xl font-semibold text-[#f0c96f] sm:text-4xl">
									{item.value}
								</p>
								<p className="mt-2 text-xs leading-5 text-white/85 sm:text-sm">{item.label}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
