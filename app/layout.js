import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/header";
import { Toaster } from "sonner";

import { ClerkProvider } from "@clerk/nextjs";
import { ConvexClientProvider } from "../components/convex-client-provider";

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Splitz",
  description: "The smartest and best way to split expense with anyone.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className}`}
      >
        <ClerkProvider>
            <ConvexClientProvider>
              <Header />
              <main className="min-h-screen pl-6 pr-6">
                {children}
                <Toaster richColors />  
              </main>
            </ConvexClientProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
