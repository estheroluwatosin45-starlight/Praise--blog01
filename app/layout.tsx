import type {Metadata} from 'next';
import './globals.css';
import { Geist, Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({
  subsets:['latin'],
  variable:'--font-geist'
});

const inter = Inter({
  subsets:['latin'],
  variable:'--font-inter'
});

export const metadata: Metadata = {
  title: 'VERITAS | The Future of Digital Knowledge',
  description: 'Empowering the world through truthful knowledge, thoughtful ideas, and meaningful innovation.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning className={cn(geist.variable, inter.variable)}>
      <body className="font-sans bg-background text-foreground antialiased min-h-screen selection:bg-primary/20 selection:text-primary" suppressHydrationWarning>
        <div className="relative flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
