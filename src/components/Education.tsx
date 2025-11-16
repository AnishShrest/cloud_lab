import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, BookOpen } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="py-20 md:py-32 bg-section-bg" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-soft-xl hover:shadow-soft-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 shadow-soft">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Bachelor in Computer Science/IT
                </h3>
                <p className="text-primary font-semibold mb-4">Ongoing</p>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <BookOpen className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-foreground font-semibold mb-1">Focus Areas:</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-muted text-foreground text-sm font-medium rounded-full">
                          UI/UX Design
                        </span>
                        <span className="px-3 py-1 bg-muted text-foreground text-sm font-medium rounded-full">
                          Front-End Development
                        </span>
                        <span className="px-3 py-1 bg-muted text-foreground text-sm font-medium rounded-full">
                          Human-Computer Interaction
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Pursuing comprehensive studies in computer science with specialized focus on
                    user interface design, front-end web technologies, and human-computer
                    interaction principles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
