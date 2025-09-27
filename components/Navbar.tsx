'use client';

import Link from 'next/link';
import { Heart, ShoppingCart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Image from 'next/image';

export default function Navbar() {
  return (
    <header className=" bg-white">
      <div className="container mx-auto flex items-center justify-between py-4 px-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Logo" width={32} height={32} />
          <span className="font-bold text-xl">Fresh Harvests</span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/about">About us</Link>
          <Link href="/blog">Blog</Link>
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          {/* Desktop Icons */}
          <Link href="/favorites" className="relative hidden md:block">
            <Heart className="h-6 w-6 text-gray-700" />
          </Link>
          <Link href="/cart" className="relative hidden md:block">
            <ShoppingCart className="h-6 w-6 text-gray-700" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              3
            </span>
          </Link>
          <Button variant="outline" className="hidden md:inline-block">
            Sign in
          </Button>

          {/* Mobile Menu */}
          <Sheet>
              <ShoppingCart className="h-6 w-6 text-gray-700 md:hidden" />
            <SheetTrigger asChild>
              <Menu className="h-6 w-6 md:hidden" />
            </SheetTrigger>
            <SheetContent side="right" className="p-6">
              <nav className="flex flex-col gap-4 text-lg">
                <Link href="/">Home</Link>
                <Link href="/shop">Shop</Link>
                <Link href="/about">About us</Link>
                <Link href="/blog">Blog</Link>
              </nav>
              <div className="mt-6 flex gap-4">
                <Heart className="h-6 w-6 text-gray-700" />

                <Button variant="outline" className="ml-auto">
                  Sign in
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
