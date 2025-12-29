import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'OneGPT Downloads',
  description: 'Send one prompt to ChatGPT, Gemini, Claude, Perplexity, and Grok simultaneously',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased selection:bg-blue-500 selection:text-white">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
