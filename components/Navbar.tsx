"use client";

import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
const [mobileOpen, setMobileOpen] = useState(false);
const [servicesOpen, setServicesOpen] = useState(false);
const [marketsOpen, setMarketsOpen] = useState(false);

return ( <header className="sticky top-50 z-50 bg-white/95 backdrop-blur-md border-b border-slate-500 shadow-md">

  <div className="max-w-[1400px] mx-auto px-6">

    <div className="flex items-center justify-between h-16">

      {/* Logo */}

      <a href="/" className="flex-shrink-0">

        <img
          src="/logo.png"
          alt="Alaska Mediscience"
          className="h-14 w-auto object-contain"
        />

      </a>

      {/* Desktop Navigation */}

      <nav className="flex items-center gap-12 text-sm font-medium text-slate-700">

        <a
          href="/"
          className="hover:text-emerald-600 transition"
        >
          Home
        </a>

        <a
          href="/about"
          className="hover:text-emerald-600 transition"
        >
          About
        </a>

        {/* Services Dropdown */}

        <div
          className="relative"
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
        >

          <button className="flex items-center gap-1 hover:text-emerald-600 transition">
            Services
            <ChevronDown size={16} />
          </button>

          {servicesOpen && (
            <div className="absolute top-10 left-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-3">

              <a
                href="/contract-manufacturing"
                className="block px-4 py-3 rounded-xl hover:bg-slate-50"
              >
                Contract Manufacturing
              </a>

              <a
                href="/private-label-pharmaceuticals"
                className="block px-4 py-3 rounded-xl hover:bg-slate-50"
              >
                Private Label Manufacturing
              </a>

              <a
                href="/pharmaceutical-exporter-india"
                className="block px-4 py-3 rounded-xl hover:bg-slate-50"
              >
                Pharmaceutical Exporter
              </a>

            </div>
          )}

        </div>

        <a
          href="/manufacturing-capabilities"
          className="hover:text-emerald-600 transition"
        >
          Manufacturing
        </a>

        {/* Markets Dropdown */}

        <div
          className="relative"
          onMouseEnter={() => setMarketsOpen(true)}
          onMouseLeave={() => setMarketsOpen(false)}
        >

          <button className="flex items-center gap-1 hover:text-emerald-600 transition">
            Markets
            <ChevronDown size={16} />
          </button>

          {marketsOpen && (
            <div className="absolute top-10 left-0 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3">

              <a
                href="/export-markets"
                className="block px-4 py-3 rounded-xl hover:bg-slate-50"
              >
                Export Markets
              </a>

              <a
                href="/product-catalogue"
                className="block px-4 py-3 rounded-xl hover:bg-slate-50"
              >
                Product Catalogue
              </a>

            </div>
          )}

        </div>

        <a
          href="/#contact"
          className="hover:text-emerald-600 transition"
        >
          Contact
        </a>

      </nav>

      {/* Desktop CTA */}

      <div className="hidden lg:flex items-center gap-3">

        <a
          href="/#contact"
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow-md"
        >
          Request RFQ
        </a>

      </div>

      {/* Mobile Menu Button */}

      <button
        className="lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

    </div>

  </div>

  {/* Mobile Menu */}

  {mobileOpen && (
    <div className="lg:hidden bg-white border-t">

      <div className="px-6 py-6 space-y-4">

        <a href="/" className="block">
          Home
        </a>

        <a href="/about" className="block">
          About
        </a>

        <a href="/contract-manufacturing" className="block">
          Contract Manufacturing
        </a>

        <a href="/private-label-pharmaceuticals" className="block">
          Private Label Manufacturing
        </a>

        <a href="/pharmaceutical-exporter-india" className="block">
          Pharmaceutical Exporter
        </a>

        <a href="/manufacturing-capabilities" className="block">
          Manufacturing Capabilities
        </a>

        <a href="/export-markets" className="block">
          Export Markets
        </a>

        <a href="/#contact" className="block">
          Contact
        </a>

        <a
          href="/#contact"
          className="inline-flex bg-emerald-600 text-white px-5 py-3 rounded-xl"
        >
          Request RFQ
        </a>

      </div>

    </div>
  )}

</header>

);
}
