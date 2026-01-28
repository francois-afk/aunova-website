import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Transform Your EHR?</h2>
        <p className="text-xl text-gray-300 mb-8">
          Let&apos;s discuss how Aunova can build a custom solution for your healthcare practice.
        </p>
        <Link href="/contact" className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition">
          Schedule a Consultation
        </Link>
      </div>
    </section>
  )
}
