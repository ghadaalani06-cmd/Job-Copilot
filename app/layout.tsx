import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Job Copilot — Your next move, made smarter", description: "Your AI-powered career workspace for finding jobs, tailoring applications, and preparing for interviews." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
