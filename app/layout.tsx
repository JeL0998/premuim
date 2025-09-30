import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Azure Cove — Premium",
  description: "Premium beach resort advert site.",
  openGraph: { title: "Azure Cove — Premium", description: "Premium beach resort advert site." }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
