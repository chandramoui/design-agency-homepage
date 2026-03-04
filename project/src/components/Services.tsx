import { Palette, Code, Sparkles, TrendingUp } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="group bg-white p-8 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
      <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors duration-300">
        <div className="text-blue-500 group-hover:text-white transition-colors duration-300">
          {icon}
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function Services() {
  const services = [
    {
      icon: <Palette className="w-7 h-7" />,
      title: 'UI/UX Design',
      description: 'Crafting intuitive and engaging user experiences that delight your customers and drive conversions.'
    },
    {
      icon: <Code className="w-7 h-7" />,
      title: 'Web Development',
      description: 'Building responsive, fast, and scalable web applications using cutting-edge technologies.'
    },
    {
      icon: <Sparkles className="w-7 h-7" />,
      title: 'Branding',
      description: 'Creating memorable brand identities that resonate with your audience and stand out in the market.'
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      title: 'Digital Marketing',
      description: 'Developing data-driven marketing strategies to grow your online presence and reach your goals.'
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What We Do
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive suite of services to help your business thrive in the digital world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
