import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="py-8 bg-white border-t border-[#e5e5e5] px-6 select-none">
      <div className="max-w-4xl mx-auto flex justify-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs text-gray-400 font-light tracking-wide text-center"
        >
          &copy; {new Date().getFullYear()} Krish Meghapara &middot; Built with React
        </motion.p>
      </div>
    </footer>
  );
}
