import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView, Variants } from 'framer-motion';

const Stats: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  const stats = [
    {
      value: "35%",
      label: "Taux de conversion",
      description: "Augmentation moyenne"
    },
    {
      value: "42%",
      label: "Panier moyen",
      description: "Augmentation des ventes"
    },
    {
      value: "89%",
      label: "Accessibilité",
      description: "Score WCAG 2.1"
    },
    {
      value: "95+",
      label: "Core Web Vitals",
      description: "Score de performance"
    }
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4">
        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="text-center px-6 py-8 rounded-lg hover:shadow-lg transition-shadow duration-300"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ 
                  duration: 0.8,
                  delay: 0.2 + (index * 0.1),
                  type: "spring",
                  stiffness: 100
                }}
                className="inline-flex items-center justify-center mb-4 w-20 h-20 rounded-full bg-red-50 text-red-600"
              >
                <span className="text-2xl font-bold">{stat.value}</span>
              </motion.div>
              
              <h3 className="text-xl font-semibold mb-2">{stat.label}</h3>
              <p className="text-gray-600">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
