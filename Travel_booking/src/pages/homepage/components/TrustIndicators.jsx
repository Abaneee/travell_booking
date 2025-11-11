import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustIndicators = () => {
  const securityCertifications = [
  {
    id: 1,
    name: "SSL Secured",
    icon: "Shield",
    description: "256-bit encryption",
    status: "verified"
  },
  {
    id: 2,
    name: "PCI Compliant",
    icon: "CreditCard",
    description: "Secure payments",
    status: "verified"
  },
  {
    id: 3,
    name: "ISO 27001",
    icon: "Award",
    description: "Security certified",
    status: "verified"
  },
  {
    id: 4,
    name: "24/7 Support",
    icon: "Headphones",
    description: "Always available",
    status: "active"
  }];


  const operatorPartners = [
  {
    id: 1,
    name: "Premium Express",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1768fddc1-1762765598776.png",
    logoAlt: "Premium Express logo with blue and white design featuring stylized bus icon",
    rating: 4.9,
    routes: 156,
    safety: "A+"
  },
  {
    id: 2,
    name: "Coast Cruiser",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1e77db998-1762765600952.png",
    logoAlt: "Coast Cruiser logo with ocean wave design and modern typography",
    rating: 4.8,
    routes: 142,
    safety: "A+"
  },
  {
    id: 3,
    name: "Midwest Connect",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1789b3b0c-1762765600949.png",
    logoAlt: "Midwest Connect logo featuring red and white colors with highway design elements",
    rating: 4.7,
    routes: 98,
    safety: "A"
  },
  {
    id: 4,
    name: "Sunshine Tours",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1eaa5dcd7-1762765599395.png",
    logoAlt: "Sunshine Tours logo with bright yellow sun and palm tree tropical design",
    rating: 4.6,
    routes: 87,
    safety: "A"
  }];


  const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Business Traveler",
    avatar: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
    avatarAlt: "Professional headshot of blonde woman in navy blazer smiling at camera",
    content: `The real-time tracking feature is a game-changer! I knew exactly when my bus would arrive and could plan my day accordingly. The peace of mind is invaluable.`,
    rating: 5,
    route: "New York → Boston",
    date: "2025-11-08"
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Frequent Commuter",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1317ce20a-1762248863496.png",
    avatarAlt: "Professional headshot of Hispanic man with short black hair in navy suit",
    content: `I've been using TravelTracker Pro for 6 months now. The booking process is seamless, and the live updates keep me informed throughout my journey. Highly recommended!`,
    rating: 5,
    route: "Chicago → Detroit",
    date: "2025-11-07"
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "Student",
    avatar: "https://images.unsplash.com/photo-1711539249999-19d91aadd47b",
    avatarAlt: "Casual headshot of Asian woman with long black hair wearing denim jacket",
    content: `As a student, I appreciate the affordable prices and the ability to track my bus in real-time. My parents love that they can see where I am during my travels.`,
    rating: 5,
    route: "Los Angeles → San Francisco",
    date: "2025-11-06"
  }];


  const awards = [
  {
    id: 1,
    title: "Best Travel App 2024",
    organization: "Travel Tech Awards",
    icon: "Trophy",
    year: "2024"
  },
  {
    id: 2,
    title: "Innovation in Transportation",
    organization: "Tech Innovation Summit",
    icon: "Zap",
    year: "2024"
  },
  {
    id: 3,
    title: "Customer Choice Award",
    organization: "Travel Excellence",
    icon: "Heart",
    year: "2024"
  }];


  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Trusted by Millions
            <span className="block text-2xl md:text-3xl text-blue-600 font-normal mt-2">
              Your safety and security is our priority
            </span>
          </h2>
        </motion.div>

        {/* Security Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-20">

          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Security & Certifications</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {securityCertifications?.map((cert, index) =>
            <motion.div
              key={cert?.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 text-center border border-blue-100 hover:border-blue-200 transition-all duration-300">

                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={cert?.icon} size={24} className="text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{cert?.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{cert?.description}</p>
                <div className="flex items-center justify-center">
                  <div className={`w-2 h-2 rounded-full mr-2 ${
                cert?.status === 'verified' ? 'bg-green-400' : 'bg-blue-400'} animate-pulse`
                } />
                  <span className={`text-xs font-medium ${
                cert?.status === 'verified' ? 'text-green-600' : 'text-blue-600'}`
                }>
                    {cert?.status === 'verified' ? 'Verified' : 'Active'}
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Operator Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-20">

          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Trusted Operator Partners</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operatorPartners?.map((partner, index) =>
            <motion.div
              key={partner?.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">

                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-lg overflow-hidden mr-3 bg-gray-100">
                    <Image
                    src={partner?.logo}
                    alt={partner?.logoAlt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{partner?.name}</h4>
                    <div className="flex items-center">
                      <Icon name="Star" size={12} className="text-yellow-400 fill-current mr-1" />
                      <span className="text-sm text-gray-600">{partner?.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Routes:</span>
                    <span className="font-medium text-gray-900">{partner?.routes}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Safety Rating:</span>
                    <span className={`font-bold ${
                  partner?.safety === 'A+' ? 'text-green-600' : 'text-blue-600'}`
                  }>
                      {partner?.safety}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* User Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-20">

          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">What Our Passengers Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials?.map((testimonial, index) =>
            <motion.div
              key={testimonial?.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 border border-gray-200">

                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <Image
                    src={testimonial?.avatar}
                    alt={testimonial?.avatarAlt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial?.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial?.role}</p>
                  </div>
                </div>
                <div className="flex items-center mb-3">
                  {[...Array(testimonial?.rating)]?.map((_, i) =>
                <Icon key={i} name="Star" size={16} className="text-yellow-400 fill-current" />
                )}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">{testimonial?.content}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{testimonial?.route}</span>
                  <span>{new Date(testimonial.date)?.toLocaleDateString()}</span>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Awards & Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center">

          <h3 className="text-2xl font-bold text-gray-900 mb-8">Awards & Recognition</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards?.map((award, index) =>
            <motion.div
              key={award?.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">

                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={award?.icon} size={24} className="text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{award?.title}</h4>
                <p className="text-sm text-gray-600 mb-2">{award?.organization}</p>
                <span className="inline-block px-3 py-1 bg-yellow-200 text-yellow-800 text-xs font-medium rounded-full">
                  {award?.year}
                </span>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>);

};

export default TrustIndicators;