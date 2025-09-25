"use client"

import type React from "react"

import Image from "next/image"
import { useState, useEffect, useRef } from "react"

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVideoPlaying, setIsVideoPlaying] = useState(true)
  const [photoGallerySlide, setPhotoGallerySlide] = useState(0)
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolling, setIsScrolling] = useState(false)
  const [scrollTimeout, setScrollTimeout] = useState<NodeJS.Timeout | null>(null)
  const [autoScroll, setAutoScroll] = useState(true)
  const [isSwipeTransitioning, setIsSwipeTransitioning] = useState(false)
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [showPlayPrompt, setShowPlayPrompt] = useState(false)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const videoRef = useRef<HTMLVideoElement>(null)

  const photoGalleryItems = [
    { src: "/images/gallery1.jpeg", title: "comfort", gradient: "from-blue-400 to-blue-600" },
    { src: "/images/gallery2.jpeg", title: "street", gradient: "from-yellow-400 to-yellow-600" },
    { src: "/images/gallery3.jpeg", title: "living", gradient: "from-blue-400 to-yellow-400" },
    { src: "/images/gallery4.jpeg", title: "bathroom", gradient: "from-blue-500 to-yellow-500" },
    { src: "/images/gallery5.jpeg", title: "exterior", gradient: "from-yellow-500 to-blue-500" },
    { src: "/images/gallery7.jpeg", title: "bedroom", gradient: "from-blue-500 to-blue-700" },
    { src: "/images/gallery8.jpeg", title: "terrace", gradient: "from-yellow-500 to-yellow-700" },
    { src: "/images/gallery9.jpeg", title: "entrance", gradient: "from-blue-400 to-blue-500" },
    { src: "/images/gallery10.jpeg", title: "dining", gradient: "from-yellow-400 to-blue-400" },
  ]

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)
    return () => clearTimeout(loadingTimer)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroLoaded(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true)

      if (scrollTimeout) {
        clearTimeout(scrollTimeout)
      }

      const newTimeout = setTimeout(() => {
        setIsScrolling(false)
      }, 150) // Reduced timeout for better performance

      setScrollTimeout(newTimeout)
    }

    // Use passive listener for better performance
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollTimeout) {
        clearTimeout(scrollTimeout)
      }
    }
  }, [scrollTimeout])

  useEffect(() => {
    // Try to play video after component mounts
    const timer = setTimeout(() => {
      handleVideoPlay();
    }, 1000);

    return () => clearTimeout(timer);
  }, [])

  useEffect(() => {
    if (!autoScroll) return

    let animationFrame: number
    const timer = setInterval(() => {
      animationFrame = requestAnimationFrame(() => {
        setPhotoGallerySlide((prev) => (prev + 1) % photoGalleryItems.length)
      })
    }, 4000)

    return () => {
      clearInterval(timer)
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [photoGalleryItems.length, autoScroll])

  const nextPhotoSlide = () => {
    if (isSwipeTransitioning) return
    setAutoScroll(false)
    setIsSwipeTransitioning(true)
    setSwipeDirection('left')
    
    setTimeout(() => {
      setPhotoGallerySlide((prev) => (prev + 1) % photoGalleryItems.length)
      setTimeout(() => {
        setIsSwipeTransitioning(false)
        setSwipeDirection(null)
      }, 100)
    }, 150)
  }

  const prevPhotoSlide = () => {
    if (isSwipeTransitioning) return
    setAutoScroll(false)
    setIsSwipeTransitioning(true)
    setSwipeDirection('right')
    
    setTimeout(() => {
      setPhotoGallerySlide((prev) => (prev - 1 + photoGalleryItems.length) % photoGalleryItems.length)
      setTimeout(() => {
        setIsSwipeTransitioning(false)
        setSwipeDirection(null)
      }, 100)
    }, 150)
  }

  const goToPhotoSlide = (index: number) => {
    setAutoScroll(false)
    setPhotoGallerySlide(index)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX
    touchEndX.current = 0
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return

    const distance = touchStartX.current - touchEndX.current
    const isLeftSwipe = distance > 30  // Reduced threshold for better sensitivity
    const isRightSwipe = distance < -30

    if (isLeftSwipe && !isSwipeTransitioning) {
      nextPhotoSlide()
    }
    if (isRightSwipe && !isSwipeTransitioning) {
      prevPhotoSlide()
    }
    
    // Reset touch positions
    touchStartX.current = 0
    touchEndX.current = 0
  }

  const handleVideoPlay = async () => {
    if (videoRef.current) {
      try {
        await videoRef.current.play();
        setShowPlayPrompt(false);
        setVideoLoaded(true);
      } catch (error) {
        console.log('Video autoplay prevented:', error);
        setShowPlayPrompt(true);
      }
    }
  }

  const handleUserInteraction = async () => {
    if (videoRef.current && showPlayPrompt) {
      try {
        await videoRef.current.play();
        setShowPlayPrompt(false);
        setVideoLoaded(true);
      } catch (error) {
        console.log('Video play failed:', error);
      }
    }
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(`[data-section="${sectionId}"]`)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="w-64 h-36 bg-black rounded-lg overflow-hidden flex items-center justify-center">
          <div className="relative w-24 h-24">
            <div className="center-dot"></div>
            <div className="dot dot-1"></div>
            <div className="dot dot-7"></div>
            <div className="dot dot-11"></div>
            <div className="dot dot-5"></div>
          </div>
        </div>
        <style jsx>{`
          .center-dot {
            width: 15px;
            height: 15px;
            background-color: #ffffff;
            border-radius: 50%;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: pulse-glow 2.5s infinite ease-in-out;
            z-index: 2;
          }

          .dot {
            width: 12px;
            height: 12px;
            background: radial-gradient(circle at 30% 30%, #ffffff, #cccccc);
            box-shadow: 0 0 6px rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            opacity: 0;
            z-index: 1;
            animation-duration: 2.5s;
            animation-iteration-count: infinite;
            animation-timing-function: cubic-bezier(.47,.16,.21,.98);
          }
          
          @keyframes pulse-glow {
            0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 6px rgba(255, 255, 255, 0.5); }
            50% { transform: translate(-50%, -50%) scale(1.1); box-shadow: 0 0 12px rgba(255, 255, 255, 0.8); }
          }

          @keyframes dot-1-anim {
            0%, 33.33%, 66.66%, 100% { opacity: 0; transform: translate(-50%, -50%) translate(0, 0) scale(0); }
            11.11% { opacity: 1; transform: translate(-50%, -50%) translate(36px, -36px) scale(1); }
            22.22% { opacity: 1; transform: translate(-50%, -50%) translate(36px, -36px) scale(1); }
            77.77% { opacity: 1; transform: translate(-50%, -50%) translate(36px, -36px) scale(1); }
            88.88% { opacity: 1; transform: translate(-50%, -50%) translate(36px, -36px) scale(1); }
          }

          @keyframes dot-7-anim {
            0%, 33.33%, 66.66%, 100% { opacity: 0; transform: translate(-50%, -50%) translate(0, 0) scale(0); }
            11.11% { opacity: 1; transform: translate(-50%, -50%) translate(-36px, 36px) scale(1); }
            22.22% { opacity: 1; transform: translate(-50%, -50%) translate(-36px, 36px) scale(1); }
            77.77% { opacity: 1; transform: translate(-50%, -50%) translate(-36px, 36px) scale(1); }
            88.88% { opacity: 1; transform: translate(-50%, -50%) translate(-36px, 36px) scale(1); }
          }

          @keyframes dot-11-anim {
            0%, 33.33%, 66.66%, 100% { opacity: 0; transform: translate(-50%, -50%) translate(0, 0) scale(0); }
            44.44% { opacity: 1; transform: translate(-50%, -50%) translate(-36px, -36px) scale(1); }
            55.55% { opacity: 1; transform: translate(-50%, -50%) translate(-36px, -36px) scale(1); }
            77.77% { opacity: 1; transform: translate(-50%, -50%) translate(-36px, -36px) scale(1); }
            88.88% { opacity: 1; transform: translate(-50%, -50%) translate(-36px, -36px) scale(1); }
          }

          @keyframes dot-5-anim {
            0%, 33.33%, 66.66%, 100% { opacity: 0; transform: translate(-50%, -50%) translate(0, 0) scale(0); }
            44.44% { opacity: 1; transform: translate(-50%, -50%) translate(36px, 36px) scale(1); }
            55.55% { opacity: 1; transform: translate(-50%, -50%) translate(36px, 36px) scale(1); }
            77.77% { opacity: 1; transform: translate(-50%, -50%) translate(36px, 36px) scale(1); }
            88.88% { opacity: 1; transform: translate(-50%, -50%) translate(36px, 36px) scale(1); }
          }

          .dot-1 { animation-name: dot-1-anim; }
          .dot-7 { animation-name: dot-7-anim; }
          .dot-11 { animation-name: dot-11-anim; }
          .dot-5 { animation-name: dot-5-anim; }
        `}</style>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black" style={{ scrollBehavior: "smooth" }}>
      <style jsx global>{`
        /* Optimize scrolling performance */
        * {
          transform: translateZ(0);
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }
        
        body {
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: none;
        }
        
        /* GPU acceleration for heavy elements */
        .transform-gpu {
          transform: translateZ(0);
          will-change: transform;
        }
        
        /* Contain layout shifts */
        section {
          contain: layout style paint;
        }
        
        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.6);
          border-radius: 3px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(59, 130, 246, 0.8);
        }
        
        /* Firefox */
        html {
          scrollbar-width: thin;
          scrollbar-color: rgba(59, 130, 246, 0.6) rgba(0, 0, 0, 0.1);
          scroll-behavior: smooth;
        }
        
        /* Prevent white flash during scroll */
        html, body {
          background-color: #000;
          overscroll-behavior-y: none;
        }
      `}</style>

            <div className="relative min-h-screen overflow-hidden will-change-auto">
        <div className="absolute inset-0 will-change-auto">
          {/* Fallback background image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: "url('/images/hero-bg.jpeg')",
              zIndex: 1 
            }}
          />
          
          <video 
            ref={videoRef}
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover relative z-10"
            poster="/images/hero-bg.jpeg"
            preload="auto"
            onLoadedData={(e) => {
              // Hide background image when video loads successfully
              const bgElement = e.currentTarget.previousElementSibling as HTMLElement;
              if (bgElement) {
                bgElement.style.opacity = '0';
              }
              handleVideoPlay();
            }}
            onError={(e) => {
              // Show background image if video fails to load
              e.currentTarget.style.display = 'none';
              const bgElement = e.currentTarget.previousElementSibling as HTMLElement;
              if (bgElement) {
                bgElement.style.opacity = '1';
              }
            }}
            onCanPlay={(e) => {
              // Ensure video plays when it can
              handleVideoPlay();
            }}
          >
            <source src="/images/Cherai resort.mp4" type="video/mp4" />
            <source src="/images/Cherai resort.webm" type="video/webm" />
            {/* Fallback for very old browsers */}
            <p className="text-white text-center">Your browser does not support the video tag.</p>
          </video>
          
          {/* Play button for when autoplay is blocked */}
          {showPlayPrompt && (
            <button
              onClick={handleUserInteraction}
              className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 text-white hover:bg-black/60 transition-colors"
              aria-label="Play video"
            >
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <p className="text-lg font-semibold">Click to play video</p>
              </div>
            </button>
          )}
          
        </div>

        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10">
          <header className="bg-black/80 backdrop-blur-sm">
            <div className="container mx-auto px-4 sm:px-8 py-2">
              <nav className="flex items-center justify-between">
                <div className="flex items-center">
                  <Image
                    src="/images/peyolispacelogo.png"
                    alt="Peyolis Place Logo"
                    width={500}
                    height={100}
                    className="h-8 sm:h-10 w-auto"
                    priority
                  />
                </div>
                <div className="hidden md:flex items-center space-x-12 lg:space-x-24 pr-8">
                  <a href="#" className="text-white hover:text-yellow-400 transition-colors font-medium">
                    Home
                  </a>
                  <button
                    onClick={() => scrollToSection("about-us")}
                    className="text-white hover:text-yellow-400 transition-colors font-medium"
                  >
                    About Us
                  </button>
                  <button
                    onClick={() => {
                      const footer = document.querySelector("footer")
                      if (footer) {
                        footer.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                    className="text-white hover:text-yellow-400 transition-colors font-medium"
                  >
                    Contact
                  </button>
                  <button
                    onClick={() => scrollToSection("photo-gallery")}
                    className="text-white hover:text-yellow-400 transition-colors font-medium"
                  >
                    Photo Gallery
                  </button>
                </div>
                <div className="md:hidden">
                  <button onClick={toggleMobileMenu} className="text-white hover:text-yellow-400 transition-colors p-2">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {isMobileMenuOpen ? (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12M6 18h12M6 6h12"
                        />
                      ) : (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      )}
                    </svg>
                  </button>
                </div>
              </nav>
              {isMobileMenuOpen && (
                <div className="md:hidden mt-4 pb-4 border-t border-white/20">
                  <div className="flex flex-col space-y-4 pt-4">
                    <a href="#" className="text-white hover:text-yellow-400 transition-colors font-medium">
                      Home
                    </a>
                    <button
                      onClick={() => scrollToSection("about-us")}
                      className="text-white hover:text-yellow-400 transition-colors font-medium text-left"
                    >
                      About Us
                    </button>
                    <button
                      onClick={() => {
                        const footer = document.querySelector("footer")
                        if (footer) {
                          footer.scrollIntoView({ behavior: "smooth" })
                        }
                        setIsMobileMenuOpen(false)
                      }}
                      className="text-white hover:text-yellow-400 transition-colors font-medium text-left"
                    >
                      Contact
                    </button>
                    <button
                      onClick={() => scrollToSection("photo-gallery")}
                      className="text-white hover:text-yellow-400 transition-colors font-medium text-left"
                    >
                      Photo Gallery
                    </button>
                  </div>
                </div>
              )}
            </div>
          </header>
          <main className="flex items-end justify-start min-h-[calc(100vh-80px)] pb-12 pl-4 sm:pl-8 md:pl-16">
            <div className="text-left">
              <h1
                className={`font-sans font-bold mb-6 transition-all duration-1000 ${
                  heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ fontSize: "clamp(48px, 8vw, 96px)", lineHeight: "1" }}
              >
                <span className="text-yellow-400">Peyolis</span> <span className="text-white">Place</span>
              </h1>
              <div
                className={`flex justify-center transition-all duration-1000 delay-300 ${
                  heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                <a
                  href="https://wa.me/8129105222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent text-white border-2 border-white px-6 sm:px-8 py-3 font-bold rounded-md transition-all duration-300 hover:bg-white hover:text-blue-500 hover:border-white text-lg sm:text-xl"
                >
                  Book Now
                </a>
              </div>
            </div>
          </main>
        </div>
      </div>

      <section className="py-32 sm:py-48 pb-48 will-change-auto transform-gpu" style={{ backgroundColor: "#130E0E" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-sans font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-relaxed mb-20">
            Where the <span className="text-blue-500">ocean</span> meets
            <br />
            your <span className="text-yellow-400">home</span>.
          </h2>
        </div>
        <div className="container mx-auto px-4 mt-20">
          <div className="flex justify-center mb-16 pt-16">
            <div
              className="relative bg-black rounded-lg overflow-hidden w-full max-w-7xl flex items-center justify-center"
              style={{ aspectRatio: "16/9" }}
            >
              <Image
                src="/images/hero-bg.jpeg"
                alt="Peyolis Place Hero Background"
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              />
            </div>
          </div>
          <div className="text-center mb-32">
            <h2 className="font-sans text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold">
              Unwind. <span className="text-blue-500">Relax.</span> Repeat.
            </h2>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-40 bg-black will-change-auto transform-gpu" data-section="rooms">
        <div className="container mx-auto px-4 sm:px-8 lg:px-16 xl:px-24">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-8 pb-12 text-left">
            <span className="text-white">Our </span>
            <span className="text-blue-500">Rooms</span>
          </h2>
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-16 lg:mb-32">
            <div className="w-full lg:w-1/2 flex justify-center">
              <Image
                src="/images/room1.jpeg"
                alt="One Room"
                width={500}
                height={300}
                className="rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-2xl xl:max-w-4xl"
                style={{ height: "auto", aspectRatio: "16/9", objectFit: "cover" }}
                sizes="(max-width: 640px) 280px, (max-width: 768px) 400px, (max-width: 1024px) 500px, 800px"
              />
            </div>
            <div className="w-full lg:w-1/2 text-center">
              <h3 className="text-yellow-400 font-bold text-lg sm:text-xl md:text-2xl lg:text-4xl mb-3 sm:mb-4 lg:mb-6">
                Room One
              </h3>
              <div className="space-y-3 sm:space-y-4">
                <p className="text-white text-sm sm:text-base lg:text-2xl leading-relaxed font-semibold">
                  Home stay in Cherai beach that is suitable for 2 adults and a child below 12 years of age
                </p>
                <p className="text-blue-400 text-base sm:text-lg md:text-xl lg:text-3xl font-semibold">3000/Night</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12 mb-16 lg:mb-32">
            <div className="w-full lg:w-1/2 flex justify-center">
              <Image
                src="/images/MBO06965.JPG"
                alt="Room Two"
                width={500}
                height={300}
                className="rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-2xl xl:max-w-4xl"
                style={{ height: "auto", aspectRatio: "16/9", objectFit: "cover" }}
                sizes="(max-width: 640px) 280px, (max-width: 768px) 400px, (max-width: 1024px) 500px, 800px"
              />
            </div>
            <div className="w-full lg:w-1/2 text-center">
              <h3 className="text-yellow-400 font-bold text-lg sm:text-xl md:text-2xl lg:text-4xl mb-3 sm:mb-4 lg:mb-6">
                Room Two
              </h3>
              <div className="space-y-3 sm:space-y-4">
                <p className="text-white text-sm sm:text-base lg:text-2xl leading-relaxed font-semibold">
                  Stay in this Cherai beach homestay to enjoy a beautiful view of the shoreline with ample natural light throughout the day.
                </p>
                <p className="text-blue-400 text-base sm:text-lg md:text-xl lg:text-3xl font-semibold">3250/Night</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-16">
            <div className="w-full lg:w-1/2 flex justify-center">
              <Image
                src="/images/room3.jpeg"
                alt="Room Three"
                width={500}
                height={300}
                className="rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-2xl xl:max-w-4xl"
                style={{ height: "auto", aspectRatio: "16/9", objectFit: "cover" }}
                sizes="(max-width: 640px) 280px, (max-width: 768px) 400px, (max-width: 1024px) 500px, 800px"
              />
            </div>
            <div className="w-full lg:w-1/2 text-center">
              <h3 className="text-yellow-400 font-bold text-lg sm:text-xl md:text-2xl lg:text-4xl mb-3 sm:mb-4 lg:mb-6">
                Room Three
              </h3>
              <div className="space-y-3 sm:space-y-4">
                <p className="text-white text-sm sm:text-base lg:text-2xl leading-relaxed font-semibold">
                  Located on the first floor of the outhouse, this room is ideal for 2 adults and a child below 12 years of age.
                </p>
                <p className="text-blue-400 text-base sm:text-lg md:text-xl lg:text-3xl font-semibold">3250/Night</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center mt-20 lg:mt-44">
            <a
              href="https://wa.me/8129105222"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 text-white px-4 sm:px-6 md:px-8 lg:px-12 py-2 sm:py-3 lg:py-4 font-bold rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300 text-sm sm:text-base lg:text-xl w-full sm:w-32 md:w-40 lg:w-48 whitespace-nowrap flex items-center justify-center"
              style={{
                boxShadow: "inset 2px 2px 4px rgba(255, 255, 255, 0.2), inset -2px -2px 4px rgba(0, 0, 0, 0.2)",
              }}
            >
              Book Now
            </a>
            <button
              onClick={() => scrollToSection("photo-gallery")}
              className="bg-white text-black px-4 sm:px-6 md:px-8 lg:px-12 py-2 sm:py-3 lg:py-4 font-bold rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300 text-sm sm:text-base lg:text-xl w-full sm:w-32 md:w-40 lg:w-48 whitespace-nowrap text-center flex items-center justify-center"
            >
              Photo Gallery
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-40" style={{ backgroundColor: "#130E0E" }} data-section="about-us">
        <div className="container mx-auto px-4 sm:px-8 lg:px-16 xl:px-24">
          <div className="max-w-6xl mx-auto text-left">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-8 pb-12 text-left">
              <span className="text-white">About </span>
              <span className="text-blue-500">Us</span>
            </h2>
            <div className="text-white text-sm sm:text-base lg:text-2xl leading-relaxed">
              <p className="mb-6">
                "<span className="text-yellow-400">Peyolis place</span>" is a comfortable and pleasant Homestay in
                Cherai, Kochi. It is situated 1 km south of <span className="text-yellow-400">Cherai beach</span> and
                adjacent to Raktheshwari (Ambedkar Beach) Beach. International airport is 25 km away and so is the city
                of Kochi. The place is surrounded by backwaters towards the back, where fishing is carried out daily.
                Also one can watch the fishermen sailing every morning for their routine catch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 will-change-auto transform-gpu" style={{ backgroundColor: "#130E0E" }} data-section="photo-gallery">
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-bold mb-8">
            Photo <span className="text-blue-500">Gallery</span>
          </h2>
          <p className="text-white/70 text-sm md:hidden">Swipe to browse photos</p>
        </div>
        <div className="px-4 sm:px-8 lg:px-16">
          <div className="relative max-w-7xl mx-auto">
            <button
              onClick={prevPhotoSlide}
              className="hidden md:block absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
              aria-label="Previous photo"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextPhotoSlide}
              className="hidden md:block absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
              aria-label="Next photo"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div
              className={`flex items-center justify-center gap-4 sm:gap-8 overflow-hidden transition-all duration-300 ${
                isSwipeTransitioning 
                  ? swipeDirection === 'left' 
                    ? 'transform -translate-x-4 opacity-90' 
                    : 'transform translate-x-4 opacity-90'
                  : 'transform translate-x-0 opacity-100'
              }`}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="flex items-center gap-3 sm:gap-6 flex-shrink-0">
                <div
                  className={`relative w-48 sm:w-80 rounded-3xl overflow-hidden bg-gradient-to-br ${
                    photoGalleryItems[(photoGallerySlide - 1 + photoGalleryItems.length) % photoGalleryItems.length]
                      .gradient
                  } flex items-center justify-center shadow-2xl transform scale-75 sm:scale-90 opacity-70 transition-all duration-700 ease-out flex-shrink-0 ${
                    isSwipeTransitioning ? 'blur-sm' : 'blur-0'
                  }`}
                  style={{ height: "clamp(20rem, 28rem, 28rem)" }}
                >
                  <Image
                    src={
                      photoGalleryItems[(photoGallerySlide - 1 + photoGalleryItems.length) % photoGalleryItems.length]
                        .src || "/placeholder.svg"
                    }
                    alt={
                      photoGalleryItems[(photoGallerySlide - 1 + photoGalleryItems.length) % photoGalleryItems.length]
                        .title
                    }
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 192px, 320px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-700/5" />
                  <div className="relative z-10 text-center">
                    <h3 className="text-white text-xl sm:text-3xl font-bold lowercase tracking-wider">
                      {
                        photoGalleryItems[(photoGallerySlide - 1 + photoGalleryItems.length) % photoGalleryItems.length]
                          .title
                      }
                    </h3>
                  </div>
                </div>
                <div
                  className={`relative w-64 sm:w-96 rounded-3xl overflow-hidden bg-gradient-to-br ${photoGalleryItems[photoGallerySlide].gradient} flex items-center justify-center shadow-2xl transition-all duration-700 ease-out flex-shrink-0 ${
                    isSwipeTransitioning ? 'scale-105 shadow-3xl' : 'scale-100'
                  }`}
                  style={{ height: "clamp(20rem, 28rem, 28rem)" }}
                >
                  <Image
                    src={photoGalleryItems[photoGallerySlide].src || "/placeholder.svg"}
                    alt={photoGalleryItems[photoGallerySlide].title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 256px, 384px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-yellow-700/5" />
                  <div className="relative z-10 text-center">
                    <h3 className="text-white text-2xl sm:text-4xl font-bold lowercase tracking-wider">
                      {photoGalleryItems[photoGallerySlide].title}
                    </h3>
                  </div>
                </div>
                <div
                  className={`relative w-48 sm:w-80 rounded-3xl overflow-hidden bg-gradient-to-br ${
                    photoGalleryItems[(photoGallerySlide + 1) % photoGalleryItems.length].gradient
                  } flex items-center justify-center shadow-2xl transform scale-75 sm:scale-90 opacity-70 transition-all duration-700 ease-out flex-shrink-0 ${
                    isSwipeTransitioning ? 'blur-sm' : 'blur-0'
                  }`}
                  style={{ height: "clamp(20rem, 28rem, 28rem)" }}
                >
                  <Image
                    src={
                      photoGalleryItems[(photoGallerySlide + 1) % photoGalleryItems.length].src || "/placeholder.svg"
                    }
                    alt={photoGalleryItems[(photoGallerySlide + 1) % photoGalleryItems.length].title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 192px, 320px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-yellow-500/5" />
                  <div className="relative z-10 text-center">
                    <h3 className="text-white text-xl sm:text-3xl font-bold lowercase tracking-wider">
                      {photoGalleryItems[(photoGallerySlide + 1) % photoGalleryItems.length].title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-40" style={{ backgroundColor: "#130E0E" }}>
        <div className="container mx-auto px-4 sm:px-8 lg:px-16 xl:px-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-8 pb-12 text-left">
              <span className="text-white">Facilities</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
              <div>
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="bg-yellow-400 rounded-full p-2 sm:p-3 flex-shrink-0 w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center">
                    <Image
                      src="/icons/cleaning.png"
                      alt="Hygiene"
                      width={20}
                      height={20}
                      className="w-3 h-3 sm:w-5 sm:h-5"
                    />
                  </div>
                  <h3 className="text-blue-500 text-lg sm:text-xl lg:text-2xl font-bold">Hygiene</h3>
                </div>
                <p className="text-white text-sm sm:text-base lg:text-xl leading-normal">
                  Your <span className="text-yellow-400">health and comfort</span> come first. We ensure spotless rooms and common areas with <span className="text-yellow-400">regular cleaning and sanitization</span>. Fresh linens and towels are provided, so you can relax without worrying about cleanliness.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="bg-yellow-400 rounded-full p-2 sm:p-3 flex-shrink-0 w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center">
                    <Image
                      src="/icons/cooking.png"
                      alt="Fully Equipped Kitchen"
                      width={20}
                      height={20}
                      className="w-3 h-3 sm:w-5 sm:h-5"
                    />
                  </div>
                  <h3 className="text-blue-500 text-lg sm:text-xl lg:text-2xl font-bold">Fully Equipped Kitchen</h3>
                </div>
                <p className="text-white text-sm sm:text-base lg:text-xl leading-normal">
                  Enjoy the <span className="text-yellow-400">comfort of cooking</span> your own meals with our fully equipped kitchen. From refrigerator and stove to utensils and cookware, everything you need is ready. Whether it's a quick snack or a full meal, <span className="text-yellow-400">feel at home</span> while preparing your favorite dishes.
                </p>
              </div>
                <div>
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="bg-yellow-400 rounded-full p-2 sm:p-3 flex-shrink-0 w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center">
                      <Image
                        src="/icons/wifi.png"
                        alt="FREE WI-FI"
                        width={20}
                        height={20}
                        className="w-3 h-3 sm:w-5 sm:h-5"
                      />
                    </div>
                    <h3 className="text-blue-500 text-lg sm:text-xl lg:text-2xl font-bold">FREE WI-FI</h3>
                  </div>
                  <p className="text-white text-sm sm:text-base lg:text-xl leading-normal">
                    We know how important it is to stay <span className="text-yellow-400">connected while traveling</span>. That’s why we provide <span className="text-yellow-400">high-speed Wi-Fi</span> access throughout the property, free of charge. Whether you want to catch up on work, connect with loved ones, or stream your favorite shows, our reliable internet keeps you connected anytime.
                  </p>
                </div>
              <div>
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="bg-yellow-400 rounded-full p-2 sm:p-3 flex-shrink-0 w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center">
                    <Image
                      src="/icons/room-service.png"
                      alt="Barbecue"
                      width={20}
                      height={20}
                      className="w-3 h-3 sm:w-5 sm:h-5"
                    />
                  </div>
                  <h3 className="text-blue-500 text-lg sm:text-xl lg:text-2xl font-bold">Barbecue</h3>
                </div>
                <p className="text-white text-sm sm:text-base lg:text-xl leading-normal">
                  If you love to prepare your own food then we also have a{" "}
                  <span className="text-yellow-400">barbecue facility</span> available for you. Pampering your taste
                  buds with your personalized food gives a homely feeling while being away from home. So why not use our
                  barbecue so you do not miss your home cooked food while on the trip. Enjoy your home stay in Kochi.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="bg-yellow-400 rounded-full p-2 sm:p-3 flex-shrink-0 w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center">
                    <Image
                      src="/icons/fishing.png"
                      alt="Fishing"
                      width={20}
                      height={20}
                      className="w-3 h-3 sm:w-5 sm:h-5"
                    />
                  </div>
                  <h3 className="text-blue-500 text-lg sm:text-xl lg:text-2xl font-bold">Fishing</h3>
                </div>
                <p className="text-white text-sm sm:text-base lg:text-xl leading-normal">
                  To make your trip a memorable one, we provide <span className="text-yellow-400">fishing rods</span>{" "}
                  free of charge. Our house is located right by the beach, so you can go{" "}
                  <span className="text-yellow-400">fishing</span> anytime you want.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="bg-yellow-400 rounded-full p-2 sm:p-3 flex-shrink-0 w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center">
                    <Image
                      src="/icons/barbecue.png"
                      alt="Room Service"
                      width={20}
                      height={20}
                      className="w-3 h-3 sm:w-5 sm:h-5"
                    />
                  </div>
                  <h3 className="text-blue-500 text-lg sm:text-xl lg:text-2xl font-bold">ROOM SERVICE</h3>
                </div>
                <p className="text-white text-sm sm:text-base lg:text-xl leading-normal">
                  We are just a call away. You can call anytime for{" "}
                  <span className="text-yellow-400">room service</span> and we would be present on your doorsteps. Be it{" "}
                  <span className="text-yellow-400">room cleaning</span> or any other service, we would make up to you
                  in no time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black py-16">
        <div className="container mx-auto px-4 sm:px-8 lg:px-16 xl:px-24">
          <div className="mb-12 text-center sm:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold">
              <span className="text-blue-500">Peyolis</span> <span className="text-white">Place</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            <div className="text-center">
              <h3 className="text-blue-500 text-lg sm:text-xl font-normal mb-6">Contact us</h3>
              <div className="space-y-2 text-white text-sm sm:text-base lg:text-2xl leading-relaxed">
                <p>+91-8129105222</p>
                <a href="mailto:peyolisp@gmail.com" className="hover:text-yellow-400 transition-colors underline">
                  peyolisp@gmail.com
                </a>
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-blue-500 text-lg sm:text-xl font-normal mb-6">Address</h3>
              <div className="space-y-2 text-white text-sm sm:text-base lg:text-2xl leading-relaxed">
                <p>Peyolis Place</p>
                <p>Peyolis Place Cherai</p>
                <p>Beach Kochi, Kerala,</p>
                <p>India</p>
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-blue-500 text-lg sm:text-xl font-normal mb-6">Drop a Review</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  const formData = new FormData(e.target as HTMLFormElement)
                  const review = formData.get("review") as string

                  if (review.trim()) {
                    const message = encodeURIComponent(
                      `Hi! I'd like to share my review for Peyolis Place:\n\n${review}`,
                    )
                    const whatsappLink = `https://wa.me/8129105222?text=${message}`

                    window.open(whatsappLink, "_blank")
                  }
                }}
                className="space-y-4"
              >
                <textarea
                  name="review"
                  placeholder="Share your experience with us..."
                  className="w-full h-24 sm:h-32 bg-gray-700 text-white rounded-lg p-3 sm:p-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 text-sm sm:text-base"
                  required
                />
                <div className="flex justify-center">
                  <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium text-sm sm:text-base"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
