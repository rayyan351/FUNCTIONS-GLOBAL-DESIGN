import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useState } from 'react';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Bilal Ahmed',
      role: 'Founder and CEO, Apt Solutions',
      avatar: '👨‍💼',
      rating: 5,
      text: 'Functions Global turned our ideas into a stunning, high-converting website. Their strategic insight and creative execution were on point, we saw a massive increase in leads within a month.',
      gradient: 'from-blue-600 to-indigo-600',
      bgColor: 'bg-gradient-to-br from-blue-500 to-indigo-600',
    },
    {
      name: 'Ahmed Raza',
      role: 'Co-Founder & CTO',
      avatar: '👨‍💻',
      rating: 5,
      text: 'Working with Functions Global felt effortless. Their team balanced professionalism with a friendly approach, delivering on time and above expectations. Our new platform now drives 50% more user engagement!',
      gradient: 'from-gray-600 to-gray-800',
      bgColor: 'bg-gradient-to-br from-white to-gray-50',
    },
    {
      name: 'Ahmed Mahmoud',
      role: 'C0-Founder & CMO',
      avatar: '👔',
      rating: 5,
      text: 'Their technical expertise is top-tier. The seamless integration to performance optimization has been flawless, helping us automate key processes and scale confidently.',
      gradient: 'from-purple-600 to-pink-600',
      bgColor: 'bg-gradient-to-br from-white to-purple-50',
    },
    {
      name: 'Sarah Johnson',
      role: 'Marketing Director',
      avatar: '👩‍💼',
      rating: 5,
      text: 'The digital marketing strategies implemented by Functions Global exceeded our expectations. We saw a 200% increase in qualified leads and our ROI has never been better!',
      gradient: 'from-pink-600 to-rose-600',
      bgColor: 'bg-gradient-to-br from-pink-500 to-rose-600',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 30% 40%, rgba(59, 130, 246, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 70% 60%, rgba(168, 85, 247, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 30% 40%, rgba(59, 130, 246, 0.08) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
        />
      </div>

      {/* Decorative Circles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -40, 0],
            x: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 6 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
          className="absolute w-32 h-32 rounded-full blur-3xl opacity-20"
          style={{
            background: `linear-gradient(135deg, ${['#3b82f6', '#8b5cf6', '#ec4899'][i]}, transparent)`,
            top: `${20 + i * 25}%`,
            right: `${10 + i * 30}%`,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Hear What Our Clients Say
            </h2>
          </motion.div>

          {/* Navigation Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="relative group p-3 rounded-full bg-white/60 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              <ChevronLeft className="w-6 h-6 text-gray-700 relative z-10" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="relative group p-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <ChevronRight className="w-6 h-6 text-white relative z-10" />
            </motion.button>
          </motion.div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {/* Show current and next 2 testimonials */}
              {[0, 1, 2].map((offset) => {
                const index = (currentIndex + offset) % testimonials.length;
                const testimonial = testimonials[index];
                const isActive = offset === 0;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: offset * 0.1 }}
                    className={`relative group ${isActive ? 'md:col-span-1' : ''}`}
                  >
                    {/* Card Glow */}
                    <motion.div
                      className="absolute -inset-1 rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${
                          isActive ? 'rgba(59, 130, 246, 0.3)' : 'rgba(156, 163, 175, 0.2)'
                        }, transparent)`,
                      }}
                    />

                    {/* Card */}
                    <div
                      className={`relative h-full rounded-3xl p-8 border shadow-xl overflow-hidden transition-all duration-500 ${
                        isActive
                          ? testimonial.bgColor + ' border-white/30'
                          : 'bg-white/60 backdrop-blur-xl border-white/50'
                      }`}
                    >
                      {/* Quote Icon */}
                      <motion.div
                        animate={{
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.05, 1],
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className={`absolute top-6 right-6 ${
                          isActive ? 'opacity-20' : 'opacity-10'
                        }`}
                      >
                        <Quote
                          className={`w-16 h-16 ${isActive ? 'text-white' : 'text-gray-400'}`}
                        />
                      </motion.div>

                      {/* Avatar and Info */}
                      <div className="flex items-start gap-4 mb-6 relative z-10">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="relative"
                        >
                          {/* Avatar Glow */}
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className={`absolute inset-0 ${
                              isActive ? 'bg-white/30' : 'bg-blue-500/20'
                            } rounded-full blur-lg`}
                          />

                          {/* Avatar */}
                          <div
                            className={`relative w-16 h-16 rounded-full flex items-center justify-center text-3xl border-4 ${
                              isActive
                                ? 'bg-white/20 border-white/40'
                                : 'bg-gradient-to-br from-blue-100 to-indigo-100 border-white'
                            } shadow-lg`}
                          >
                            {testimonial.avatar}
                          </div>
                        </motion.div>

                        <div className="flex-1">
                          <h4
                            className={`${
                              isActive ? 'text-white' : 'text-gray-900'
                            } mb-1`}
                          >
                            {testimonial.name}
                          </h4>
                          <p
                            className={`text-sm ${
                              isActive ? 'text-white/80' : 'text-gray-600'
                            }`}
                          >
                            {testimonial.role}
                          </p>

                          {/* Star Rating */}
                          <div className="flex gap-1 mt-2">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                              >
                                <Star
                                  className={`w-4 h-4 ${
                                    isActive ? 'text-yellow-300 fill-yellow-300' : 'text-yellow-500 fill-yellow-500'
                                  }`}
                                />
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Testimonial Text */}
                      <p
                        className={`leading-relaxed relative z-10 ${
                          isActive ? 'text-white/95' : 'text-gray-700'
                        }`}
                      >
                        {testimonial.text}
                      </p>

                      {/* Decorative Elements */}
                      <div
                        className={`absolute bottom-0 left-0 w-32 h-32 ${
                          isActive ? 'bg-white/10' : 'bg-gradient-to-tr from-blue-100/50'
                        } rounded-tr-full blur-2xl`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Pagination Dots */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center gap-2 mt-8"
          >
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="relative group"
              >
                <motion.div
                  animate={{
                    scale: currentIndex === index ? [1, 1.2, 1] : 1,
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 w-8'
                      : 'bg-gray-300 group-hover:bg-gray-400'
                  }`}
                />
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
