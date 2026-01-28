export default function FeaturesSection() {
  const features = [
    {
      title: 'Customized Design',
      description: 'Built specifically for your workflows, not a generic solution.',
      icon: '⚙️',
    },
    {
      title: 'HIPAA Compliant',
      description: 'Full compliance with healthcare regulations and security standards.',
      icon: '🔒',
    },
    {
      title: 'Seamless Integration',
      description: 'Integrates with your existing systems and processes.',
      icon: '🔗',
    },
    {
      title: 'Expert Support',
      description: 'Dedicated support team with healthcare technology expertise.',
      icon: '👥',
    },
    {
      title: 'Scalable Infrastructure',
      description: 'Grows with your practice without compromising performance.',
      icon: '📈',
    },
    {
      title: 'User-Centric Interface',
      description: 'Intuitive design that clinicians love and adopt quickly.',
      icon: '💡',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Aunova?</h2>
          <p className="text-xl text-gray-600">
            We deliver EHR solutions that work for your practice
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 bg-gray-50 rounded-lg hover:shadow-lg transition">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
