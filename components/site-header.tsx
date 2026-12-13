"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
	{ label: "Home", href: "/" },
	{ label: "Research", href: "/research" },
	{ label: "Publications", href: "/publications" },
	{ label: "Community", href: "/community-engagement" },
	{ label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
	const pathname = usePathname();

	const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

	return (
		<header className="sticky top-0 z-50 border-b border-[#d2a64a]/35 bg-[#14263d]/95 text-white shadow-[0_8px_26px_rgba(20,38,61,0.16)] backdrop-blur-xl">
			<div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
				<Link href="/" className="group inline-flex items-center gap-3" aria-label="Dr. Esther Ajayi-Lowo home">
					<span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#f0c96f]/55 bg-white/[0.07] font-serif text-sm font-bold tracking-wide text-[#f0c96f] transition group-hover:bg-[#d2a64a] group-hover:text-[#14263d]">
						EA
					</span>
					<span className="font-serif text-base font-semibold tracking-[-0.02em] sm:text-lg">
						Dr. Esther O. Ajayi-Lowo
					</span>
				</Link>

				<nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
					{navigation.map((item) => (
						<Link
							key={item.label}
							href={item.href}
							aria-current={isActive(item.href) ? "page" : undefined}
							className={`relative py-2 text-sm font-medium transition hover:text-[#f0c96f] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0c96f] ${isActive(item.href) ? "text-[#f0c96f] after:absolute after:right-0 after:-bottom-1 after:left-0 after:h-0.5 after:rounded-full after:bg-[#d2a64a]" : "text-white/80"}`}>
							{item.label}
						</Link>
					))}
				</nav>

				<details className="group relative md:hidden">
					<summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-white/20 text-white transition hover:border-[#f0c96f] hover:text-[#f0c96f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0c96f] [&::-webkit-details-marker]:hidden">
						<span className="sr-only">Toggle navigation menu</span>
						<svg
							className="h-5 w-5 group-open:hidden"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
							aria-hidden="true">
							<path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
						</svg>
						<svg
							className="hidden h-5 w-5 group-open:block"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
							aria-hidden="true">
							<path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
						</svg>
					</summary>
					<nav
						aria-label="Mobile navigation"
						className="absolute top-[calc(100%+0.9rem)] right-0 w-64 rounded-2xl border border-white/10 bg-[#14263d] p-2 shadow-2xl">
						{navigation.map((item) => (
							<Link
								key={item.label}
								href={item.href}
								aria-current={isActive(item.href) ? "page" : undefined}
								className={`block rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-white/10 hover:text-[#f0c96f] ${isActive(item.href) ? "bg-white/[0.07] text-[#f0c96f]" : "text-white/85"}`}>
								{item.label}
							</Link>
						))}
					</nav>
				</details>
			</div>
		</header>
	);
}
