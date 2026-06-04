"use client";

import { useState } from "react";
import PortfolioDownloadModal from "./PortfolioDownloadModal";

export default function ProductPortfolioCTA() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenModal(true)}
        className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold shadow-md hover:bg-slate-100 transition"
      >
        Access Product Portfolio
      </button>

      <PortfolioDownloadModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
}