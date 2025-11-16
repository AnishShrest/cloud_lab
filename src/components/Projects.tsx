import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Figma, Code2, Layout } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'SmartNotes App',
      subtitle: 'UI/UX Case Study',
      description:
        'Designed comprehensive mobile UI screens, wireframes, and interactive prototype for a note-taking application focused on user experience and intuitive navigation.',
      tech: ['Figma', 'Wireframing', 'Prototyping', 'Mobile UI'],
      icon: Figma,
      color: 'from-primary to-primary/70',
    },
    {
      title: 'Library Management System',
      subtitle: 'Dashboard UI',
      description:
        'Created a modern dashboard interface with student and admin views, featuring clean layouts, data visualization, and seamless user flow for library operations.',
      tech: ['Figma', 'Dashboard Design', 'UX Research'],
      icon: Layout,
      color: 'from-secondary to-secondary/70',
    },
    {
      title: 'Personal Portfolio Website',
      subtitle: 'Front-End Development',
      description:
        'Built a fully responsive portfolio website from scratch using HTML, CSS, and JavaScript, showcasing UI/UX design work with modern animations and clean code.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      icon: Code2,
      color: 'from-primary to-secondary',
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="projects" className="py-20 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore my recent work in UI/UX design and front-end development
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-card rounded-2xl overflow-hidden shadow-soft-lg hover:shadow-soft-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
              <div className="p-6 md:p-8">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-6 shadow-soft group-hover:scale-110 transition-transform duration-300`}
                >
                  <project.icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
                <p className="text-sm font-semibold text-primary mb-4">{project.subtitle}</p>
                <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-muted text-foreground text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full group/btn hover:bg-primary hover:text-primary-foreground hover:border-primary"
                  onClick={() => alert('Case study would be linked here')}
                >
                  View Case Study
                  <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
