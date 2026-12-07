import type { Metadata } from "next";
import "./style.css";

export const metadata: Metadata = {
  title: "Anthony Torres | Software Engineering Portfolio",
  description: "Projects and engineering experience from Anthony Torres, a software engineering student at the University of Puerto Rico at Mayagüez.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
