import { motion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import portfolio1 from 'figma:asset/c564f52b1ef584515b4df9a02d0bba3e5920a70c.png';
import portfolio2 from 'figma:asset/b2d9ce354b988ea469e2e8d843c3eec26b1ef46d.png';
import portfolio3 from 'figma:asset/fb191f9a449996474a8810ec09610d4ae9fedc11.png';

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('Web Development');

  const categories = [
    { name: 'Web Development', icon: '🌐', color: 'from-blue-500 to-indigo-600' },
    { name: 'Agents Development', icon: '🤖', color: 'from-indigo-500 to-purple-600' },
    { name: 'UX/UI Design', icon: '🎨', color: 'from-purple-500 to-pink-600' },
    { name: 'Graphics Design', icon: '✨', color: 'from-pink-500 to-rose-600' },
    { name: 'Digital Marketing', icon: '📈', color: 'from-orange-500 to-red-600' },
    { name: 'E-book Services', icon: '📚', color: 'from-green-500 to-emerald-600' },
    { name: 'Digitizing Services', icon: '💎', color: 'from-cyan-500 to-blue-600' },
    { name: 'Content Writing', icon: '✍️', color: 'from-violet-500 to-purple-600' },
    { name: 'SEO Services', icon: '🔍', color: 'from-teal-500 to-cyan-600' },
  ];

  const portfolioItems = [
    {
      id: 1,
      image: portfolio1,
      title: 'Furniture E-Commerce',
      category: 'Web Development',
      gradient: 'from-pink-500 to-purple-600',
    },
    {
      id: 2,
      image: portfolio2,
      title: 'Restaurant Platform',
      category: 'Web Development',
      gradient: 'from-orange-500 to-red-600',
    },
    {
      id: 3,
      image: portfolio3,
      title: 'Healthcare Solutions',
      category: 'Web Development',
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      id: 4,
      image: portfolio1,
      title: 'Interior Design',
      category: 'UX/UI Design',
      gradient: 'from-blue-500 to-indigo-600',
    },
    {
      id: 5,
      image: portfolio2,
      title: 'Fitness Dashboard',
      category: 'Web Development',
      gradient: 'from-indigo-500 to-purple-600',
    },
    {
      id: 6,
      image: portfolio3,
      title: 'Music Festival',
      category: 'Graphics Design',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      id: 7,
      image: portfolio1,
      title: 'Movie Platform',
      category: 'Web Development',
      gradient: 'from-gray-700 to-gray-900',
    },
    {
      id: 8,
      image: portfolio2,
      title: 'Portfolio Showcase',
      category: 'UX/UI Design',
      gradient: 'from-cyan-500 to-blue-600',
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.05) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
        />
      </div>

      {/* Floating Orbs */}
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
          }}
          className="absolute w-32 h-32 rounded-full blur-3xl opacity-20"
          style={{
            background: `linear-gradient(135deg, ${['#3b82f6', '#8b5cf6', '#ec4899'][i]}, transparent)`,
            top: `${20 + i * 30}%`,
            left: `${10 + i * 40}%`,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block relative mb-6">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 blur-2xl opacity-30"
            />
            <h2 className="relative">
              <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                Our Portfolio
              </span>
            </h2>
            {/* Decorative Underline */}
            <div className="relative mt-4 flex items-center justify-center gap-2">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-1 w-32 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
              />
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="w-3 h-3 rounded-full bg-blue-500 ring-4 ring-blue-200"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              />
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Sidebar - Categories */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 space-y-3"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                onClick={() => setActiveCategory(category.name)}
                className={`w-full text-left group relative overflow-hidden rounded-2xl transition-all duration-300 ${
                  activeCategory === category.name ? 'scale-105' : 'hover:scale-102'
                }`}
              >
                {/* Gradient Background on Active */}
                {activeCategory === category.name && (
                  <motion.div
                    layoutId="activeCategory"
                    className={`absolute inset-0 bg-gradient-to-r ${category.color}`}
                    transition={{ duration: 0.3 }}
                  />
                )}

                {/* Glass Background on Inactive */}
                {activeCategory !== category.name && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-sm group-hover:bg-white/80 transition-colors duration-300" />
                )}

                {/* Content */}
                <div className="relative px-6 py-4 flex items-center gap-3 border border-white/50 rounded-2xl shadow-lg">
                  <span className="text-2xl">{category.icon}</span>
                  <span
                    className={`text-sm transition-colors duration-300 ${
                      activeCategory === category.name ? 'text-white' : 'text-gray-700'
                    }`}
                  >
                    {category.name}
                  </span>
                  {activeCategory === category.name && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-auto"
                    >
                      <ArrowRight className="w-4 h-4 text-white" />
                    </motion.div>
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Right Side - Portfolio Grid */}
          <div className="lg:col-span-9">
            <motion.div
              layout
              className="grid md:grid-cols-2 gap-6"
            >
              {portfolioItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group relative"
                >
                  {/* Card Glow */}
                  <motion.div
                    className="absolute -inset-1 rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                    }}
                  />

                  {/* Card */}
                  <div className="relative h-full bg-white/60 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/50 shadow-xl">
                    {/* Image Container */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <motion.img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      />

                      {/* Overlay on Hover */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-80 flex items-center justify-center`}
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          whileHover={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                          className="bg-white/20 backdrop-blur-sm p-4 rounded-full"
                        >
                          <ExternalLink className="w-8 h-8 text-white" />
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-gray-900 mb-1">{item.title}</h4>
                          <p className="text-sm text-gray-600">{item.category}</p>
                        </div>
                        <motion.div
                          whileHover={{ rotate: 45 }}
                          transition={{ duration: 0.3 }}
                          className={`bg-gradient-to-r ${item.gradient} p-2 rounded-lg`}
                        >
                          <ArrowRight className="w-4 h-4 text-white" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Decorative Corner */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/20 to-transparent rounded-bl-full" />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* View All Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-12 text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden px-8 py-4 rounded-2xl shadow-xl"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"
                  whileHover={{
                    background: [
                      'linear-gradient(to right, #2563eb, #7c3aed)',
                      'linear-gradient(to right, #7c3aed, #2563eb)',
                    ],
                  }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative flex items-center gap-2 text-white">
                  View All Projects
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
