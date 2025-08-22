import React from 'react';
import { motion } from 'framer-motion';

const CallToAction: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-red-600 to-red-500 relative overflow-hidden">
      {/* Cercles décoratifs en arrière-plan */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-5 rounded-full transform -translate-x-1/3 translate-y-1/3"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center justify-between"
        >
          <motion.div variants={itemVariants} className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Prêt à transformer votre boutique WooCommerce ?
            </h2>
            <p className="text-white text-opacity-90 text-lg mb-6">
              Optimisez votre tunnel de vente, améliorez l'expérience utilisateur et augmentez vos conversions avec notre solution complète pour WooCommerce.
            </p>
            
            <ul className="space-y-3 mb-8">
              {[
                "Pages produit optimisées et attractives",
                "Panier et tunnel d'achat fluidifiés",
                "Processus de paiement simplifié",
                "Analyses de performance intégrées"
              ].map((item, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-start text-white"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (index * 0.1) }}
                  viewport={{ once: true }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-red-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Demander un devis
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-red-600 transition-colors"
              >
                Voir la démo
              </motion.button>
            </div>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="lg:w-1/2"
          >
            <div className="relative">
              <div className="bg-white p-6 rounded-lg shadow-xl">
                <h3 className="text-xl font-semibold mb-4">Contactez-nous</h3>
                
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                      <input 
                        type="text" 
                        id="name" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" 
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" 
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Entreprise</label>
                    <input 
                      type="text" 
                      id="company" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" 
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea 
                      id="message" 
                      rows={4} 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500" 
                      placeholder="Comment pouvons-nous vous aider ?"
                    ></textarea>
                  </div>
                  
                  <div className="flex items-center">
                    <input 
                      type="checkbox" 
                      id="terms" 
                      className="h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500" 
                    />
                    <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                      J'accepte les conditions d'utilisation et la politique de confidentialité
                    </label>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full px-6 py-3 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors"
                  >
                    Envoyer ma demande
                  </motion.button>
                </form>
                
                <p className="text-sm text-gray-500 mt-4 text-center">
                  Nous vous répondrons sous 24 heures ouvrables.
                </p>
              </div>
              
              {/* Éléments décoratifs */}
              <div className="absolute -top-3 -right-3 w-16 h-16 bg-yellow-400 rounded-lg -z-10 transform rotate-6"></div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-blue-500 rounded-lg -z-10 transform -rotate-6"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
