"use client";

import { useState, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
const [mobileOpen, setMobileOpen] = useState(false);
const [productsOpen, setProductsOpen] = useState(false);
const [servicesOpen, setServicesOpen] = useState(false);
const [manufacturingOpen, setManufacturingOpen] = useState(false);
const timeoutRef = useRef<NodeJS.Timeout | null>(null);

const handleEnter = (
  setter: React.Dispatch<React.SetStateAction<boolean>>
) => {
  if (timeoutRef.current) {
    clearTimeout(timeoutRef.current);
  }

  setter(true);
};

const handleLeave = (
  setter: React.Dispatch<React.SetStateAction<boolean>>
) => {
  timeoutRef.current = setTimeout(() => {
    setter(false);
  }, 250);
};
return (
<>
{/* Top Bar */}

  <div className="bg-blue-900 text-white text-xs text-center py-2">
    WHO GMP • EU GMP • PIC/S GMP Compliant Manufacturing | Exporting to Global Markets
  </div>

  {/* Navbar */}

  <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">

    <div className="max-w-[1400px] mx-auto px-6">

      <div className="flex items-center justify-between h-14">

        {/* Logo */}

        <a href="/" className="flex-shrink-4">
          <img
            src="/logo.png"
            alt="Alaska Mediscience"
            className="h-14 w-auto"
          />
        </a>

        {/* Desktop Menu */}

        <nav className="flex items-center gap-8 text-md font-medium text-slate-700">

          <a href="/about" className="hover:text-emerald-600 transition">
            About Us
          </a>

          {/* Products */}

          <div
            className="relative"
            onMouseEnter={() => handleEnter(setProductsOpen)}
onMouseLeave={() => handleLeave(setProductsOpen)}
          >
            <button className="flex items-center gap-1 hover:text-emerald-600 transition">
              Products <ChevronDown size={16} />
            </button>

            {productsOpen && (
              <div className="absolute top-10 left-0 w-64 bg-white border rounded-2xl shadow-xl p-3">
                <a href="/product-catalogue" className="block px-4 py-3 rounded-lg hover:bg-slate-50">
                  Product Catalogue
                </a>
                <a href="/#therapeutic-areas" className="block px-4 py-3 rounded-lg hover:bg-slate-50">
                  Therapeutic Areas
                </a>
                <a href="/#dosage-forms" className="block px-4 py-3 rounded-lg hover:bg-slate-50">
                  Dosage Forms
                </a>
              </div>
            )}
          </div>

          {/* Services */}

          <div
            className="relative"
            onMouseEnter={() => handleEnter(setServicesOpen)}
            onMouseLeave={() => handleLeave(setServicesOpen)}
          >
            <button className="flex items-center gap-1 hover:text-emerald-600 transition">
              Services <ChevronDown size={16} />
            </button>

            {servicesOpen && (
              <div className="absolute top-10 left-0 w-72 bg-white border rounded-2xl shadow-xl p-3">
                <a href="/contract-manufacturing" className="block px-4 py-3 rounded-lg hover:bg-slate-50">
                  Contract Manufacturing
                </a>
                <a href="/private-label-pharmaceuticals" className="block px-4 py-3 rounded-lg hover:bg-slate-50">
                  Private Label Manufacturing
                </a>
                <a href="/pharmaceutical-exporter-india" className="block px-4 py-3 rounded-lg hover:bg-slate-50">
                  Pharmaceutical Export
                </a>
              </div>
            )}
          </div>

          {/* Manufacturing */}

          <div
            className="relative"
            onMouseEnter={() => handleEnter(setManufacturingOpen)}
            onMouseLeave={() => handleLeave(setManufacturingOpen)}
          >
            <button className="flex items-center gap-1 hover:text-emerald-600 transition">
              Manufacturing <ChevronDown size={16} />
            </button>

            {manufacturingOpen && (
              <div className="absolute top-10 left-0 w-72 bg-white border rounded-2xl shadow-xl p-3">
                <a href="/manufacturing-capabilities" className="block px-4 py-3 rounded-lg hover:bg-slate-50">
                  Manufacturing Capabilities
                </a>
                <a href="/certifications" className="block px-4 py-3 rounded-lg hover:bg-slate-50">
                  Certifications
                </a>
              </div>
            )}
          </div>

          <a href="/export-markets" className="hover:text-emerald-600 transition">
            Global Presence
          </a>

          <a href="/#contact" className="hover:text-emerald-600 transition">
            Contact Section
          </a>

        </nav>

        {/* CTA Buttons */}

        <div className="hidden lg:flex items-center gap-3">

                  <a
            href="/#contact"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition"
          >
            WhatsApp
          </a>

        </div>

        {/* Mobile Button */}

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

    </div>

  </header>
</>

);
}
