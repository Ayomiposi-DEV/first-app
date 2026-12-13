import Link from "next/link";

const navigation = [
	{ label: "Home", href: "/" },
	{ label: "Research", href: "/research" },
	{ label: "Publications", href: "/publications" },
	{ label: "Community", href: "/community-engagement" },
	{ label: "Contact", href: "/contact" },
];

const resources = [
	{ label: "Curriculum vitae", href: "https://drive.google.com/file/d/1KWQlZFyyQTVB3JsP_IVtESdTwYpEVcwn/view?usp=sharing" },
	{ label: "TWU Repository", href: "https://twu-ir.tdl.org/handle/11274/12696" },
	{ label: "Medium Articles", href: "https://medium.com/@estarjayi" },
];

export default function SiteFooter() {
	return (
		<footer className="border-t-[3px] border-[#d2a64a] bg-[linear-gradient(135deg,#14263d_0%,#203653_100%)] px-6 pt-14 pb-6 text-white sm:px-10">
			<div className="mx-auto max-w-7xl">
				<div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.9fr_1fr] lg:gap-12">
					<div>
						<Link href="/" className="font-serif text-xl font-semibold tracking-[-0.02em] hover:text-[#f0c96f]">
							Dr. Esther O. Ajayi-Lowo
						</Link>
						<p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
							Assistant Professor of Women and Gender Studies at Texas Christian University.
							Scholar-activist advancing African Indigenous birthing epistemologies, healthcare equity, and
							reproductive justice.
						</p>
					</div>

					<div>
						<h2 className="mb-4 text-xs font-bold tracking-[0.16em] text-[#f0c96f] uppercase">Explore</h2>
						<ul className="space-y-2.5">
							{navigation.map((item) => (
								<li key={item.label}>
									<Link
										href={item.href}
										className="text-sm text-white/70 transition hover:text-white">
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h2 className="mb-4 text-xs font-bold tracking-[0.16em] text-[#f0c96f] uppercase">Resources</h2>
						<ul className="space-y-2.5">
							{resources.map((item) => (
								<li key={item.label}>
									<a
										href={item.href}
										target="_blank"
										rel="noreferrer"
										className="text-sm text-white/70 transition hover:text-white">
										{item.label}{" "}
										<span aria-hidden="true" className="text-[#d2a64a]">
											↗
										</span>
									</a>
								</li>
							))}
							<li>
								<a
									href="mailto:e.ajayi-lowo@tcu.edu"
									className="text-sm text-white/70 transition hover:text-white">
									Email Dr. Ajayi-Lowo
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h2 className="mb-4 text-xs font-bold tracking-[0.16em] text-[#f0c96f] uppercase">Connect</h2>
						<p className="mb-4 text-sm leading-6 text-white/65">Research, talks, and birthwork advocacy.</p>
						<div className="flex flex-wrap gap-2">
							<a
								href="https://www.linkedin.com/in/esther-shina-ajayi-lowo-phd"
								target="_blank"
								rel="noreferrer"
								aria-label="LinkedIn profile"
								className="rounded-full border border-white/20 px-3 py-2 text-xs font-semibold text-white/80 transition hover:border-[#f0c96f] hover:text-[#f0c96f]">
								LinkedIn
							</a>
							<a
								href="https://www.instagram.com/estarjayi/"
								target="_blank"
								rel="noreferrer"
								aria-label="Instagram profile"
								className="rounded-full border border-white/20 px-3 py-2 text-xs font-semibold text-white/80 transition hover:border-[#f0c96f] hover:text-[#f0c96f]">
								Instagram
							</a>
							<a
								href="https://x.com/ajayilowo"
								target="_blank"
								rel="noreferrer"
								aria-label="X profile"
								className="rounded-full border border-white/20 px-3 py-2 text-xs font-semibold text-white/80 transition hover:border-[#f0c96f] hover:text-[#f0c96f]">
								X
							</a>
						</div>
					</div>
				</div>

				<div className="border-t border-white/10 pt-5 text-center text-xs text-white/50">
					<p>© {new Date().getFullYear()} Dr. Esther Oluwashina Ajayi-Lowo, PhD. All rights reserved.</p>
				</div>
			</div>
		</footer>
	);
}
