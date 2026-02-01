export default function FeaturesSection() {
  const features = [
    {
      title: 'Modular Design',
      description: 'Choose only the features your practice needs. Scale from solo practices to large organizations.',
      icon: '🧩',
    },
    {
      title: 'Patient Data Management',
      description: 'Capture, organize, and access patient information securely and efficiently.',
      icon: '📋',
    },
    {
      title: 'Appointment Scheduling',
      description: 'Intuitive scheduling system that reduces no-shows and optimizes clinic flow.',
      icon: '📅',
    },
    {
      title: 'AI Integration',
      description: 'Leverage AI to assist with diagnosis suggestions and workflow optimization.',
      icon: '🤖',
    },
    {
      title: 'Data Analytics',
      description: 'Understand patient trends and practice performance with actionable insights.',
      icon: '📊',
    },
    {
      title: 'Easy to Use',
      description: 'Intuitive interface that clinicians actually want to use. No steep learning curve.',
      icon: '✨',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Built for Your Practice</h2>
          <p className="text-xl text-gray-600">
            Choose the features you need, pay for only what you use
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className={`p-8 bg-gray-50 rounded-lg hover:shadow-lg transition animate-slide-up ${index === 0 ? '' : `animate-delay-${(index % 3) * 100}`}`}>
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
