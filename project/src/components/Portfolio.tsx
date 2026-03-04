import { ExternalLink } from 'lucide-react';

interface ProjectProps {
  title: string;
  category: string;
  imageUrl: string;
}

function ProjectCard({ title, category, imageUrl }: ProjectProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer h-80 bg-gray-200">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>

      <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">{category}</span>
        <h3 className="text-white text-2xl font-bold mt-2">{title}</h3>

        <div className="flex items-center gap-2 mt-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-sm">View Project</span>
          <ExternalLink className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  const projects = [
    {
      title: 'EcoShop Platform',
      category: 'E-Commerce',
      imageUrl: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'FinTech Dashboard',
      category: 'Web App',
      imageUrl: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Wellness Studio',
      category: 'Branding',
      imageUrl: 'https://images.pexels.com/photos/3822843/pexels-photo-3822843.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'TravelMate App',
      category: 'Mobile Design',
      imageUrl: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'CloudSync Platform',
      category: 'SaaS Product',
      imageUrl: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Artisan Bakery',
      category: 'Website',
      imageUrl: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Recent Work
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore some of our favorite projects that showcase our passion for design and innovation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              category={project.category}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
