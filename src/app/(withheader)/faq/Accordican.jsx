"use client";

import React, { useEffect, useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState(0);
  const [faqData, setFaqData] = useState([]);

 

  useEffect(() => {
    const websiteApiUrl = process.env.NEXT_PUBLIC_API_URL || '';
    const adminApiUrl = websiteApiUrl.replace('/api/website/', '/api/admin/');

    if (!adminApiUrl) return;

    fetch(`${adminApiUrl}faq/view`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ limit: 100 }),
    })
      .then((response) => response.json())
      .then((result) => {
        setFaqData((result._data || []).filter((faq) => faq.status));
      })
      .catch(() => {
        setFaqData([]);
      });
  }, []);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-10 bg-white">
      <div className="max-w-[1159px] mx-auto px-4">
        <div className="space-y-2">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`overflow-hidden transition-all duration-300 rounded-none
                ${
                  openIndex === index
                    ? "border border-[#d4ab74]"
                    : "border border-[#f1f1f1]"
                }`}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className={`w-full flex items-center justify-between px-5 py-4 text-left transition-all duration-300
                  ${
                    openIndex === index
                      ? "bg-[#f5f5f5] border-b border-[#d4ab74]"
                      : "bg-[#f7f7f7]"
                  }`}
              >
                <h2
                  className={`text-[15px] font-semibold leading-normal
                    ${
                      openIndex === index
                        ? "text-[#d4ab74]"
                        : "text-black"
                    }`}
                >
                  {item.question}
                </h2>

                <span
                  className={`text-[18px]
                    ${
                      openIndex === index
                        ? "text-[#d4ab74]"
                        : "text-[#c8c8c8]"
                    }`}
                >
                  {openIndex === index ? <FiMinus /> : <FiPlus />}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300
                  ${
                    openIndex === index
                      ? "max-h-[250px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
              >
                <div className="px-5 py-5 bg-white">
                  <p className="text-[15px] leading-8 text-[#666666]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
