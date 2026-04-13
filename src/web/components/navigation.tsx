import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Menu, X } from "lucide-react";

const clientSolutions = [
  { name: "Strategic Donors", href: "/strategic-donors" },
  { name: "Crypto Investors", href: "/crypto-investors" },
  { name: "E-Commerce Companies", href: "/ecommerce" },
  { name: "SMB Startups", href: "/startups" },
  { name: "Specialty Contractors", href: "/contractors" },
  { name: "Real Estate Investors", href: "/real-estate" },
];

export const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center">
                <span className="text-gold-400 font-serif font-bold text-xl">T</span>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-gold-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-xl font-semibold text-navy-900 tracking-tight">
                Tax Fluential
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium -mt-0.5">
                Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-navy-800 hover:text-gold-500 transition-colors nav-link-underline"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-navy-800 hover:text-gold-500 transition-colors nav-link-underline"
            >
              About
            </Link>
            <Link
              href="/services"
              className="text-sm font-medium text-navy-800 hover:text-gold-500 transition-colors nav-link-underline"
            >
              Advisory Offerings
            </Link>
            
            {/* Client Solutions Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-navy-800 hover:text-gold-500 transition-colors outline-none">
                Client Solutions
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 bg-white border border-slate-200">
                {clientSolutions.map((solution) => (
                  <DropdownMenuItem key={solution.href} asChild>
                    <Link
                      href={solution.href}
                      className="w-full cursor-pointer text-navy-800 hover:text-gold-500 hover:bg-gold-100/50"
                    >
                      {solution.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-6 h-11 rounded-lg shadow-md shadow-gold-500/20 transition-all hover:shadow-lg hover:shadow-gold-500/30"
            >
              Schedule Consultation
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-navy-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-200 shadow-lg animate-fade-in">
          <div className="px-4 py-6 space-y-4">
            <Link
              href="/"
              className="block text-base font-medium text-navy-800 hover:text-gold-500 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block text-base font-medium text-navy-800 hover:text-gold-500 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/services"
              className="block text-base font-medium text-navy-800 hover:text-gold-500 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Advisory Offerings
            </Link>
            
            <div className="pt-2 border-t border-slate-200">
              <p className="text-xs uppercase tracking-wider text-slate-500 mb-3">Client Solutions</p>
              {clientSolutions.map((solution) => (
                <Link
                  key={solution.href}
                  href={solution.href}
                  className="block text-sm text-navy-700 hover:text-gold-500 transition-colors py-2 pl-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {solution.name}
                </Link>
              ))}
            </div>
            
            <div className="pt-4">
              <Button className="w-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold h-12 rounded-lg">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
