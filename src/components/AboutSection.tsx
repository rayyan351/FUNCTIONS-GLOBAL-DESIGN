import { motion } from 'motion/react';
import { Sparkles, Target } from 'lucide-react';

export function AboutSection() {
  const avatars = [
    { emoji: '😊', color: 'from-pink-400 to-rose-500', position: 'top-0 left-8' },
    { emoji: '😄', color: 'from-orange-400 to-amber-500', position: 'top-0 right-8' },
    { emoji: '✏️', color: 'from-blue-500 to-indigo-600', position: 'top-32 left-0' },
    { emoji: '😊', color: 'from-purple-400 to-pink-500', position: 'top-32 right-0' },
    { emoji: '👨', color: 'from-blue-300 to-cyan-400', position: 'bottom-16 left-8' },
    { emoji: '👩', color: 'from-yellow-400 to-orange-500', position: 'bottom-16 center' },
    { emoji: '👑', color: 'from-amber-400 to-yellow-500', position: 'bottom-16 right-8' },
  ];

  const floatingIcons = [
    { icon: Sparkles, position: 'top-4 right-12', color: 'text-orange-500' },
    { icon: Target, position: 'top-12 left-4', color: 'text-green-500' },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 80% 50%, rgba(249, 115, 22, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(34, 197, 94, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(249, 115, 22, 0.08) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
        />
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(249, 115, 22, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(249, 115, 22, 0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Avatar Cluster */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Container with Glow */}
            <div className="relative h-[500px] flex items-center justify-center">
              {/* Central Glow */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-full blur-3xl opacity-20"
              />

              {/* Avatar Grid */}
              <div className="relative w-full max-w-md aspect-square">
                {/* Top Row */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="absolute top-4 left-16"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full blur-lg opacity-50" />
                    <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-pink-200 to-rose-100 border-4 border-white shadow-xl overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-3xl">😊</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  className="absolute top-0 right-12"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full blur-lg opacity-50" />
                    <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-orange-200 to-amber-100 border-4 border-white shadow-xl overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-4xl">😄</span>
                      </div>
                    </div>
                  </div>
                  {/* Emoji Speech Bubble */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    animate={{ y: [0, -5, 0] }}
                    className="absolute -top-8 -left-8"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-black/80 rounded-2xl blur-md" />
                      <div className="relative bg-black/90 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-xl">
                        <span className="text-2xl">😍</span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Middle Row */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="absolute top-32 left-0"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full blur-lg opacity-50" />
                    <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center">
                      <span className="text-5xl">✏️</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  whileHover={{ scale: 1.1, rotate: -10 }}
                  className="absolute top-28 right-0"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full blur-lg opacity-50" />
                    <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-purple-200 to-pink-100 border-4 border-white shadow-xl overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-3xl">😊</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Bottom Row */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="absolute bottom-8 left-16"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-cyan-400 rounded-full blur-lg opacity-50" />
                    <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-blue-100 to-cyan-50 border-4 border-white shadow-xl overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-4xl">👨</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full blur-lg opacity-50" />
                    <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-yellow-200 to-orange-100 border-4 border-white shadow-xl overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-3xl">👩</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="absolute bottom-8 right-16"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full blur-lg opacity-50" />
                    <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-amber-200 to-yellow-100 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center">
                      <span className="text-5xl">👑</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Floating Icons */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
                animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
                className="absolute top-8 right-0"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-orange-500 rounded-2xl blur-lg opacity-50" />
                  <div className="relative bg-gradient-to-br from-orange-400 to-orange-600 p-4 rounded-2xl shadow-xl">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.1 }}
                animate={{ y: [0, -10, 0], rotate: [0, -10, 0] }}
                className="absolute top-20 left-0"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-green-500 rounded-2xl blur-lg opacity-50" />
                  <div className="relative bg-gradient-to-br from-green-400 to-green-600 p-4 rounded-2xl shadow-xl">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-orange-500/20 rounded-full blur-xl"
                />
                <span className="relative text-orange-500">Who we are?</span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <span className="bg-gradient-to-r from-gray-900 via-orange-900 to-gray-900 bg-clip-text text-transparent">
                More Than an Agency, We're Your Personal Strategic Partner
              </span>
            </motion.h2>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4 text-gray-600 leading-relaxed"
            >
              <p>
                At Functions Global, we help businesses, start-ups, and creators launch and scale 
                with an ideal approach. From stunning visual websites to custom apps and performance 
                marketing, we deliver solutions that derive results, not just clicks.
              </p>
              <p>
                With expertise in designing, development, search engine optimization, automation, 
                and social media marketing, our team brings strategy and execution to unlock real 
                business growth. Whether you desire local marketing or across the globe, we bring 
                your vision to life with clarity, speed, and impact
              </p>
            </motion.div>

            {/* Stats or Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 gap-4 pt-4"
            >
              {[
                { label: 'Years Experience', value: '10+' },
                { label: 'Team Members', value: '50+' },
                { label: 'Happy Clients', value: '500+' },
                { label: 'Projects Done', value: '1000+' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                  <div className="relative bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-orange-100/50 shadow-lg">
                    <div className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
