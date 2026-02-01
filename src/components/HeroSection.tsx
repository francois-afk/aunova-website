import Link from 'next/link'
import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <div className="text-left animate-slide-left">
            <div className="flex flex-col items-center justify-center animate-slide-up">
              <h1 className="text-5xl md:text-6xl font-bold whitespace-nowrap leading-none">
                We build EHR software
              </h1>
              <p className="text-3xl md:text-4xl font-semibold text-emerald-100 leading-none">
                so that you don&apos;t have to
              </p>
            </div>
            <div className="mb-8"></div>
          </div>

          {/* Right side - Image */}
          <div className="relative h-96 lg:h-full min-h-96 animate-slide-right">
            <Image
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=600&fit=crop"
              alt="Modern clinic workspace"
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
