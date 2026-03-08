import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import photo1 from "@/assets/photo1.jpg";
import photo2 from "@/assets/photo2.jpg";
import photo3 from "@/assets/photo3.jpg";
import photo4 from "@/assets/photo4.jpg";
import photo5 from "@/assets/photo5.jpg";

const photos = [photo1, photo2, photo3, photo4, photo5];

const captions = [
  "Every sunset is more beautiful with you 💕",
  "You are my most beautiful bloom 🌹",
  "My heart belongs to you ❤️",
  "Every moment with you is magic ✨",
  "You light up my universe 🌟",
];

const variants = [
  { initial: { scale: 1.2, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.8, opacity: 0 } },
  { initial: { x: 300, opacity: 0, rotate: 5 }, animate: { x: 0, opacity: 1, rotate: 0 }, exit: { x: -300, opacity: 0, rotate: -5 } },
  { initial: { y: 200, opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: -200, opacity: 0 } },
  { initial: { scale: 0, opacity: 0, rotate: -10 }, animate: { scale: 1, opacity: 1, rotate: 0 }, exit: { scale: 0, opacity: 0, rotate: 10 } },
  { initial: { x: -300, y: 100, opacity: 0 }, animate: { x: 0, y: 0, opacity: 1 }, exit: { x: 300, y: -100, opacity: 0 } },
];

const PhotoSlideshow = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % photos.length), 4000);
    return () => clearInterval(timer);
  }, []);

  const variant = variants[current % variants.length];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative aspect-square rounded-2xl overflow-hidden shadow-love border-2 border-primary/20">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={variant.initial}
            animate={variant.animate}
            exit={variant.exit}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={photos[current]}
              alt={captions[current]}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute bottom-6 left-0 right-0 text-center font-script text-2xl md:text-3xl text-foreground px-4"
            >
              {captions[current]}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {photos.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === current ? "bg-primary scale-125 shadow-glow" : "bg-muted hover:bg-primary/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default PhotoSlideshow;
