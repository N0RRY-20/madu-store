"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart, Search, User, LogOut, Package, Settings, Heart, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const signIn = async () => {
  await authClient.signIn.social({
    provider: "google",
    callbackURL: "/", // Redirect ke beranda setelah login
  });
};

const handleSignOut = async () => {
  await authClient.signOut();
  window.location.href = "/";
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

  // Mengambil state session dari Better Auth
  const { data: session } = authClient.useSession();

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
            {session ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="h-9 w-9 border border-amber-500/20 shadow-md shadow-amber-900/10 cursor-pointer hover:ring-2 hover:ring-amber-500 transition-all">
                    <AvatarImage
                      src={session.user.image || ""}
                      alt={session.user.name || "User"}
                    />
                    <AvatarFallback className="bg-stone-800 text-amber-500 text-xs font-semibold">
                      {session.user.name?.charAt(0).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-stone-900 border-stone-800 text-stone-300 z-[100]" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none text-white">{session.user.name}</p>
                      <p className="text-xs leading-none text-stone-500">
                        {session.user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-stone-800" />
                  <DropdownMenuGroup>
                    {session.user.role === "admin" && (
                      <DropdownMenuItem asChild className="hover:bg-amber-500/10 hover:text-amber-500 focus:bg-amber-500/10 focus:text-amber-500 cursor-pointer">
                        <Link href="/dashboard" className="flex w-full items-center">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          <span>Dashboard Admin</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem asChild className="hover:bg-amber-500/10 hover:text-amber-500 focus:bg-amber-500/10 focus:text-amber-500 cursor-pointer">
                      <Link href="/profile" className="flex w-full items-center">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Profil & Pengaturan</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="hover:bg-amber-500/10 hover:text-amber-500 focus:bg-amber-500/10 focus:text-amber-500 cursor-pointer">
                      <Link href="/orders" className="flex w-full items-center">
                        <Package className="mr-2 h-4 w-4" />
                        <span>Pesanan Saya</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="hover:bg-amber-500/10 hover:text-amber-500 focus:bg-amber-500/10 focus:text-amber-500 cursor-pointer">
                      <Link href="/wishlist" className="flex w-full items-center">
                        <Heart className="mr-2 h-4 w-4" />
                        <span>Favorit (Wishlist)</span>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator className="bg-stone-800" />
                  <DropdownMenuItem onClick={handleSignOut} className="text-red-500 hover:bg-red-500/10 hover:text-red-500 focus:bg-red-500/10 focus:text-red-500 cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Keluar</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                className="group text-white hover:text-amber-400 hover:bg-stone-800/50 rounded-full h-10 px-2.5 transition-all duration-300 ease-in-out"
                asChild
              >
                <button
                  onClick={signIn}
                  className="flex items-center cursor-pointer"
                >
                  <User size={20} className="shrink-0" />
                  <span className="max-w-0 opacity-0 overflow-hidden transition-all duration-300 ease-in-out group-hover:max-w-[60px] group-hover:opacity-100 group-hover:ml-2 font-medium text-sm whitespace-nowrap">
                    Login
                  </span>
                </button>
              </Button>
            )}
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
          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-10 w-10 border border-amber-500/20 shadow-md shadow-amber-900/10 cursor-pointer">
                  <AvatarImage
                    src={session.user.image || ""}
                    alt={session.user.name || "User"}
                  />
                  <AvatarFallback className="bg-stone-800 text-amber-500 font-semibold">
                    {session.user.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-stone-900 border-stone-800 text-stone-300 z-[100] mb-2" align="center" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none text-white">{session.user.name}</p>
                    <p className="text-xs leading-none text-stone-500">
                      {session.user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-stone-800" />
                <DropdownMenuGroup>
                  {session.user.role === "admin" && (
                    <DropdownMenuItem asChild className="hover:bg-amber-500/10 hover:text-amber-500 focus:bg-amber-500/10 focus:text-amber-500 cursor-pointer" onClick={() => setIsMobileMenuOpen(false)}>
                      <Link href="/dashboard" className="flex w-full items-center">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard Admin</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild className="hover:bg-amber-500/10 hover:text-amber-500 focus:bg-amber-500/10 focus:text-amber-500 cursor-pointer" onClick={() => setIsMobileMenuOpen(false)}>
                    <Link href="/profile" className="flex w-full items-center">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Profil & Pengaturan</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="hover:bg-amber-500/10 hover:text-amber-500 focus:bg-amber-500/10 focus:text-amber-500 cursor-pointer" onClick={() => setIsMobileMenuOpen(false)}>
                    <Link href="/orders" className="flex w-full items-center">
                      <Package className="mr-2 h-4 w-4" />
                      <span>Pesanan Saya</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="hover:bg-amber-500/10 hover:text-amber-500 focus:bg-amber-500/10 focus:text-amber-500 cursor-pointer" onClick={() => setIsMobileMenuOpen(false)}>
                    <Link href="/wishlist" className="flex w-full items-center">
                      <Heart className="mr-2 h-4 w-4" />
                      <span>Favorit (Wishlist)</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator className="bg-stone-800" />
                <DropdownMenuItem onClick={handleSignOut} className="text-red-500 hover:bg-red-500/10 hover:text-red-500 focus:bg-red-500/10 focus:text-red-500 cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Keluar</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="ghost"
              size="icon-lg"
              className="text-white hover:text-amber-400 hover:bg-stone-800/50"
              asChild
            >
              <button onClick={signIn}>
                <User size={24} />
                <span className="sr-only">Login</span>
              </button>
            </Button>
          )}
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
