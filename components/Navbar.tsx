"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import { authClient } from "@/lib/auth-client";

const signIn = async () => {
  await authClient.signIn.social({
    provider: "google",
    callbackURL: "/", // Redirect ke beranda setelah login
  });
};

const navLinks = [
  { href: "/", label: "Beranda", active: true },
  { href: "/produk", label: "Produk Kami" },
  { href: "/tentang", label: "Tentang Madu" },
  { href: "/blog", label: "Artikel & Resep" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Efek transparan navbar saat scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled
            ? "bg-stone-950/95 backdrop-blur-md shadow-lg py-4"
            : "bg-gradient-to-b from-stone-950/80 to-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 z-50">
            <span className="text-2xl font-bold tracking-wider text-amber-400">
              MADU<span className="text-white">STORE</span>
            </span>
          </Link>

          {/* Desktop Menu using shadcn NavigationMenu */}
          <div className="hidden lg:flex items-center">
            <NavigationMenu>
              <NavigationMenuList className="gap-2">
                {navLinks.map((link) => (
                  <NavigationMenuItem key={link.href}>
                    <NavigationMenuLink
                      asChild
                      className={`${navigationMenuTriggerStyle()} !bg-transparent !shadow-none transition-colors ${
                        link.active
                          ? "!text-amber-400"
                          : "!text-white/80 hover:!text-amber-400"
                      } hover:!bg-stone-800/50 focus:!bg-stone-800/50 cursor-pointer`}
                    >
                      <Link href={link.href}>{link.label}</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Icons (Desktop) */}
          <div className="hidden lg:flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:text-amber-400 hover:bg-stone-800/50"
            >
              <Search size={20} />
            </Button>
            <Button
              variant="ghost"
              className="group text-white hover:text-amber-400 hover:bg-stone-800/50 rounded-full h-10 px-2.5 transition-all duration-300 ease-in-out"
              asChild
            >
              <Button onClick={signIn} className="flex items-center cursor-pointer">
                <User size={20} className="shrink-0" />
                <span className="max-w-0 opacity-0 overflow-hidden transition-all duration-300 ease-in-out group-hover:max-w-[60px] group-hover:opacity-100 group-hover:ml-2 font-medium text-sm whitespace-nowrap">
                  Login
                </span>
              </Button>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:text-amber-400 hover:bg-stone-800/50 relative"
            >
              <ShoppingCart size={20} />
              <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 text-[10px] font-bold rounded-full h-[18px] w-[18px] flex items-center justify-center">
                2
              </span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white z-50 hover:text-amber-400 hover:bg-stone-800/50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-stone-950/95 backdrop-blur-xl z-[60] transition-all duration-300 ease-in-out flex flex-col justify-center items-center gap-8 ${
          isMobileMenuOpen
            ? "translate-y-0 opacity-100 visible"
            : "-translate-y-full opacity-0 invisible"
        }`}
      >
        {/* Tombol Close */}
        <Button
          variant="ghost"
          size="icon-lg"
          className="absolute top-6 right-6 text-white hover:text-amber-400 hover:bg-stone-800/50"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </Button>

        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-2xl font-medium transition-colors hover:text-amber-400 ${
              link.active ? "text-amber-400" : "text-white/80"
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}

        {/* Mobile Icons */}
        <div className="flex gap-4 mt-4 border-t border-white/10 pt-8">
          <Button
            variant="ghost"
            size="icon-lg"
            className="text-white hover:text-amber-400 hover:bg-stone-800/50"
          >
            <Search size={24} />
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className="text-white hover:text-amber-400 hover:bg-stone-800/50"
            asChild
          >
            <Link href="/login">
              <User size={24} />
              <span className="sr-only">Login</span>
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className="text-white hover:text-amber-400 hover:bg-stone-800/50 relative"
          >
            <ShoppingCart size={24} />
            <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 text-[10px] font-bold rounded-full h-[18px] w-[18px] flex items-center justify-center">
              2
            </span>
          </Button>
        </div>
      </div>
    </>
  );
}
