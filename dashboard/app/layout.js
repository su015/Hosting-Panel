import "./globals.css";

export const metadata = {
  title: "DeltaX Panel | Multi-Node Hosting",
  description: "Automated game server hosting and management panel.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="app-container">
          {children}
        </main>
      </body>
    </html>
  );
}
