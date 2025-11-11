import { motion } from 'motion/react';
import { Bot, Palette, Layers, Code, TrendingUp, BookOpen, Wand2, PenTool, Search } from 'lucide-react';

export function ServicesGridSection() {
  const services = [
    {
      icon: Bot,
      title: 'AI Agents Development',
      description: 'Build smart AI agents to automate your business tasks, scaling without manual work or large teams.',
      gradient: 'from-purple-500 to-indigo-600',
      bgGradient: 'from-purple-50 to-indigo-50',
      iconBg: 'bg-gradient-to-br from-purple-100 to-indigo-100',
      glowColor: 'rgba(139, 92, 246, 0.3)',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Create intuitive, modern, sleek, user-focused interfaces that elevate your brand and keep audiences engaged.',
      gradient: 'from-pink-500 to-rose-600',
      bgGradient: 'from-pink-50 to-rose-50',
      iconBg: 'bg-gradient-to-br from-pink-100 to-rose-100',
      glowColor: 'rgba(236, 72, 153, 0.3)',
    },
    {
      icon: Layers,
      title: 'Graphic Design',
      description: 'From brand identity to custom visuals, our designers craft eye-catching visuals that attract and convert.',
      gradient: 'from-yellow-500 to-orange-600',
      bgGradient: 'from-yellow-50 to-orange-50',
      iconBg: 'bg-gradient-to-br from-yellow-100 to-orange-100',
      glowColor: 'rgba(251, 146, 60, 0.3)',
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'We build fast, responsive, conversion-focused, SEO-optimized websites working seamlessly on all devices.',
      gradient: 'from-yellow-400 to-amber-500',
      bgGradient: 'from-yellow-50 to-amber-50',
      iconBg: 'bg-gradient-to-br from-yellow-100 to-amber-100',
      glowColor: 'rgba(251, 191, 36, 0.3)',
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Grow your audience and boost engagement online, drive sales with strategic content and paid campaigns.',
      gradient: 'from-blue-500 to-indigo-600',
      bgGradient: 'from-blue-50 to-indigo-50',
      iconBg: 'bg-gradient-to-br from-blue-100 to-indigo-100',
      glowColor: 'rgba(59, 130, 246, 0.3)',
    },
    {
      icon: BookOpen,
      title: 'E-Book Creation Services',
      description: 'Transform your knowledge into high-quality eBooks with engaging layouts, branded visuals, and market design.',
      gradient: 'from-red-500 to-pink-600',
      bgGradient: 'from-red-50 to-pink-50',
      iconBg: 'bg-gradient-to-br from-red-100 to-pink-100',
      glowColor: 'rgba(239, 68, 68, 0.3)',
    },
    {
      icon: Wand2,
      title: 'Digitizing Services',
      description: 'Preserve memories, convert old media, sketches, or hand-drawn logos into precise, digital-ready formats.',
      gradient: 'from-cyan-500 to-blue-600',
      bgGradient: 'from-cyan-50 to-blue-50',
      iconBg: 'bg-gradient-to-br from-cyan-100 to-blue-100',
      glowColor: 'rgba(6, 182, 212, 0.3)',
    },
    {
      icon: PenTool,
      title: 'Content Writing',
      description: "Unlock your product's true potential and build an unforgettable brand with copy that engages and converts.",
      gradient: 'from-rose-500 to-red-600',
      bgGradient: 'from-rose-50 to-red-50',
      iconBg: 'bg-gradient-to-br from-rose-100 to-red-100',
      glowColor: 'rgba(244, 63, 94, 0.3)',
    },
    {
      icon: Search,
      title: 'SEO Services',
      description: 'Rank higher, be found faster. Our seo experts improve site structure, content, and authority to drive traffic.',
      gradient: 'from-indigo-500 to-blue-600',
      bgGradient: 'from-indigo-50 to-blue-50',
      iconBg: 'bg-gradient-to-br from-indigo-100 to-blue-100',
      glowColor: 'rgba(99, 102, 241, 0.3)',
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 40% 30%, rgba(249, 115, 22, 0.05) 0%, transparent 50%)',
              'radial-gradient(circle at 60% 70%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)',
              'radial-gradient(circle at 40% 30%, rgba(249, 115, 22, 0.05) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
        />
      </div>

      {/* Floating Gradient Orbs */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 5 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
          className="absolute w-40 h-40 rounded-full blur-3xl"
          style={{
            background: `linear-gradient(135deg, ${
              ['#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899'][i]
            }, transparent)`,
            top: `${10 + i * 20}%`,
            left: `${5 + i * 25}%`,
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
          className="text-center mb-16 space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-orange-500/20 rounded-full blur-xl"
              />
              <span className="relative text-orange-500">Our Services</span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Tailored To Help You Succeed!
            </span>
          </motion.h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Card Glow Effect */}
              <motion.div
                className="absolute -inset-1 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${service.glowColor}, transparent)`,
                }}
              />

              {/* Card */}
              <div className="relative h-full bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-xl overflow-hidden">
                {/* Top Gradient Accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient}`} />

                {/* Background Gradient on Hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                />

                {/* Icon Container */}
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1, rotate: [0, -5, 5, -5, 0] }}
                  transition={{ duration: 0.5 }}
                  className="relative mb-6 inline-block"
                >
                  {/* Icon Glow */}
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-2xl blur-xl`}
                  />

                  {/* Icon Background */}
                  <div className={`relative ${service.iconBg} p-5 rounded-2xl shadow-lg`}>
                    <service.icon className={`w-8 h-8 bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text' }} />
                    <div className={`absolute inset-0 flex items-center justify-center`}>
                      <service.icon className={`w-8 h-8 text-transparent`} style={{
                        stroke: `url(#gradient-${index})`,
                        fill: 'none',
                      }} />
                    </div>
                    <svg width="0" height="0">
                      <defs>
                        <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={service.gradient.includes('purple') ? '#a855f7' : service.gradient.includes('pink') && service.gradient.includes('rose') ? '#ec4899' : service.gradient.includes('yellow') && service.gradient.includes('orange') ? '#f59e0b' : service.gradient.includes('yellow') && service.gradient.includes('amber') ? '#fbbf24' : service.gradient.includes('blue') && service.gradient.includes('indigo') ? '#3b82f6' : service.gradient.includes('red') && service.gradient.includes('pink') ? '#ef4444' : service.gradient.includes('cyan') ? '#06b6d4' : service.gradient.includes('rose') && service.gradient.includes('red') ? '#f43f5a' : '#6366f1'} />
                          <stop offset="100%" stopColor={service.gradient.includes('purple') ? '#6366f1' : service.gradient.includes('pink') && service.gradient.includes('rose') ? '#f43f5a' : service.gradient.includes('yellow') && service.gradient.includes('orange') ? '#ea580c' : service.gradient.includes('yellow') && service.gradient.includes('amber') ? '#f59e0b' : service.gradient.includes('blue') && service.gradient.includes('indigo') ? '#6366f1' : service.gradient.includes('red') && service.gradient.includes('pink') ? '#ec4899' : service.gradient.includes('cyan') ? '#2563eb' : service.gradient.includes('rose') && service.gradient.includes('red') ? '#dc2626' : '#3b82f6'} />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </motion.div>

                {/* Content */}
                <div className="relative space-y-3">
                  <h4 className="text-gray-900 group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>

                {/* Decorative Corner */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-gray-100/50 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Floating Particles on Hover */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100"
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"
        />
      </div>
    </section>
  );
}
