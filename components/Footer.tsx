export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-8 md:py-12 molten-gold-bg">
      <div className="container mx-auto px-6 text-center text-gray-500 relative z-10">
        <p className="font-bold text-lg md:text-xl text-amber-400 mb-3">شیمیران فراز سربداران</p>
        <p className="text-sm md:text-base">&copy; {new Date().getFullYear()} - تمامی حقوق محفوظ است.</p>
        <p className="text-xs md:text-sm mt-4">طراحی و توسعه توسط [علیرضا قلعه نوی]</p>
      </div>
    </footer>
  );
}