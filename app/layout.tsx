import './style.css';

export const metadata = {
  title: "Anthony Torres",
  description: "Software Engineering Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* The metadata export automatically handles your title and favicon */}
      <body>{children}</body>
    </html>
  );
}