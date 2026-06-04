"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function RFQForm() {
const [loading, setLoading] = useState(false);
const [submitted, setSubmitted] = useState(false);

const [formData, setFormData] = useState({
name: "",
company: "",
country: "",
email: "",
whatsapp: "",
product: "",
quantity: "",
market: "",
comments: "",
});

const handleChange = (
e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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

try {
  await emailjs.send(
    "service_swqpafo",
    "template_2r49fng",
    formData,
    "wCbpXs-N8BzoKJK4-"
  );

  setSubmitted(true);
} catch (error) {
  console.error(error);
  alert("Unable to submit RFQ.");
} finally {
  setLoading(false);
}

};

return ( <section className="py-24 bg-slate-50"> <div className="max-w-4xl mx-auto px-6">

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-slate-900">
        Request a Quotation
      </h2>

      <p className="mt-4 text-slate-600">
        Looking for pharmaceutical products,
        contract manufacturing or private label solutions?
        Submit your requirement and our export team
        will contact you.
      </p>
    </div>

    {!submitted ? (
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl shadow-lg p-8 space-y-5"
      >

        <input
          type="text"
          name="name"
          placeholder="Full Name *"
          required
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        />

        <input
          type="text"
          name="company"
          placeholder="Company Name *"
          required
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        />

        <input
          type="text"
          name="country"
          placeholder="Country *"
          required
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address *"
          required
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        />

        <input
          type="text"
          name="whatsapp"
          placeholder="WhatsApp Number *"
          required
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        />

        <input
          type="text"
          name="product"
          placeholder="Product Requirement *"
          required
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        />

        <input
          type="text"
          name="quantity"
          placeholder="Required Quantity"
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        />

        <input
          type="text"
          name="market"
          placeholder="Target Market"
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        />

        <textarea
          name="comments"
          placeholder="Additional Comments"
          rows={4}
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-900 text-white py-4 rounded-xl font-semibold hover:bg-blue-800 transition"
        >
          {loading
            ? "Submitting..."
            : "Submit RFQ"}
        </button>

      </form>
    ) : (
      <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
        <div className="text-3xl mb-4">
          ✓
        </div>

        <h3 className="text-2xl font-bold">
          RFQ Submitted Successfully
        </h3>

        <p className="mt-4 text-slate-600">
          Thank you for your enquiry.
          Our export team will review your
          requirement and contact you within
          24 hours.
        </p>
      </div>
    )}
  </div>
</section>

);
}
