import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Team: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const teamMembers = [
    {
      name: 'Sophie Martin',
      role: 'Architecte Directrice',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
      description: '20 ans d\'expérience en architecture contemporaine',
    },
    {
      name: 'Thomas Dubois',
      role: 'Architecte Senior',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      description: 'Spécialiste en architecture durable et écologique',
    },
    {
      name: 'Emma Laurent',
      role: 'Designer d\'intérieur',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
      description: 'Passionnée par les espaces fonctionnels et esthétiques',
    },
    {
      name: 'Lucas Moreau',
      role: 'Architecte Junior',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      description: 'Expert en modélisation 3D et visualisation',
    },
  ];

  return (
    <section
      id="equipe"
      ref={ref}
      className="py-20 md:py-32 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#7D7D7D] mb-4">
            Notre équipe
          </h2>
          <div className="w-24 h-1 bg-[#4A90E2] mx-auto mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des talents passionnés dédiés à la réalisation de vos projets
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-[#4A90E2]/90 to-transparent flex items-end p-6"
                >
                  <div className="text-white">
                    <p className="text-sm font-medium mb-2">{member.description}</p>
                  </div>
                </motion.div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#7D7D7D] mb-1">
                  {member.name}
                </h3>
                <p className="text-[#4A90E2] font-medium text-sm">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
