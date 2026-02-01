export default function CTASection() {
  return (
    <section className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center animate-fade-in">
        <h2 className="text-4xl font-bold mb-6 animate-slide-up">Ready to Simplify Your EHR?</h2>
        <p className="text-xl text-gray-300 mb-8 animate-slide-up animate-delay-100">
          See how Aunova&apos;s modular approach can work for your practice.
        </p>
        <Link href="/contact" className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition">
          Get in Touch
        </Link>
      </div>
    </section>
  )
}

import Link from 'next/link'
