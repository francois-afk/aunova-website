import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'About Aunova',
  description: 'Learn about our modular approach to EHR software',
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
          
          <div className="space-y-8 text-gray-700">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">The Problem</h2>
              <p className="text-lg mb-4">
                The healthcare industry is flooded with EHR software solutions. Many are free or low-cost, but they share a common problem: they&apos;re complicated, confusing, and overwhelming for users.
              </p>
              <p className="text-lg">
                Clinicians and staff struggle to navigate overly complex interfaces. Features pile up unnecessarily, slowing down workflows instead of improving them. Users spend more time fighting the software than actually seeing patients.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Solution: Modular Design</h2>
              <p className="text-lg mb-4">
                We built Aunova with a fundamentally different approach: <strong>modularity</strong>. Your EHR should be tailored to your practice, not the other way around.
              </p>
              <p className="text-lg mb-6">
                With Aunova, you choose exactly the features your practice needs:
              </p>
              <ul className="text-lg space-y-3 list-disc list-inside mb-4">
                <li><strong>Patient Data Management</strong> - Core patient records and history</li>
                <li><strong>Appointment Scheduling</strong> - Streamlined booking and clinic management</li>
                <li><strong>AI Integration</strong> - Intelligent assistance with diagnostics and workflows</li>
                <li><strong>Data Analytics</strong> - Track patient trends and practice performance</li>
                <li>And more, as your practice evolves</li>
              </ul>
              <p className="text-lg">
                Start simple. Scale gradually. Pay only for what you use.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for Any Size</h2>
              <p className="text-lg mb-4">
                Whether you&apos;re a solo GP practice or a large medical center with 20+ doctors and even more nurses, Aunova adapts to your needs.
              </p>
              <p className="text-lg">
                Small practice? Keep it lean with just patient records and scheduling. Growing organization? Add analytics, AI integration, and advanced features as you expand. The system grows with you without unnecessary complexity.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Aunova?</h2>
              <ul className="text-lg space-y-3 list-disc list-inside">
                <li><strong>Simplicity First</strong> - Intuitive interfaces that clinicians actually want to use</li>
                <li><strong>Modular Pricing</strong> - You only pay for the features you need</li>
                <li><strong>Scalability</strong> - Grows seamlessly as your practice grows</li>
                <li><strong>Healthcare Focused</strong> - Built by people who understand clinical workflows</li>
                <li><strong>Easy to Use</strong> - No steep learning curve, minimal training required</li>
              </ul>
            </div>

            <div className="bg-emerald-50 p-8 rounded-lg border border-emerald-200 mt-12">
              <p className="text-lg text-gray-700">
                We believe that great EHR software shouldn&apos;t be complicated. It should get out of the way and let clinicians focus on what matters: patient care.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
