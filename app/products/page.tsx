'use client';
import { motion } from 'framer-motion';

// Reusing the GOLDEN TEMPLATE AnimatedSection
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

const products = [
  { name: 'آنتی اسکالانت', description: 'جلوگیری از رسوب در سیستم‌های RO', image: '/images/product1.jpg' },
  { name: 'پلی الکترولیت', description: 'بهبود فرآیندهای لخته‌سازی', image: '/images/product2.jpg' },
  { name: 'بایوسایدها', description: 'کنترل رشد میکروبی و بایوفیلم', image: '/images/product3.jpg' },
  { name: 'منعقد کننده‌ها', description: 'کمک به حذف ذرات معلق در آب', image: '/images/product4.jpg' },
  { name: 'ضد خوردگی', description: 'محافظت از تجهیزات در برابر خوردگی', image: '/images/product5.jpg' },
  { name: 'مواد شستشوی ممبران', description: 'افزایش طول عمر و کارایی ممبران‌ها', image: '/images/product6.jpg' },
];

export default function ProductsPage() {
  return (
    <main>
      {/* --- Hero Section for Products Page --- */}
      <section 
        className="relative h-[400px] md:h-[450px] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/product-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 p-4">
          <motion.h1 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="text-3xl sm:text-5xl md:text-6xl font-black text-white text-glow-gold" // Responsive Font from Golden Template
          >
            کاتالوگ محصولات
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-gray-300 mt-4" // Responsive Font from Golden Template
          >
            راهکارهای تخصصی برای هر نیاز صنعتی
          </motion.p>
        </div>
      </section>

      {/* --- All Products Section with the Molten Gold Background --- */}
      <div className="relative molten-gold-bg">
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  {/* Using the SIMPLE AND BULLETPROOF card from Golden Template */}
                  <div className="group relative overflow-hidden rounded-lg shadow-2xl bg-gray-900 card-hover-glow h-96">
                    <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-all duration-500 transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                    <div className="relative h-full flex flex-col justify-end p-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        {product.name}
                      </h3>
                      {/* This part is now responsive based on the Golden Template */}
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