import { motion } from "framer-motion";
import photo6 from "@/assets/photo6.jpg";
import photo7 from "@/assets/photo7.jpg";
import photo3 from "@/assets/photo3.jpg";
import photo4 from "@/assets/photo4.jpg";
import photo5 from "@/assets/photo5.jpg";

const galleryItems = [
  {
    src: photo6,
    caption: "The day my world changed forever 💕",
    animation: "fadeUp",
  },
  {
    src: photo7,
    caption: "Your smile is my favorite thing 🌹",
    animation: "popIn",
  },
  {
    src: photo3,
    caption: "Together is the best place to be ❤️",
    animation: "slideLeft",
  },
  {
    src: photo4,
    caption: "You make every moment magical ✨",
    animation: "slideRight",
  },
  {
    src: photo5,
    caption: "Forever wouldn't be long enough 🌟",
    animation: "rotateIn",
  },
  {
    src: photo6,
    caption: "My heart beats for you 💗",
    animation: "flipIn",
  },
  {
    src: photo3,
    caption: "You are my sunshine on rainy days ☀️",
    animation: "zoomBounce",
  },
  {
    src: photo5,
    caption: "Every love story is beautiful, but ours is my favorite 💖",
    animation: "slideUp",
  },
];

const animationVariants: Record<
  string,
  { hidden: Record<string, number>; visible: Record<string, number> }
> = {
  fadeUp: {
    hidden: { opacity: 0, y: 80 },
    visible: { opacity: 1, y: 0 },
  },
  popIn: {
    hidden: { opacity: 0, scale: 0.3 },
    visible: { opacity: 1, scale: 1 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -200 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 200 },
    visible: { opacity: 1, x: 0 },
  },
  rotateIn: {
    hidden: { opacity: 0, rotate: -15, scale: 0.8 },
    visible: { opacity: 1, rotate: 0, scale: 1 },
  },
  flipIn: {
    hidden: { opacity: 0, rotateY: 90, scale: 0.6 },
    visible: { opacity: 1, rotateY: 0, scale: 1 },
  },
  zoomBounce: {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1 },
  },
  slideUp: {
    hidden: { opacity: 0, y: 150, rotate: 5 },
    visible: { opacity: 1, y: 0, rotate: 0 },
  },
};

const ScrollGallery = () => {
  return (
    <section className="relative z-20 px-4 pb-24">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-script text-gradient-love mb-4">
          Our Beautiful Moments
        </h2>
        <div className="w-24 h-0.5 bg-gradient-love rounded-full mx-auto" />
      </motion.div>

      {/* Staggered gallery grid */}
      <div className="max-w-6xl mx-auto space-y-20">
        {galleryItems.map((item, index) => {
          const variant = animationVariants[item.animation];
          const isEven = index % 2 === 0;
          const isWide = index % 3 === 0;

          return (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={variant}
              transition={{
                duration: 0.9,
                ease: [0.25, 0.46, 0.45, 0.94],
                type: item.animation === "zoomBounce" ? "spring" : "tween",
                bounce: item.animation === "zoomBounce" ? 0.5 : undefined,
              }}
              className={`relative ${isWide ? "max-w-4xl" : "max-w-xl"} ${
                isEven ? "mr-auto" : "ml-auto"
              }`}
            >
              <div className="group relative rounded-2xl overflow-hidden shadow-love border border-primary/20 hover:shadow-glow transition-shadow duration-500">
                <div
                  className={`${isWide ? "aspect-video" : "aspect-[3/4]"} overflow-hidden`}
                >
                  <motion.img
                    src={item.src}
                    alt={item.caption}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="absolute bottom-0 left-0 right-0 p-6 md:p-8"
                >
                  <p className="font-script text-xl md:text-3xl text-foreground drop-shadow-lg">
                    {item.caption}
                  </p>
                </motion.div>
              </div>

              {/* Decorative floating element */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", bounce: 0.6 }}
                className={`absolute ${
                  isEven ? "-right-4 -top-4" : "-left-4 -top-4"
                } text-3xl md:text-4xl`}
              >
                {["💕", "🌹", "✨", "💖", "🦋", "🌸", "💗", "🌟"][index]}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Parallax love message */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, type: "spring" }}
        className="mt-32 max-w-2xl mx-auto text-center"
      >
        <div className="bg-card/60 backdrop-blur-md rounded-3xl p-10 md:p-14 border border-primary/30 shadow-love">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="font-display text-xl md:text-2xl text-foreground leading-relaxed italic"
          >
            "In all the world, there is no heart for me like yours. In all the
            world, there is no love for you like mine."
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="w-20 h-0.5 bg-gradient-love rounded-full mx-auto mt-6 mb-4"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="font-script text-2xl md:text-3xl text-gradient-love"
          >
            Happy Birthday, My Love ❤️
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};

export default ScrollGallery;
