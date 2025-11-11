import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowRight, Mail, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [email, setEmail] = useState('');

  const faqs = [
    {
      question: 'What services do you offer?',
      answer: 'We offer a comprehensive range of digital services including Web Development, AI Agents Development, UI/UX Design, Graphic Design, Digital Marketing, E-book Creation, Content Writing, SEO Services, and Digitizing Services. Each service is tailored to meet your specific business needs and goals.',
    },
    {
      question: 'How do I get started?',
      answer: 'Getting started is easy! Simply book a quick call with our team, share your project requirements, and we\'ll create a custom proposal for you. We\'ll guide you through every step of the process from initial consultation to final delivery.',
    },
    {
      question: 'What type of business do you work with?',
      answer: 'We work with businesses of all sizes - from startups and small businesses to established enterprises. Whether you\'re launching a new venture or scaling an existing one, we have the expertise to help you succeed across various industries.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on scope and complexity. A simple website might take 2-4 weeks, while complex web applications or comprehensive digital marketing campaigns can take 2-3 months. We always provide detailed timelines during our initial consultation.',
    },
    {
      question: 'Do you offer custom packages?',
      answer: 'Absolutely! We understand every business is unique. We offer fully customizable packages tailored to your specific needs, budget, and goals. During our consultation, we\'ll work with you to create the perfect solution for your business.',
    },
    {
      question: 'What if I don\'t know where to begin and what to do?',
      answer: 'No worries! That\'s what we\'re here for. Book a free consultation call and our team will help you identify your goals, recommend the best solutions, and create a clear roadmap for your success. We\'ll guide you every step of the way.',
    },
    {
      question: 'What support do you offer after the project is completed?',
      answer: 'We offer comprehensive post-project support including maintenance, updates, technical assistance, and training. Our support packages can be customized based on your needs, ensuring your digital assets continue to perform optimally long after launch.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(99, 102, 241, 0.08) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.08) 0%, transparent 50%)',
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
            y: [0, -50, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-40 h-40 rounded-full blur-3xl opacity-20"
          style={{
            background: `linear-gradient(135deg, ${['#3b82f6', '#8b5cf6', '#ec4899'][i]}, transparent)`,
            top: `${10 + i * 30}%`,
            left: `${5 + i * 35}%`,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - FAQs */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative"
              >
                {/* Card Glow on Active */}
                {openIndex === index && (
                  <motion.div
                    layoutId="faqGlow"
                    className="absolute -inset-1 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-2xl blur-xl"
                  />
                )}

                {/* Card */}
                <div
                  className={`relative bg-white/60 backdrop-blur-xl rounded-2xl border shadow-lg overflow-hidden transition-all duration-300 ${
                    openIndex === index
                      ? 'border-blue-200/50 shadow-xl'
                      : 'border-white/50 hover:border-blue-100/50'
                  }`}
                >
                  {/* Question Header */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left group/btn"
                  >
                    <span className={`pr-8 transition-colors duration-300 ${
                      openIndex === index
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'
                        : 'text-gray-900 group-hover/btn:text-blue-600'
                    }`}>
                      {faq.question}
                    </span>

                    {/* Icon */}
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        openIndex === index
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg'
                          : 'bg-gray-100 group-hover/btn:bg-blue-50'
                      }`}
                    >
                      {openIndex === index ? (
                        <Minus className="w-4 h-4 text-white" />
                      ) : (
                        <Plus className={`w-4 h-4 transition-colors ${
                          openIndex === index ? 'text-white' : 'text-gray-600 group-hover/btn:text-blue-600'
                        }`} />
                      )}
                    </motion.div>
                  </button>

                  {/* Answer */}
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-2">
                          <motion.p
                            initial={{ y: -10 }}
                            animate={{ y: 0 }}
                            className="text-gray-600 leading-relaxed"
                          >
                            {faq.answer}
                          </motion.p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Top Accent Line */}
                  {openIndex === index && (
                    <motion.div
                      layoutId="faqAccent"
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600"
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side - Newsletter */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:sticky lg:top-24"
          >
            <div className="relative">
              {/* Main Card Glow */}
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-30"
              />

              {/* Main Card */}
              <div className="relative bg-white/70 backdrop-blur-xl rounded-3xl p-8 lg:p-10 border border-white/50 shadow-2xl overflow-hidden">
                {/* Decorative Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-pink-50/50" />
                
                {/* Floating Sparkles */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.2, 0.5, 0.2],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                    className="absolute"
                    style={{
                      top: `${20 + i * 15}%`,
                      left: `${10 + i * 20}%`,
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-blue-500" />
                  </motion.div>
                ))}

                <div className="relative space-y-6">
                  {/* Heading */}
                  <div className="space-y-3">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <h2 className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                        How We Can Help You?
                      </h2>
                    </motion.div>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                      className="text-gray-600"
                    >
                      Follow our newsletter. We will regularly update our latest project & availability.
                    </motion.p>
                  </div>

                  {/* Newsletter Form */}
                  <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    onSubmit={handleSubscribe}
                    className="space-y-4"
                  >
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                      <div className="relative flex gap-3">
                        <div className="flex-1 relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <Input
                            type="email"
                            placeholder="Enter Your Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-12 pr-4 py-6 bg-white/80 backdrop-blur-sm border-white/50 rounded-2xl shadow-lg focus:border-blue-300 focus:ring-4 focus:ring-blue-100 transition-all duration-300"
                            required
                          />
                        </div>
                        <Button
                          type="submit"
                          className="px-8 py-6 bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white rounded-2xl shadow-xl group/btn"
                        >
                          <span className="flex items-center gap-2">
                            Let's Talk
                            <motion.span
                              animate={{ x: [0, 3, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              →
                            </motion.span>
                          </span>
                        </Button>
                      </div>
                    </div>
                  </motion.form>

                  {/* Browse FAQs Link */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="pt-4"
                  >
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 group/link"
                    >
                      <span>Browse More FAQs</span>
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ArrowRight className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                      </motion.span>
                    </a>
                  </motion.div>

                  {/* Decorative Elements */}
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-tl from-blue-500/20 to-transparent rounded-tl-full blur-2xl" />
                  <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-br-full blur-2xl" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
