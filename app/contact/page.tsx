import type { Metadata } from "next";
import { BadgeCheck, Check, GraduationCap, HeartHandshake, Mail, Mic2, Scale } from "lucide-react";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
	title: "Contact & Inquiries | Dr. Esther Oluwashina Ajayi-Lowo",
	description:
		"Contact Dr. Esther Oluwashina Ajayi-Lowo for academic collaborations, speaking invitations, research inquiries, and birthwork advocacy.",
};

const availability = [
	{ label: "Keynote lectures & university seminars", icon: Mic2 },
	{ label: "Decolonial gender & maternal health research", icon: Scale },
	{ label: "Full-spectrum doula consultations & birthwork mentoring", icon: HeartHandshake },
	{ label: "Curriculum development in transnational WGS", icon: GraduationCap },
];

export default function ContactPage() {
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
					<p className="mb-5 text-xs font-bold tracking-[0.18em] text-[#f0c96f] uppercase">Collaborate &amp; inquire</p>
					<h1 className="max-w-5xl font-serif text-4xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-6xl">
						Get in touch &amp; consultations
					</h1>
					<p className="mt-6 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">
						Academic collaborations, speaking invitations, research inquiries, and birthwork advocacy.
					</p>
				</div>
			</section>

			<section className="bg-[#f7f6f2] px-6 py-14 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
				<div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10">
					<aside className="space-y-5">
						<article className="rounded-2xl border border-[#203653]/8 bg-white p-6 shadow-[0_8px_24px_rgba(32,54,83,0.07)] sm:p-8">
							<div className="inline-flex items-center gap-2 rounded-full bg-[#edf2f1] px-3 py-2 text-[0.68rem] font-bold tracking-[0.12em] text-[#203653] uppercase">
								<BadgeCheck className="h-4 w-4 text-[#805d1c]" aria-hidden="true" />
								Direct coordinates
							</div>
							<div className="mt-7 flex gap-4 border-b border-[#e5e9e9] pb-6">
								<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf2f1] text-[#203653]">
									<Mail className="h-5 w-5" aria-hidden="true" />
								</div>
								<div className="min-w-0">
									<p className="text-xs font-bold tracking-[0.1em] text-[#805d1c] uppercase">
										Email
									</p>
									<a
										href="mailto:e.ajayi-lowo@tcu.edu"
										className="mt-1 block break-all text-sm font-semibold text-[#203653] transition hover:text-[#277c7a] sm:text-base">
										e.ajayi-lowo@tcu.edu
									</a>
								</div>
							</div>
							<div className="pt-6">
								<p className="text-xs font-bold tracking-[0.1em] text-[#805d1c] uppercase">
									Academic affiliation
								</p>
								<p className="mt-2 text-sm leading-7 text-[#596777]">
									Texas Christian University
									<br />
									Department of Sociology &amp; Anthropology
								</p>
							</div>
						</article>

						<article className="rounded-2xl border border-[#203653]/8 border-l-4 border-l-[#d2a64a] bg-white p-6 shadow-[0_8px_24px_rgba(32,54,83,0.07)] sm:p-8">
							<h2 className="font-serif text-xl font-semibold text-[#203653]">Available for</h2>
							<ul className="mt-5 space-y-4">
								{availability.map((item) => {
									const Icon = item.icon;
									return (
										<li
											key={item.label}
											className="flex gap-3 text-sm leading-6 text-[#596777]">
											<span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#edf2f1] text-[#805d1c]">
												<Icon className="h-3.5 w-3.5" aria-hidden="true" />
											</span>
											{item.label}
										</li>
									);
								})}
							</ul>
						</article>
					</aside>

					<article className="rounded-2xl border border-[#203653]/8 bg-white p-6 shadow-[0_12px_35px_rgba(32,54,83,0.08)] sm:p-8 lg:p-10">
						<div className="mb-7 border-b border-[#e5e9e9] pb-6">
							<div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#805d1c] uppercase">
								<Check className="h-4 w-4" aria-hidden="true" />
								Direct message
							</div>
							<h2 className="font-serif text-3xl font-semibold text-[#203653]">Send a message</h2>
							<p className="mt-3 text-sm leading-7 text-[#596777]">
								Fill out the form below. Dr. Esther will respond at her earliest opportunity.
							</p>
						</div>
						<ContactForm />
					</article>
				</div>
			</section>
		</main>
	);
}
