"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaTimes } from "react-icons/fa";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function PortfolioDownloadModal({
  isOpen,
  onClose,
}: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    whatsapp: "",
    country: "",
  });

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await emailjs.send(
        "service_swqpafo",
        "template_w6t9e1x",
        {
          name: formData.name,
          company: formData.company,
          email: formData.email,
          whatsapp: formData.whatsapp,
          country: formData.country,
        },
        "wCbpXs-N8BzoKJK4-"
      );

      setSubmitted(true);

    } catch (err) {
      console.error(err);

      setError(
        "Unable to submit details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.65)",
        zIndex: 99999,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "#ffffff",
          borderRadius: "20px",
          padding: "30px",
          position: "relative",
          margin: "20px",
          boxShadow:
            "0 25px 50px rgba(0,0,0,0.25)",
        }}
      >
        <button
          onClick={() => {
            setSubmitted(false);
            setError("");
            onClose();
          }}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            color: "#64748b",
            fontSize: "18px",
            background: "transparent",
            border: "none",
            cursor: "pointer",
          }}
        >
          <FaTimes />
        </button>

        <h2
          style={{
            textAlign: "center",
            color: "#0f172a",
            fontSize: "30px",
            fontWeight: "700",
            marginBottom: "10px",
          }}
        >
          Access Product Portfolio
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#64748b",
            marginBottom: "25px",
          }}
        >
          Get instant access to our pharmaceutical
          portfolio covering 500+ products.
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="whatsapp"
              placeholder="WhatsApp Number"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="country"
              placeholder="Country"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            {error && (
              <div
                style={{
                  color: "#dc2626",
                  textAlign: "center",
                  fontSize: "14px",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading
                  ? "#94a3b8"
                  : "#0f3d91",
                color: "#ffffff",
                border: "none",
                borderRadius: "12px",
                padding: "14px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              {loading
                ? "Submitting..."
                : "Submit Details"}
            </button>

            <p
              style={{
                fontSize: "12px",
                color: "#94a3b8",
                textAlign: "center",
              }}
            >
              Your information will only be used for
              business communication and product enquiries.
            </p>
          </form>
        ) : (
          <div
            style={{
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "#16a34a",
                fontWeight: "700",
                fontSize: "20px",
                marginBottom: "10px",
              }}
            >
              ✓ Details Submitted Successfully
            </div>

            <p
              style={{
                color: "#64748b",
                marginBottom: "25px",
              }}
            >
              Thank you for your interest in Alaska
              Mediscience.
            </p>

            <a
              href="/catalogue/Alaska-Mediscience-Product-Portfolio.pdf"
              download
              style={{
                display: "inline-block",
                background: "#16a34a",
                color: "#ffffff",
                padding: "14px 24px",
                borderRadius: "12px",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Download Product Portfolio
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "14px",
  border: "1px solid #cbd5e1",
  borderRadius: "12px",
  color: "#0f172a",
  fontSize: "15px",
  background: "#ffffff",
};