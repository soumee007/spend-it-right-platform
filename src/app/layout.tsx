import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spend It Right — AI Campaign Intelligence",
  description: "An AI-native creator campaign planning and budget optimization platform.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
