'use client';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Sun, 
  Moon, 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpRight, 
  Twitter, 
  Github, 
  Linkedin, 
  Mail,
  Download,
  Monitor,
  Calendar,
  Check,
  Terminal,
  Heart,
  Video
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const NavBar = ({ isDark, toggleTheme }) => (
  <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-300">
    <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
      <a href="#" className="flex items-center space-x-2 rtl:space-x-reverse">
        <Image src="/icon.ico" alt="OneGPT Logo" width={40} height={40}  />
        <span className="self-center text-2xl font-semibold whitespace-nowrap text-slate-900 dark:text-white tracking-tight">OneGPT</span>
      </a>
      <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-700"
          aria-label="Toggle Dark Mode"
        >
          {isDark ? (
            <Sun className="text-gray-400 hover:text-yellow-400 transition-colors" size={24} />
          ) : (
            <Moon className="text-gray-600 hover:text-purple-600 transition-colors" size={24} />
          )}
        </button>
        <a href="/OneGPT Setup 0.2.5.exe" download>
          <button type="button" className="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 transition-all shadow-lg shadow-blue-500/30 flex items-center gap-2">
            <Download size={18} />
            Download
          </button>
        </a>
      </div>
    </div>
  </nav>
);

const HeroVideo = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    // Autoplay on mount
    const video = videoRef.current;
    if(video) {
      video.play().then(() => {
        setIsPlaying(true);
      }).catch(error => {
        console.error("Autoplay was prevented:", error);
        setIsPlaying(false);
      });
    }
  }, []);

  return (
    <section className="pt-32 pb-16 px-4 mx-auto max-w-screen-xl text-center lg:pt-40 lg:px-12">
      <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-slate-900 md:text-5xl lg:text-6xl dark:text-white animate-slide-up">
        One Prompt, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">All The Best AI.</span>
      </h1>
      <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-400 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        Stop switching tabs. Send your prompt to ChatGPT, Gemini, Claude, and more, all at once. Get the best possible answer, every single time.
      </p>
      
      {/* Video Container */}
      <div className="relative mt-12 mx-auto w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl shadow-blue-500/20 border border-gray-200 dark:border-gray-700 group animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div className="aspect-video relative bg-black">
          <video 
            ref={videoRef}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            poster="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
            playsInline
            loop
            muted
            onClick={togglePlay}
          >
            <source src="/OneGPT_App_Demo_Video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          
          {/* Play Button Overlay */}
          {!isPlaying && (
            <div 
              className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer group-hover:bg-black/10 transition-all z-10"
              onClick={togglePlay}
            >
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 transition-transform transform group-hover:scale-110">
                <Play className="text-white ml-1" size={40} />
              </div>
            </div>
          )}
          
          {/* Controls Bar Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-between items-center z-20">
            <span className="text-white text-sm font-medium">OneGPT Demo</span>
            <button onClick={togglePlay} className="text-white hover:text-blue-400 focus:outline-none">
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const ImageSlider = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const slides = [
    {
      title: "Multi-AI Engine",
      desc: "Harness the power of leading AI models simultaneously for unparalleled results.",
      img: {
        imageUrl: "/multi-ai.png",
        imageHint: "multiple logos technology"
      }
    },
    {
      title: "Side-by-Side Comparison",
      desc: "Instantly compare responses from different AIs to pick the perfect one.",
      img: {
        imageUrl: "/side-by-side.png",
        imageHint: "comparison chart"
      }
    },
    {
      title: "Streamlined Workflow",
      desc: "Save time with a unified interface for all your favorite AI tools.",
      img: {
        imageUrl: "/workflow.png",
        imageHint: "flow chart"
      }
    },
    {
      title: "Unified History",
      desc: "Keep all your conversations in one place, organized and easily searchable.",
      img: {
        imageUrl: "/history.png",
        imageHint: "archive list"
      }
    },
    {
      title: "Customizable Experience",
      desc: "Tailor OneGPT to your needs by selecting your preferred AI providers.",
      img: {
        imageUrl: "/custom.png",
        imageHint: "settings screen"
      }
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350; // Width of card + margin
      const currentScroll = scrollContainerRef.current.scrollLeft;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-16 bg-gray-50 dark:bg-slate-900/50 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Unleash Your Full Potential</h2>
            <p className="text-gray-500 dark:text-gray-400">OneGPT combines the best AI features into one powerful app.</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className="p-2 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-white focus:outline-none"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-2 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-white focus:outline-none"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Slider Container */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 pb-8 no-scrollbar snap-x snap-mandatory"
        >
          {slides.map((slide, index) => (
            <div 
              key={index} 
              className="min-w-[300px] md:min-w-[350px] bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 hover:transform hover:-translate-y-1 transition-all duration-300 snap-center flex-shrink-0"
            >
              <div className="h-48 overflow-hidden relative">
                <Image 
                  src={slide.img.imageUrl} 
                  alt={slide.title} 
                  width={350}
                  height={192}
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  data-ai-hint={slide.img.imageHint}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white flex items-center gap-2">
                  {slide.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {slide.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SecondVideo = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const handleEnded = () => setIsPlaying(false);
      video.addEventListener('ended', handleEnded);
      return () => {
        video.removeEventListener('ended', handleEnded);
      };
    }
  }, []);

  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-screen-xl mx-auto px-4 text-center">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-3">
            <Video className="text-blue-600 dark:text-blue-400" />
            See It in Action
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Watch a quick walkthrough of how OneGPT streamlines your creative process.
          </p>
        </div>
        
        <div className="relative mx-auto w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl shadow-purple-500/20 border border-gray-200 dark:border-gray-700 group">
          <div className="aspect-video relative bg-black">
            <video 
              ref={videoRef}
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1579546929518-9e396f3a8034?q=80&w=2564&auto=format&fit=crop"
              playsInline
              muted
              onClick={togglePlay}
            >
              {/* Replace with your second video source */}
              <source src="/OneGPT_App_Demo_Video_2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {!isPlaying && (
              <div 
                className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer group-hover:bg-black/20 transition-all z-10"
                onClick={togglePlay}
              >
                <div className="w-24 h-24 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center border-2 border-white/50 transition-transform transform group-hover:scale-110 shadow-lg">
                  <Play className="text-white ml-2" size={50} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const DownloadSection = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-slate-900/50 border-t border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            AI, Unchained. Get OneGPT Everywhere.
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Experience the full power of multi-model AI with our native desktop app.
          </p>
        </div>

        <div className="flex justify-center max-w-4xl mx-auto">
          {/* Desktop Card */}
          <div className="w-full max-w-lg bg-white dark:bg-slate-800/80 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 flex flex-col items-center text-center hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 group">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Monitor className="text-blue-600 dark:text-blue-400" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">OneGPT for Desktop</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              Blazing-fast native performance for macOS, Windows, and Linux.
            </p>
            <a href="/OneGPT Setup 0.2.5.exe" download className="w-full">
              <button className="flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity w-full justify-center">
                <Download size={20} />
                Download for Desktop
              </button>
            </a>
            <div className="mt-4 flex gap-4 text-sm text-gray-500 dark:text-gray-500">
              <span>macOS</span>
              <span>•</span>
              <span>Windows 11</span>
              <span>•</span>
              <span>Linux</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ReleaseNotes = () => {
  const updates = [
    {
      version: "v1.0.0",
      date: "Jan 15, 2025",
      type: "Major Release",
      features: [
        "Redesigned user interface with customizable layouts",
        "Introduced 'AI Agents' for autonomous task handling",
        "Offline Mode: Access key models and history without an internet connection",
        "Native OS integrations for system-wide prompting (e.g., Spotlight for AI)"
      ]
    },
    {
      version: "v1.0.0",
      date: "Dec 05, 2024",
      type: "Patch",
      features: [
        "Enhanced security with end-to-end encryption for all models",
        "Improved startup time by 30% on all platforms"
      ]
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <Terminal className="text-blue-600 dark:text-blue-400" />
              What's New in OneGPT
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              We're always shipping improvements. Here's the latest.
            </p>
          </div>
          {/* <button className="text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-2">
            View full changelog <ArrowUpRight size={16} />
          </button> */}
        </div>

        <div className="space-y-8 max-w-3xl">
          {updates.map((update, idx) => (
            <div key={idx} className="relative pl-8 border-l-2 border-gray-200 dark:border-gray-700 pb-8 last:pb-0 last:border-0">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-white dark:border-slate-900 box-content"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold px-2 py-1 rounded">
                  {update.version}
                </span>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Calendar size={14} />
                  {update.date}
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {update.type}
                </span>
              </div>

              <ul className="space-y-2">
                {update.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-slate-600 dark:text-gray-300">
                    <Check size={18} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-gray-800 py-12 transition-colors duration-300">
    <div className="max-w-screen-xl mx-auto px-4 text-center">
      <div className="flex justify-center items-center gap-2 mb-6 text-2xl font-bold text-slate-900 dark:text-white">
        <Image src="/icon.ico" alt="OneGPT Logo" width={32} height={32} />
        OneGPT
      </div>
      <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-lg mx-auto">
        One Prompt. All AIs. The ultimate tool for creators and developers.
      </p>
      <div className="flex justify-center gap-6 mb-8">
        {[Twitter, Github, Linkedin, Mail].map((IconComponent, idx) => (
          <a key={idx} href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
            <IconComponent size={24} />
          </a>
        ))}
      </div>
      <div className="text-sm text-gray-500 sm:text-center dark:text-gray-400 flex items-center justify-center gap-1.5">
        Developed with <Heart className="w-4 h-4 text-red-500" /> by Ritesh Maurya.
      </div>
    </div>
  </footer>
);

export default function HomePage() {
  const [isDark, setIsDark] = useState(true);

  // Initialize theme based on preference or system settings
  useEffect(() => {
    // Check local storage or system preference could go here
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className={`min-h-screen flex flex-col bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300`}>
      {/* Inject custom styles for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
        }
      `}</style>
      
      <NavBar isDark={isDark} toggleTheme={toggleTheme} />
      <main className="flex-grow">
        <HeroVideo />
        <ImageSlider />
        <SecondVideo />
        <DownloadSection />
        <ReleaseNotes />
      </main>
      <Footer />
    </div>
  );
}
