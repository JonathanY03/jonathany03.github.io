import  "@/app/globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/shared/Header";
import Analytics from "@/components/shared/Analytics";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Jonathan Yu",
	description: "This is my personal website.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<head />
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased`} >
				<Analytics />
				<Header />
				<main className="pt-24">{children}</main>
			</body>
		</html>
	);
}
