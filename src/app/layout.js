import "./globals.css";
export const metadata = {
    title: "Quiz App",
    description: "A simple Next.js quiz app",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body>{children}</body>
        </html>
    );
}
