import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import { fadeInUp, viewportOnce } from '../../animations/variants.js';

/**
 * Closing call-to-action banner before the footer.
 */
export default function CtaBanner() {
  const navigate = useNavigate();

  return (
    <section className="bg-white py-16">
      <div className="section-container">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dark px-8 py-14 text-center text-white shadow-soft sm:px-16"
        >
          <div className="absolute inset-0 bg-hero-radial opacity-60" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Start protecting your legacy today
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-200">
              Join TrustNest and give your loved ones clarity, security and support for tomorrow.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                variant="accent"
                className="px-7 py-3 text-base"
                onClick={() => navigate('/signup')}
              >
                Get Started <FiArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
