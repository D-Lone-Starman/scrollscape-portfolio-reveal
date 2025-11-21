import { ExternalLink, Github } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useLanguage } from '../contexts/LanguageContext';
import { useEffect, useRef } from 'react';
import modelViewerImage from '../assets/3d-model-viewer.png';
import bookverseImage from '../assets/bookverse-ecommerce.png';
import loja3dImage from '../assets/loja-3d-ecommerce.png';

const SkillsProjectsSection = () => {
  const { isVisible, setElement } = useScrollAnimation();
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      setElement(sectionRef.current);
    }
  }, [setElement]);

  const skillCategories = [
    {
      title: t('skills.category.frontend'),
      skills: ['React', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      title: t('skills.category.3d'),
      skills: ['Three.js', 'WebGL', 'R3F (React Three Fiber)'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: t('skills.category.backend'),
      skills: ['Firebase', 'Authentication', 'Database Management'],
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  const projects = [
    {
      title: t('projects.dashboard.title'),
      description: t('projects.dashboard.description'),
      technologies: ["React", "Three.js", "WebGL", "TypeScript"],
      gradient: "from-purple-500 to-pink-500",
      image: loja3dImage,
      githubUrl: "https://github.com/D-Lone-Starman/rep-aula-JS",
      liveUrl: "https://github.com/D-Lone-Starman/rep-aula-JS"
    },
    {
      title: t('projects.bookverse.title'),
      description: t('projects.bookverse.description'),
      technologies: ["React", "Firebase", "CSS3", "JavaScript"],
      gradient: "from-cyan-500 to-blue-500",
      image: bookverseImage,
      githubUrl: "https://github.com/D-Lone-Starman/Projetofinal-Estrella",
      liveUrl: "https://projeto-final-c21d3.web.app/"
    },
    {
      title: t('projects.viewer.title'),
      description: t('projects.viewer.description'),
      technologies: ["React", "Three.js", "WebGL", "TypeScript"],
      gradient: "from-green-500 to-teal-500",
      image: modelViewerImage,
      githubUrl: "https://github.com/D-Lone-Starman/poly-gallery-hub",
      liveUrl: "https://poly-gallery-hub.vercel.app/"
    }
  ];

  return (
    <section ref={sectionRef} id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              {t('skills.title')}
            </span>
          </h2>
          <p className="text-center text-gray-300 mb-16 max-w-2xl mx-auto">
            {t('skills.subtitle')}
          </p>

          {/* Skills Categories */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {skillCategories.map((category, index) => (
              <div
                key={category.title}
                className={`transition-all duration-1000 ${
                  isVisible 
                    ? 'animate-fade-in-up' 
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 h-full">
                  <h3 className={`text-xl font-bold mb-4 bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-white/10 rounded-full text-sm text-white border border-white/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Projects Section */}
          <div id="projects" className="mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-center mb-4">
              <span className="bg-gradient-to-r from-pink-400 to-red-500 bg-clip-text text-transparent">
                {t('projects.title')}
              </span>
            </h3>
            <p className="text-center text-gray-300 mb-12">
              {t('projects.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={project.title}
                className={`transition-all duration-1000 ${
                  isVisible 
                    ? 'animate-scale-in' 
                    : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${index * 200 + 400}ms` }}
              >
                <div className="group bg-white/5 backdrop-blur-lg rounded-xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col">
                  <div className={`h-48 ${project.image ? 'bg-black/40' : `bg-gradient-to-br ${project.gradient}`} relative overflow-hidden`}>
                    {project.image ? (
                      <img 
                        src={project.image} 
                        alt={`${project.title} - ${project.description.substring(0, 60)}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-24 h-24 border-2 border-white/30 rounded-lg flex items-center justify-center">
                            <div className="w-12 h-12 bg-white/20 rounded backdrop-blur-sm"></div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                    <p className="text-gray-300 mb-4 text-sm leading-relaxed flex-grow">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span 
                          key={tech}
                          className="px-2 py-1 bg-white/10 rounded text-xs text-gray-300 border border-white/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex space-x-4">
                      <a 
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors"
                      >
                        <Github size={16} />
                        <span className="text-sm">{t('projects.viewCode')}</span>
                      </a>
                      <a 
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <ExternalLink size={16} />
                        <span className="text-sm">{t('projects.viewProject')}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsProjectsSection;
