'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "How do I get a Referral Code?",
      answer: "You can get a referral code by signing up and accessing your dashboard."
    },
    {
      question: "Do I get rewarded in tokens or ETH when I refer buyers?",
      answer: "You receive your rewards in ETH instantly once someone you refer makes a transaction!"
    },
    {
      question: "How do I get a Referral Code?",
      answer: "You can get a referral code by signing up and accessing your dashboard."
    }
  ];

  return (
    <div className="min-h-screen bg-[#071624]">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-12 md:py-20 lg:py-24">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            {/* Left Content */}
            <div className="relative z-10">
              <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                Trusted Multi-Chain <span className="text-yellow-400">DEX</span> Platform
              </h1>
              <p className="mb-8 text-lg text-gray-400 md:text-xl">
                Trade, earn, and own crypto on the all-in-one multi-chain DEX
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  className="rounded-full bg-yellow-400 px-8 py-3 font-semibold text-gray-900 transition-colors hover:bg-yellow-300"
                >
                  Connect Wallet
                </button>
                <Link href="/api-demo">
                  <button
                    type="button"
                    className="rounded-full border-2 border-yellow-400 px-8 py-3 font-semibold text-yellow-400 transition-colors hover:bg-yellow-400/10"
                  >
                    View API Demo
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Moon Graphic */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br from-yellow-300 to-yellow-500 opacity-20 blur-3xl md:h-[400px] md:w-[400px]"></div>
              <div className="relative h-[250px] w-[250px] rounded-full bg-linear-to-br from-yellow-300 to-yellow-500 shadow-2xl shadow-yellow-500/50 md:h-[350px] md:w-[350px]"></div>
              <div className="absolute left-8 top-8 h-4 w-4 rounded-full bg-white/30"></div>
              <div className="absolute right-12 top-1/4 h-3 w-3 rounded-full bg-white/40"></div>
              <div className="absolute bottom-16 left-16 h-2 w-2 rounded-full bg-white/50"></div>
            </div>
          </div>
        </div>

        {/* Decorative Stars */}
        <div className="absolute left-1/4 top-20 h-1 w-1 rounded-full bg-yellow-300"></div>
        <div className="absolute right-1/3 top-32 h-1 w-1 rounded-full bg-yellow-300"></div>
        <div className="absolute bottom-20 left-1/3 h-1 w-1 rounded-full bg-yellow-300"></div>
      </section>

      {/* Comparison Table Section */}
      <section className="px-4 py-12 md:py-20">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-4xl">
            Why <span className="text-yellow-400">MoonEX</span> ?
          </h2>

          <div className="overflow-x-auto rounded-2xl bg-white/5 p-6 backdrop-blur-sm">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-4 text-left text-lg font-semibold text-yellow-400">Comparison</th>
                  <th className="pb-4 text-center text-lg font-semibold text-yellow-400">MoonEX</th>
                  <th className="pb-4 text-center text-lg font-semibold text-pink-400">Uniswap</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-4 text-gray-300">1. Point no one</td>
                  <td className="py-4 text-center">
                    <span className="text-green-400">✓</span>
                  </td>
                  <td className="py-4 text-center">
                    <span className="text-red-400">✗</span>
                  </td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 text-gray-300">2. Point no two this</td>
                  <td className="py-4 text-center">
                    <span className="text-green-400">✓</span>
                  </td>
                  <td className="py-4 text-center">
                    <span className="text-red-400">✗</span>
                  </td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 text-gray-300">3. Point no two this</td>
                  <td className="py-4 text-center">
                    <span className="text-green-400">✓</span>
                  </td>
                  <td className="py-4 text-center">
                    <span className="text-red-400">✗</span>
                  </td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 text-gray-300">4. Point no two this</td>
                  <td className="py-4 text-center">
                    <span className="text-green-400">✓</span>
                  </td>
                  <td className="py-4 text-center">
                    <span className="text-red-400">✗</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 text-gray-300">5. Point no two this</td>
                  <td className="py-4 text-center">
                    <span className="text-green-400">✓</span>
                  </td>
                  <td className="py-4 text-center">
                    <span className="text-red-400">✗</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-12 md:py-20">
        <div className="container mx-auto">
          <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-4xl">
            Our <span className="text-yellow-400">Features</span>
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition-all hover:bg-white/10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/20">
                <svg className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">Cheapest TXs</h3>
              <p className="text-sm text-gray-400">
                Exchange popular digital currencies at the cheapest possible transaction price
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition-all hover:bg-white/10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/20">
                <svg className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">CerTIK</h3>
              <p className="text-sm text-gray-400">
                We are Audited by CertiK. CertiK is the leading security-focused ranking platform to
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition-all hover:bg-white/10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/20">
                <svg className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">No Contract Fees</h3>
              <p className="text-sm text-gray-400">
                No contract fees and no hidden charges. Trade with transparency and fairness
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition-all hover:bg-white/10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/20">
                <svg className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">CrossDex Support</h3>
              <p className="text-sm text-gray-400">
                Support for multiple blockchain networks and seamless cross-chain transactions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-12 md:py-20">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-yellow-400 md:text-4xl">FAQs</h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-xl bg-white/5 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-medium text-white">{faq.question}</span>
                  <svg
                    className={`h-5 w-5 text-yellow-400 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="border-t border-gray-700 px-6 pb-6 pt-4">
                    <p className="text-gray-400">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
