import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'OneGPT Downloads',
  description: 'Download the latest version of OneGPT.',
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
