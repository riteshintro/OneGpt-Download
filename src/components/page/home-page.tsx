'use client';

import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Bug, CheckCircle, Cpu, Download, Zap } from 'lucide-react';
import Link from 'next/link';

const downloads = [
  {
    version: '1.2.5',
    date: '2024-07-21',
    description: 'Latest stable release with performance improvements.',
    notes: [
      {
        icon: Zap,
        text: 'Improved startup time by 15%.',
      },
      {
        icon: Bug,
        text: 'Fixed a critical bug in the rendering engine.',
      },
      {
        icon: CheckCircle,
        text: 'Added support for new model integrations.',
      },
    ],
    link: '#',
  },
  {
    version: '1.2.4',
    date: '2024-06-15',
    description: 'Minor bug fixes and stability enhancements.',
    notes: [
      {
        icon: Bug,
        text: 'Resolved an issue with memory leaks on long sessions.',
      },
      {
        icon: CheckCircle,
        text: 'UI tweaks for better accessibility.',
      },
    ],
    link: '#',
  },
  {
    version: '1.2.0',
    date: '2024-05-01',
    description: 'Major feature update with a redesigned UI.',
    notes: [
      {
        icon: Zap,
        text: 'Introduced a brand new user interface.',
      },
      {
        icon: CheckCircle,
        text: 'Added project management capabilities.',
      },
    ],
    link: '#',
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ImageSlideshow />
        <DownloadList />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Cpu className="h-6 w-6 text-primary" />
            <span className="font-bold">OneGPT</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <Button asChild>
            <Link href="#downloads">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative h-[60vh] w-full md:h-[80vh]">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          poster="https://picsum.photos/seed/onegpt-vid-poster/1920/1080"
          data-ai-hint="abstract animation"
        >
          <source src="https://cdn.pixabay.com/video/2024/05/27/211932_large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Welcome to OneGPT
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
          The next generation of AI-powered development tools, right on your desktop.
        </p>
        <Button size="lg" className="mt-8" asChild>
          <Link href="#downloads">Get Started</Link>
        </Button>
      </div>
    </section>
  );
}

function ImageSlideshow() {
  const screenshots = PlaceHolderImages.filter(img => img.id.startsWith('screenshot'));
  return (
    <section className="w-full bg-secondary py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            Explore the Features
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A glimpse into the powerful and intuitive interface of OneGPT.
          </p>
        </div>
        <div className="mx-auto max-w-6xl pt-12">
          <Carousel
            opts={{ align: 'start', loop: true }}
            className="w-full"
          >
            <CarouselContent>
              {screenshots.map((image) => (
                <CarouselItem key={image.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <div className="aspect-video overflow-hidden rounded-lg border">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        width={1200}
                        height={800}
                        data-ai-hint={image.imageHint}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}

function DownloadList() {
  return (
    <section id="downloads" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            Downloads & Release Notes
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Download the latest version of OneGPT for Windows and see what's new.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-lg border bg-card text-card-foreground">
            <Accordion type="single" collapsible className="w-full">
              {downloads.map((download, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <div className="flex items-center p-4">
                    <div className="flex-1">
                      <div className="font-semibold">Version {download.version}</div>
                      <div className="text-sm text-muted-foreground">Released on {download.date}</div>
                    </div>
                    <Button asChild className="mx-4">
                      <a href={download.link} download>
                        <Download className="mr-2 h-4 w-4" />
                        Download .exe
                      </a>
                    </Button>
                    <AccordionTrigger className="w-auto p-2" />
                  </div>
                  <AccordionContent className="px-4 pb-4">
                    <div className="border-t pt-4">
                        <p className="mb-4 text-muted-foreground">{download.description}</p>
                        <h4 className="mb-2 font-semibold">Release Notes:</h4>
                        <ul className="space-y-2">
                            {download.notes.map((note, noteIndex) => (
                                <li key={noteIndex} className="flex items-start">
                                    <note.icon className="mr-2 mt-1 h-4 w-4 shrink-0 text-primary" />
                                    <span>{note.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex h-16 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} OneGPT. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
