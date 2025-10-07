import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import TopNavbar from '@/components/layouts/TopNavbar';
import Footer from '@/components/landing/Footer';
import { Card, CardContent } from '@/components/ui/card';

const teamMembers = [
  {
    name: 'Rohan Grover',
    title: 'Founder',
    linkedin: 'https://www.linkedin.com/in/rohangrover0610/',
  },
  {
    name: 'Gaurav Kumar',
    title: 'Co-Founder',
    linkedin: 'https://www.linkedin.com/in/gaurav-kumar-502371216/',
  },
  {
    name: 'Ujjawal Bisht',
    title: 'Chief Advisor',
    linkedin: 'https://www.linkedin.com/in/ujjawal-bisht?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  },
  {
    name: 'Ansh Verma',
    title: 'Supporting Director',
    linkedin: 'https://www.linkedin.com/in/ansh-verma-casanova?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  },
];

const Team: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <TopNavbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Meet the People Behind Zero Waste Mart
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A passionate team committed to reducing waste and sharing value.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-purple-200 overflow-hidden">
                <CardContent className="p-6 text-center">
                  {/* Profile Image Placeholder */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="mx-auto mb-4 h-32 w-32 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg"
                  >
                    {member.name.charAt(0)}
                  </motion.div>

                  {/* Name */}
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>

                  {/* Title */}
                  <p className="text-purple-600 font-medium mb-4">
                    {member.title}
                  </p>

                  {/* LinkedIn Link */}
                  <motion.a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Linkedin className="h-5 w-5" />
                    <span className="text-sm font-medium">LinkedIn</span>
                  </motion.a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Team;
