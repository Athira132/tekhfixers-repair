"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const servicesList = [
  { name: "Screen Replacement", href: "/services/screen-replacement" },
  { name: "Display Replacement", href: "/services/display-replacement" },
  { name: "Battery Replacement", href: "/services/battery-replacement" },
  { name: "Charging Port Repair", href: "/services/charging-port-repair" },
  { name: "Camera Repair", href: "/services/camera-repair" },
  { name: "Motherboard Repair", href: "/services/motherboard-repair" },
  { name: "Speaker Repair", href: "/services/speaker-repair" },
  { name: "Water Damage Repair", href: "/services/water-damage-repair" },
  { name: "Software Repair", href: "/services/software-repair" },
  { name: "Face ID Repair", href: "/services/face-id-repair" },
  { name: "Data Recovery", href: "/services/data-recovery" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  
  // Custom states for premium dropdown behavior
  const [isTriggerHovered, setIsTriggerHovered] = useState(false);
  const [isDropdownHovered, setIsDropdownHovered] = useState(false);
  const [isClickedOpen, setIsClickedOpen] = useState(false);

  const isDropdownOpen = isTriggerHovered || isDropdownHovered || isClickedOpen;
  
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const triggerTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Close menus cleanly when route changes (without re-closing when menu state toggles)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
    setIsTriggerHovered(false);
    setIsDropdownHovered(false);
    setIsClickedOpen(false);
    setIsMobileDropdownOpen(false);
  }

  const clearTriggerTimeout = () => {
    if (triggerTimeoutRef.current) {
      clearTimeout(triggerTimeoutRef.current);
      triggerTimeoutRef.current = null;
    }
  };

  const closeAllMenus = () => {
    clearTriggerTimeout();
    setIsMobileMenuOpen(false);
    setIsTriggerHovered(false);
    setIsDropdownHovered(false);
    setIsClickedOpen(false);
    setIsMobileDropdownOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (triggerTimeoutRef.current) {
        clearTimeout(triggerTimeoutRef.current);
      }
    };
  }, []);

  // Close clicked desktop dropdown when clicking outside
  useEffect(() => {
    if (!isClickedOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsClickedOpen(false);
        setIsTriggerHovered(false);
        setIsDropdownHovered(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isClickedOpen]);

  // Prevent background scrolling and support Escape while mobile drawer is open
  useEffect(() => {
    document.documentElement.classList.toggle("mobile-menu-open", isMobileMenuOpen);

    if (!isMobileMenuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsMobileDropdownOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.documentElement.classList.remove("mobile-menu-open");
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => pathname === href;

  // Desktop Hover Debounce Logic with no-gap bridging
  const handleTriggerEnter = () => {
    clearTriggerTimeout();
    setIsTriggerHovered(true);
  };

  const handleTriggerLeave = () => {
    clearTriggerTimeout();
    triggerTimeoutRef.current = setTimeout(() => {
      setIsTriggerHovered(false);
    }, 150); // 150ms delay to bridge cursor movement to dropdown
  };

  const handleTriggerClick = () => {
    clearTriggerTimeout();
    if (isClickedOpen) {
      setIsClickedOpen(false);
      setIsTriggerHovered(false);
      setIsDropdownHovered(false);
    } else {
      setIsClickedOpen(true);
    }
  };

  const handleDropdownEnter = () => {
    clearTriggerTimeout();
    setIsDropdownHovered(true);
  };

  const handleDropdownLeave = () => {
    setIsDropdownHovered(false);
  };

  // Keyboard navigation & accessibility handlers
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      clearTriggerTimeout();
      setIsTriggerHovered(false);
      setIsDropdownHovered(false);
      setIsClickedOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[999] transition-all duration-300 ${
          isMobileMenuOpen
            ? "bg-navy py-4 shadow-lg shadow-black/10"
            : isScrolled
              ? "glass-nav py-4 shadow-lg shadow-black/10"
              : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Container - Fix cropping using object-contain & scale */}
          <Link
            href="/"
            onClick={closeAllMenus}
            className="flex items-center text-white group"
          >
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/10 bg-black flex items-center justify-center transition-transform group-hover:scale-105 shadow-md shadow-black/40">
              <Image
                src="/logo.jpg"
                alt="iPhonix Logo"
                fill
                sizes="64px"
                priority
                className="object-cover"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <ul className="flex items-center space-x-8">
              <li>
                <Link
                  href="/"
                  className={`font-medium text-sm transition-colors duration-200 ${
                    isActive("/") ? "text-accent" : "text-gray-300 hover:text-accent"
                  }`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className={`font-medium text-sm transition-colors duration-200 ${
                    isActive("/about") ? "text-accent" : "text-gray-300 hover:text-accent"
                  }`}
                >
                  About
                </Link>
              </li>
              
              {/* Dropdown Menu for Services (Debounced Hover + Accessibility) */}
              <li
                ref={dropdownRef}
                className="relative py-2"
                onMouseEnter={handleTriggerEnter}
                onMouseLeave={handleTriggerLeave}
                onKeyDown={handleKeyDown}
              >
                <button
                  type="button"
                  ref={triggerRef}
                  onClick={handleTriggerClick}
                  aria-haspopup="menu"
                  aria-expanded={isDropdownOpen}
                  aria-controls="services-dropdown"
                  id="services-trigger"
                  className={`flex items-center space-x-1 font-medium text-sm transition-colors duration-200 focus:outline-none cursor-pointer ${
                    pathname.startsWith("/services") ? "text-accent" : "text-gray-300 hover:text-accent"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full w-64 pt-3 z-50"
                      id="services-dropdown"
                      role="menu"
                      aria-labelledby="services-trigger"
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      <div className="rounded-2xl bg-navy/95 border border-white/10 backdrop-blur-xl p-3 shadow-xl shadow-black/30">
                        <ul className="space-y-1">
                          {servicesList.map((svc) => (
                            <li key={svc.name} role="none">
                              <Link
                                href={svc.href}
                                role="menuitem"
                                onClick={closeAllMenus}
                                className={`block px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                                  isActive(svc.href)
                                    ? "bg-accent text-navy"
                                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                                }`}
                              >
                                {svc.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link
                  href="/gallery"
                  className={`font-medium text-sm transition-colors duration-200 ${
                    pathname === "/gallery" ? "text-accent" : "text-gray-300 hover:text-accent"
                  }`}
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`font-medium text-sm transition-colors duration-200 ${
                    isActive("/contact") ? "text-accent" : "text-gray-300 hover:text-accent"
                  }`}
                >
                  Contact
                </Link>
              </li>
            </ul>
            <Link
              href="/book"
              className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-navy font-semibold text-sm rounded-xl transition-all duration-300 shadow-md shadow-accent/20 hover:scale-105 active:scale-95"
            >
              Book Repair
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent]"
            aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[998] bg-navy pt-28 pb-10 px-8 flex flex-col space-y-6 lg:hidden overflow-y-auto overscroll-contain"
          >
            <ul className="flex flex-col space-y-4">
              <li>
                <Link
                  href="/"
                  onClick={closeAllMenus}
                  className={`font-space text-lg font-medium block border-b border-white/5 pb-2 transition-colors duration-200 ${
                    isActive("/") ? "text-accent" : "text-gray-200 hover:text-accent"
                  }`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={closeAllMenus}
                  className={`font-space text-lg font-medium block border-b border-white/5 pb-2 transition-colors duration-200 ${
                    isActive("/about") ? "text-accent" : "text-gray-200 hover:text-accent"
                  }`}
                >
                  About
                </Link>
              </li>
              
              {/* Mobile Services Accordion (Click/Tap Toggle + Height Animation) */}
              <li>
                <button
                  type="button"
                  onClick={() => setIsMobileDropdownOpen((prev) => !prev)}
                  aria-expanded={isMobileDropdownOpen}
                  aria-controls="mobile-services-menu"
                  className={`w-full flex items-center justify-between font-space text-lg font-medium border-b border-white/5 pb-2 transition-colors duration-200 text-left cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] ${
                    pathname.startsWith("/services") ? "text-accent" : "text-gray-200 hover:text-accent"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isMobileDropdownOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isMobileDropdownOpen && (
                    <motion.ul
                      id="mobile-services-menu"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="pl-4 mt-2 space-y-2 border-l border-white/10 overflow-hidden"
                    >
                      {servicesList.map((svc) => (
                        <li key={svc.name}>
                          <Link
                            href={svc.href}
                            onClick={closeAllMenus}
                            className={`block py-1 text-sm font-semibold transition-colors duration-200 ${
                              isActive(svc.href) ? "text-accent" : "text-gray-400 hover:text-white"
                            }`}
                          >
                            {svc.name}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link
                  href="/gallery"
                  onClick={closeAllMenus}
                  className={`font-space text-lg font-medium block border-b border-white/5 pb-2 transition-colors duration-200 ${
                    pathname === "/gallery" ? "text-accent" : "text-gray-200 hover:text-accent"
                  }`}
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={closeAllMenus}
                  className={`font-space text-lg font-medium block border-b border-white/5 pb-2 transition-colors duration-200 ${
                    isActive("/contact") ? "text-accent" : "text-gray-200 hover:text-accent"
                  }`}
                >
                  Contact
                </Link>
              </li>
            </ul>
            <Link
              href="/book"
              onClick={closeAllMenus}
              className="w-full py-4 bg-accent hover:bg-accent-hover text-navy text-center font-bold rounded-xl transition-all duration-300 shadow-lg shadow-accent/20 block"
            >
              Book Repair
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
