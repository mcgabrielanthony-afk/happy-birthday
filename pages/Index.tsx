import { motion } from "framer-motion";
import FloatingHearts from "@/components/FloatingHearts";
import PhotoSlideshow from "@/components/PhotoSlideshow";
import ScrollGallery from "@/components/ScrollGallery";
import Sparkles from "@/components/Sparkles";
import { Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-warm relative overflow-hidden">
      <FloatingHearts />
      <Sparkles />

      {/* Hero Section */}
      <section className="relative z-20 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        {/* Animated heart */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1.5, bounce: 0.5 }}
          className="mb-6"
        >
          <Heart className="w-16 h-16 text-primary fill-primary animate-pulse-love" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-script text-gradient-love text-center mb-4"
        >
          Happy Birthday
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl md:text-2xl font-display italic text-muted-foreground text-center mb-4"
        >
          To the most amazing person in my life
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="w-32 h-0.5 bg-gradient-love rounded-full mb-12"
        />

        {/* Photo Slideshow */}
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="w-full max-w-2xl"
        >
          <PhotoSlideshow />
        </motion.div>

        {/* Love message */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-16 max-w-lg text-center"
        >
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 shadow-love">
            <p className="font-display text-lg md:text-xl text-foreground leading-relaxed italic">
              "Every day with you feels like a celebration. 
              On your special day, I just want you to know — 
              you are loved beyond measure."
            </p>
            <div className="flex justify-center gap-2 mt-6">
              {[...Array(5)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 2 + i * 0.15 }}
                  className="text-primary text-xl"
                >
                  ❤
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Floating CTA */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-12 font-script text-2xl text-love-gold animate-float-gentle"
        >
          Scroll down for more ↓
        </motion.p>
      </section>

      {/* Scroll Gallery */}
      <ScrollGallery />

      {/* Final footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-20 text-center py-16 px-4"
      >
        <p className="font-script text-3xl text-gradient-love animate-float-gentle">
          I love you forever & always ✨
        </p>
      </motion.footer>
    </div>
  );
};

export default Index;
