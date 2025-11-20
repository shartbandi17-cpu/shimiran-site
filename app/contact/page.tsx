'use client';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

// Reusing the GOLDEN TEMPLATE AnimatedSection
const AnimatedSection = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, type: 'spring', delay, stiffness: 80 }}
  >
    {children}
  </motion.div>
);

export default function ContactPage() {
  return (
    <main className="bg-black text-gray-300">
      {/* --- Hero Section for Contact Page --- */}
      <section 
        className="relative h-[400px] md:h-[450px] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/contact-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 p-4">
          <motion.h1 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="text-3xl md:text-6xl font-black text-white text-glow-gold" // Responsive Font
          >
            تماس با ما
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-base md:text-xl text-gray-300 mt-4 max-w-sm md:max-w-none" // Responsive Font & Width
          >
            ما همیشه برای شنیدن صدای شما و شروع همکاری‌های جدید آماده‌ایم.
          </motion.p>
        </div>
      </section>

      {/* --- Contact Info and Form Section --- */}
      <div className="relative molten-gold-bg">
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-6">
            {/* On mobile, grid is 1 column, on desktop it's 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              
              {/* Left Side: Contact Info */}
              <AnimatedSection>
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-8">اطلاعات تماس</h2>
                <div className="space-y-8 text-base md:text-lg">
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <MapPin className="text-amber-400 mt-1 h-7 w-7 md:h-8 md:w-8 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-white text-lg md:text-xl">آدرس دفتر مرکزی</h3>
                      <p className="text-gray-400 mt-1">ایران، خراسان رضوی، سبزوار، آدرس دقیق شرکت</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <Phone className="text-amber-400 mt-1 h-7 w-7 md:h-8 md:w-8 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-white text-lg md:text-xl">تلفن تماس</h3>
                      <p className="text-gray-400 mt-1" dir="ltr">098-XXX-XXXX-XXX</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <Mail className="text-amber-400 mt-1 h-7 w-7 md:h-8 md:w-8 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-white text-lg md:text-xl">ایمیل</h3>
                      <p className="text-gray-400 mt-1">info@shimiransite.com</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Right Side: Contact Form */}
              <AnimatedSection delay={0.2}>
                <div className="p-6 md:p-8 bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-800 card-hover-glow">
                  <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">ارسال پیام مستقیم</h2>
                  <motion.form 
                    className="space-y-6"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.1 }}
                  >
                    <motion.div variants={{ hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } }}>
                      <input type="text" placeholder="نام شما" className="w-full p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors" />
                    </motion.div>
                    <motion.div variants={{ hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } }}>
                      <input type="email" placeholder="ایمیل شما" className="w-full p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors" />
                    </motion.div>
                    <motion.div variants={{ hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } }}>
                      <input type="text" placeholder="موضوع" className="w-full p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors" />
                    </motion.div>
                    <motion.div variants={{ hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } }}>
                      <textarea placeholder="پیام شما..." rows={5} className="w-full p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors"></textarea>
                    </motion.div>
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                      <button type="submit" className="w-full py-3 bg-amber-400 text-black font-bold text-lg rounded-md hover:bg-amber-300 transition-all">ارسال پیام</button>
                    </motion.div>
                  </motion.form>
                </div>
              </AnimatedSection>

            </div>
          </div>
        </section>
      </div>

      {/* --- Map Section with better mobile height --- */}
      <section className="h-[300px] md:h-[400px] grayscale invert brightness-75">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.840333410888!2d51.32274331525949!3d35.70555598018868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8e01d823b4526b%3A0x62913c6b36518a0a!2sMilad%20Tower!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </main>
  );
}