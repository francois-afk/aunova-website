import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'About Aunova',
  description: 'Learn about our mission to revolutionize EHR software',
}

export default function About() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white">
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            About Aunova
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-600 mb-6">
              Aunova is dedicated to building bespoke Electronic Health Record (EHR) software that 
              meets the unique needs of healthcare providers.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              We believe that one-size-fits-all EHR solutions don&apos;t work for modern healthcare. 
              That&apos;s why we create custom, scalable EHR software tailored to your specific workflows 
              and requirements.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">What We Do</h2>
            <ul className="text-gray-600 mb-6 list-disc list-inside space-y-3">
              <li>Design and develop custom EHR systems from the ground up</li>
              <li>Integrate with existing healthcare systems and workflows</li>
              <li>Provide ongoing support and maintenance</li>
              <li>Ensure full compliance with healthcare regulations (HIPAA, etc.)</li>
              <li>Optimize for user experience and clinical efficiency</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Why Choose Aunova?</h2>
            <p className="text-gray-600">
              We understand healthcare. Our team brings deep expertise in medical workflows, 
              regulatory compliance, and technology. We partner with you to create EHR solutions 
              that improve patient care and operational efficiency.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
