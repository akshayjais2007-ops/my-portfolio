import { Fragment, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';

interface AboutSectionProps {
  onContactClick: () => void;
}

const ABOUT_TEXT =
  'I\u2019m Akshay Jaiswal, a Computer Science & AI student and builder who loves turning ambitious ideas into real, interactive products. I focus on web development, AI-powered applications, and clean design\u2014blending code and creativity to build digital experiences that stand out. Let\u2019s build something incredible together!';

const CORNER_IMAGES = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object3d:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group3d:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

interface WordToken {
  word: string;
  chars: { char: string; start: number; end: number }[];
}

const WORDS_WITH_RANGES: WordToken[] = (() => {
  const totalChars = ABOUT_TEXT.length;
  let cursor = 0;
  return ABOUT_TEXT.split(' ').map((word, wordIdx, arr) => {
    const chars = word.split('').map((char) => {
      const start = cursor / totalChars;
      const end = (cursor + 1) / totalChars;
      cursor += 1;
      return { char, start, end };
    });
    if (wordIdx < arr.length - 1) {
      cursor += 1;
    }
    return { word, chars };
  });
})();

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char}
    </motion.span>
  );
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden bg-[#0C0C0C]"
    >
      {/* Top-left: Moon icon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] pointer-events-none select-none z-0">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src={CORNER_IMAGES.moon}
            alt="3D Moon Icon"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-left: 3D object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none select-none z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src={CORNER_IMAGES.object3d}
            alt="3D Geometric Object"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Top-right: Lego icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none select-none z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src={CORNER_IMAGES.lego}
            alt="3D Lego Icon"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-right: 3D group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none select-none z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src={CORNER_IMAGES.group3d}
            alt="3D Shape Cluster"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <p
            ref={textRef}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          >
            {WORDS_WITH_RANGES.map((token, wordIdx) => (
              <Fragment key={`word-${wordIdx}`}>
                <span className="inline-block whitespace-nowrap">
                  {token.chars.map((item, cIdx) => (
                    <AnimatedChar
                      key={`char-${wordIdx}-${cIdx}`}
                      char={item.char}
                      progress={scrollYProgress}
                      range={[item.start, item.end]}
                    />
                  ))}
                </span>
                {wordIdx < WORDS_WITH_RANGES.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </p>
        </div>

        <ContactButton onClick={onContactClick} />
      </div>
    </section>
  );
}
