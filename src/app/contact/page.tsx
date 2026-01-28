import Navigation from '@/components/Navigation'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Contact Aunova',
  description: 'Get in touch with our team to discuss your EHR needs',
}

export default function Contact() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gray-50">
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Have questions about our EHR solutions? We&apos;d love to hear from you. 
            Fill out the form below and we&apos;ll get back to you shortly.
          </p>
          
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  )
}
