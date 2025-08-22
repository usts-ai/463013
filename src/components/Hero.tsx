import React, { useRef, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
      } 
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const buttonVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.4, delay: 0.8 } },
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95 }
  };

  const scrollDownVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { 
      opacity: 1, 
      y: [0, 10, 0], 
      transition: { 
        delay: 1.2,
        duration: 1.5, 
        repeat: Infinity,
        repeatType: "loop" 
      } 
    }
  };

  return (
    <div className="relative h-screen">
      {/* Image de fond avec effet parallax */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/6214476/pexels-photo-6214476.jpeg" 
          alt="E-commerce background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-40"></div>
      </div>
      
      {/* Contenu du hero */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <motion.div 
            ref={ref}
            className="max-w-3xl"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <motion.span 
              className="inline-block px-4 py-1 bg-red-600 text-white text-sm font-medium rounded-full mb-4"
              variants={itemVariants}
            >
              Nouvelle collection
            </motion.span>
            
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
              variants={itemVariants}
            >
              Optimisez votre <span className="text-red-500">tunnel de vente</span> avec notre thème WooCommerce
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-100 mb-8"
              variants={itemVariants}
            >
              Une expérience d'achat fluide et intuitive, des fiches produits attractives et un processus de paiement simplifié pour augmenter votre taux de conversion.
            </motion.p>
            
            <motion.div
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              <motion.button
                className="px-8 py-4 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Découvrir la boutique
              </motion.button>
              
              <motion.button
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-black transition-colors"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Icône de défilement vers le bas */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        variants={scrollDownVariants}
        initial="hidden"
        animate="visible"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </div>
  );
};

export default Hero;
