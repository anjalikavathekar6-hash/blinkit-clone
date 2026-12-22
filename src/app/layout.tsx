import type { Metadata, Viewport } from "next";
import { CartDrawer } from "@/components/cart-drawer";
import { ShoppingAssistant } from "@/components/chat";
import { Header } from "@/components/header";
import { LocationPicker } from "@/components/location-picker";
import { Providers } from "@/components/providers";
// @ts-expect-error Next.js handles global CSS imports at runtime.
import "./globals.css";

export const metadata: Metadata = {
  title: "Blinkit Clone - Groceries in minutes",
  description: "Browse groceries, search products, and build a demo cart in the Blinkit Clone.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f9d76",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <Providers initialLocation={null} aiEnabled={false} userEmail={null}>
          <Header />
          <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
          <footer className="mx-auto max-w-7xl px-4 pb-24 pt-10 text-xs text-zinc-500">
            Blinkit Clone is a local demo. Products, prices, and delivery are simulated.
          </footer>
          <CartDrawer />
          <LocationPicker />
          <ShoppingAssistant />
        </Providers>
      </body>
    </html>
  );
}
