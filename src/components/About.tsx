import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-20 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-10"></div>

          <div className="bg-card rounded-2xl shadow-soft-xl p-8 md:p-12">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Aspiring <span className="text-primary font-semibold">UI/UX Designer</span> and{' '}
              <span className="text-secondary font-semibold">Front-End Developer</span> with
              hands-on experience in Figma, HTML, CSS, and JavaScript.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Passionate about creating <span className="font-semibold">clean interfaces</span> and{' '}
              <span className="font-semibold">user-centered designs</span> that enhance digital
              experiences. I believe in the power of thoughtful design to solve real-world problems
              and create meaningful connections between users and technology.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
