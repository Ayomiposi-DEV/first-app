import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Dr. Esther Oluwashina Ajayi-Lowo | Scholar, Activist & Teacher",
	description:
		"The academic home of Dr. Esther Oluwashina Ajayi-Lowo, whose work advances African Indigenous birthing epistemologies and reproductive justice.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
			<body className="flex min-h-full flex-col">
				<SiteHeader />
				{children}
				<SiteFooter />
			</body>
		</html>
	);
}
