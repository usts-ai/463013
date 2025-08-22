import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  content: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sophie Dupont",
      role: "Directrice Marketing",
      company: "Mode Express",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
      content: "Depuis que nous avons optimisé notre tunnel de vente avec cette solution, notre taux de conversion a augmenté de 35%. Le parcours d'achat fluide et la simplification du checkout ont complètement transformé notre boutique en ligne !"
    },
    {
      id: 2,
      name: "Thomas Laurent",
      role: "E-commerce Manager",
      company: "Tech Solutions",
      image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
      content: "Les améliorations apportées à nos fiches produits et à notre panier ont eu un impact immédiat sur nos ventes. Le support client est également exceptionnel, toujours disponible pour nous accompagner dans l'optimisation continue de notre site."
    },
    {
      id: 3,
      name: "Émilie Martin",
      role: "Fondatrice",
      company: "Eco Boutique",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
      content: "En tant que petite entreprise, nous avions besoin d'une solution professionnelle sans nous ruiner. Ce thème WooCommerce optimisé a dépassé toutes nos attentes avec son rapport qualité-prix imbattable et ses performances exceptionnelles."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const slideVariants = {
    hidden: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0
    }),
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -200 : 200,
      opacity: 0,
      transition: { duration: 0.5 }
    })
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } }
  };

  const quoteIconVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.5,
        delay: 0.3
      }
    }
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ce Que Nos Clients Disent</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez comment notre solution d'optimisation WooCommerce a aidé ces entreprises à transformer 
            leur expérience e-commerce et à augmenter leurs ventes.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto relative"
        >
          <div className="relative">
            <motion.div 
              variants={quoteIconVariants}
              className="absolute -top-10 -left-10 text-red-500 opacity-20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="currentColor" viewBox="0 0 16 16">
                <path d="M12 12a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1h-1.388c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 9 7.558V11a1 1 0 0 0 1 1h2Zm-6 0a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1H4.612c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 3 7.558V11a1 1 0 0 0 1 1h2Z"/>
              </svg>
            </motion.div>
            
            <div className="bg-white rounded-xl shadow-xl p-6 md:p-10">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div 
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="flex flex-col md:flex-row items-center"
                >
                  <div className="md:w-1/3 mb-6 md:mb-0 md:pr-8 flex justify-center">
                    <div className="relative">
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-red-100">
                        <img 
                          src={currentTestimonial.image} 
                          alt={currentTestimonial.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, type: "spring", stiffness: 500 }}
                        className="absolute -bottom-2 -right-2 bg-red-600 rounded-full w-8 h-8 flex items-center justify-center text-white"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                  
                  <div className="md:w-2/3 text-center md:text-left">
                    <p className="text-gray-700 text-lg mb-6 italic">
                      "{currentTestimonial.content}"
                    </p>
                    <div>
                      <h4 className="font-bold text-lg">{currentTestimonial.name}</h4>
                      <p className="text-gray-600">{currentTestimonial.role}, {currentTestimonial.company}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button 
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-3 h-3 rounded-full ${index === currentIndex ? 'bg-red-600' : 'bg-gray-300'}`}
                aria-label={`Voir témoignage ${index + 1}`}
              />
            ))}
          </div>
          
          <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-16 hidden md:block">
            <motion.button 
              onClick={handlePrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-800 hover:bg-red-600 hover:text-white transition-colors"
              aria-label="Témoignage précédent"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
          </div>
          
          <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-16 hidden md:block">
            <motion.button 
              onClick={handleNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-800 hover:bg-red-600 hover:text-white transition-colors"
              aria-label="Témoignage suivant"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
