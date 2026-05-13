import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Exam Manager",
    description: "Веб-додаток для обліку та організації інформації про екзамени",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="uk">
        <body>{children}</body>
        </html>
    );
}