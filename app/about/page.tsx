'use client';
import { motion } from 'framer-motion';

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

export default function AboutPage() {
  return (
    <main className="bg-black text-gray-300">
      {/* --- Hero Section for About Page --- */}
      <section 
        className="relative h-[400px] md:h-[450px] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/about-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 p-4">
          <motion.h1 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="text-4xl md:text-6xl font-black text-white text-glow-gold" // Responsive Font
          >
            داستان ما
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl text-gray-300 mt-4" // Responsive Font
          >
            تعهد، تخصص و نوآوری در قلب صنعت ایران
          </motion.p>
        </div>
      </section>

      {/* --- All Sections Below Have the Molten Gold Background --- */}
      <div className="relative molten-gold-bg">
        {/* Our Story Section */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-6 max-w-4xl">
            <AnimatedSection>
              <h2 className="text-2xl md:text-4xl font-bold text-center text-white mb-8">از ایده تا پیشرو در صنعت</h2>
              <p className="text-base md:text-lg text-center text-gray-400 leading-loose">
                شرکت شیمیران فراز سربداران با هدف ارائه راهکارهای نوین و با کیفیت در زمینه مواد شیمیایی صنعتی و تصفیه آب تاسیس شد. ما از روز اول، با تکیه بر دانش فنی، تیمی متخصص و تعهد به رضایت مشتری، مسیری پر از چالش اما موفقیت‌آمیز را طی کرده‌ایم. امروز، مفتخریم که به عنوان یکی از شرکای قابل اعتماد صنایع بزرگ کشور، در مسیر رشد و پایداری آن‌ها سهیم هستیم.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-6 text-center relative z-10">
            <AnimatedSection>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-12 md:mb-16">ارزش‌های بنیادین ما</h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <AnimatedSection delay={0.2}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="p-6 md:p-8 bg-black/30 backdrop-blur-sm rounded-lg border border-gray-800 h-full card-hover-glow"
                >
                  <h3 className="text-xl md:text-1xl font-bold text-amber-400 mb-3">کیفیت بی‌نظیر</h3>
                  <p className="text-gray-400">تعهد تزلزل‌ناپذیر به ارائه محصولاتی با بالاترین استانداردهای جهانی.</p>
                </motion.div>
              </AnimatedSection>
              <AnimatedSection delay={0.4}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="p-6 md:p-8 bg-black/30 backdrop-blur-sm rounded-lg border border-gray-800 h-full card-hover-glow"
                >
                  <h3 className="text-xl md:text-1xl font-bold text-amber-400 mb-3">مشتری‌مداری</h3>
                  <p className="text-gray-400">موفقیت مشتریان، موفقیت ماست. ما در تمام مراحل، شریک و همراه شما هستیم.</p>
                </motion.div>
              </AnimatedSection>
              <AnimatedSection delay={0.6}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="p-6 md:p-8 bg-black/30 backdrop-blur-sm rounded-lg border border-gray-800 h-full card-hover-glow"
                >
                  <h3 className="text-xl md:text-1xl font-bold text-amber-400 mb-3">نوآوری مستمر</h3>
                  <p className="text-gray-400">جستجوی مداوم برای یافتن راهکارهای بهتر، کارآمدتر و پایدارتر برای آینده صنعت.</p>
                </motion.div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}