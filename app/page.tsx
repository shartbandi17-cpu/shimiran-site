'use client';
import { motion, useMotionValue, useSpring, animate } from 'framer-motion';
import { useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Reusable animated section component
const AnimatedSection = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, type: 'spring', delay, stiffness: 80 }}
    className={className}
  >
    {children}
  </motion.div>
);

// Floating element component - Mouse-based on desktop, hidden on mobile
const FloatingElementComponent = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 100, damping: 20 });
  const springY = useSpring(y, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left - rect.width / 2;
        const mouseY = e.clientY - rect.top - rect.height / 2;
        animate(x, mouseX * 0.1, { type: 'spring', stiffness: 100 });
        animate(y, mouseY * 0.1, { type: 'spring', stiffness: 100 });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  return (
    <motion.div ref={ref} style={{ x: springX, y: springY }} className={className}>
      {children}
    </motion.div>
  );
};
const FloatingElement = dynamic(() => Promise.resolve(FloatingElementComponent), { ssr: false });


export default function HomePage() {
  return (
    <main>
      {/* --- Hero Section --- */}
      <section 
        className="relative h-screen flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        
        {/* Floating elements are hidden on mobile */}
        <div className="hidden md:block">
          <FloatingElement className="absolute top-[20%] left-[10%] w-48 h-48">
            <div className="w-full h-full border-2 border-amber-400/30 rounded-full flex items-center justify-center text-center p-4 backdrop-blur-sm">
              <p className="font-bold text-amber-300 text-lg">تخصص</p>
            </div>
          </FloatingElement>
          <FloatingElement className="absolute bottom-[20%] right-[15%] w-32 h-32">
            <div className="w-full h-full border-2 border-amber-400/30 rounded-full flex items-center justify-center text-center p-4 backdrop-blur-sm">
              <p className="font-bold text-amber-300 text-lg">نوآوری</p>
            </div>
          </FloatingElement>
        </div>

        <div className="relative z-10 p-4">
          <motion.h1 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring" }}
            // CORRECTED FONT SIZES FOR ALL SCREENS
            className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 text-glow-gold"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-amber-400">
              نوآوری در قلب صنعت
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            // CORRECTED FONT SIZES FOR ALL SCREENS
            className="text-base md:text-xl text-gray-300 max-w-3xl mx-auto mb-8"
          >
            راهکارهای پیشرفته شیمیران فراز برای آینده‌ای پایدار و کارآمد
          </motion.p>
          <motion.a 
            href="#" 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-amber-400 text-black font-bold text-base md:text-lg px-6 py-3 md:px-8 md:py-4 rounded-md hover:bg-amber-300 transition-all duration-300 shadow-lg shadow-amber-400/20"
          >
            کاوش در راهکارها
          </motion.a>
        </div>
      </section>

      {/* --- All Sections Below Have the Molten Gold Background --- */}
      <div className="relative molten-gold-bg">
        {/* Section 2: Why Us? */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-6 text-center relative z-10">
            <AnimatedSection>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-12 md:mb-16">چرا شیمیران فراز؟</h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <AnimatedSection delay={0.2}>
                <div className="p-6 md:p-8 bg-black/30 backdrop-blur-sm rounded-lg border border-gray-800 h-full card-hover-glow">
                  <h3 className="text-xl md:text-2xl font-bold text-amber-400 mb-3">تخصص بی‌رقیب</h3>
                  <p className="text-gray-400">سال‌ها تجربه و دانش فنی عمیق در خدمت صنایع پیچیده و حساس.</p>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={0.4}>
                <div className="p-6 md:p-8 bg-black/30 backdrop-blur-sm rounded-lg border border-gray-800 h-full card-hover-glow">
                  <h3 className="text-xl md:text-2xl font-bold text-amber-400 mb-3">کیفیت جهانی</h3>
                  <p className="text-gray-400">تعهد به ارائه محصولاتی با بالاترین استانداردهای بین‌المللی.</p>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={0.6}>
                <div className="p-6 md:p-8 bg-black/30 backdrop-blur-sm rounded-lg border border-gray-800 h-full card-hover-glow">
                  <h3 className="text-xl md:text-2xl font-bold text-amber-400 mb-3">نوآوری پایدار</h3>
                  <p className="text-gray-400">جستجوی مداوم برای راهکارهای سبز و کارآمد برای آینده صنعت.</p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Section 3: Our Key Products */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-6 text-center relative z-10">
            <AnimatedSection>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-12 md:mb-16">محصولات کلیدی ما</h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'آنتی اسکالانت', description: 'جلوگیری از رسوب در سیستم‌های تصفیه آب صنعتی.', image: '/images/product1.jpg' },
                { name: 'پلی الکترولیت', description: 'بهبود فرآیندهای لخته‌سازی و ته‌نشینی در تصفیه پساب.', image: '/images/product2.jpg' },
                { name: 'بایوسایدها', description: 'کنترل رشد میکروبی و بایوفیلم در سیستم‌های آبی.', image: '/images/product3.jpg' }
              ].map((product, index) => (
                <AnimatedSection key={index} delay={index * 0.2}>
                  <div className="group relative overflow-hidden rounded-lg shadow-2xl bg-gray-900 card-hover-glow h-96">
                    <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-all duration-500 transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                    <div className="relative h-full flex flex-col justify-end p-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        {product.name}
                      </h3>
                      {/* THE SIMPLE AND BULLETPROOF SOLUTION */}
                      <div className="md:opacity-0 md:group-hover:opacity-100 md:h-0 md:group-hover:h-auto transition-all duration-500">
                        <p className="text-gray-300 mb-4 text-sm md:text-base">
                          {product.description}
                        </p>
                        <a href="#" className="text-amber-400 font-semibold hover:underline self-start">
                          مشاهده جزئیات &rarr;
                        </a>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}