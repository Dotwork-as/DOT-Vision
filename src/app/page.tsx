'use client';

import { animated, useSpring } from '@react-spring/web';
import ScrambleText from '../components/animations/scrambleText';
import { useRouter } from 'next/navigation';
import Button from '../components/ui/Button';

export default function Home() {
  const router = useRouter();

  const dotAnimation = useSpring({
    from: { y: -540 },
    to: { y: 0 },
    config: { tension: 60, friction: 18 },
  });

  const cardAnimation = useSpring({
    from: { opacity: 0, transform: 'translateY(300px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
    config: { tension: 80, friction: 18 },
  });

  const gradientAnimation = useSpring({
    from: { topColor: '#E3A750', bottomColor: '#E3A750' },
    to: { topColor: '#002F45', bottomColor: '#E3A750' },
    config: { duration: 600 },
  });

  return (
    <animated.div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        padding: '10px',
        background: gradientAnimation.topColor.to(
          (top) =>
            `radial-gradient(circle at 20% 30%, #ffffff 1px, transparent 1px),
       radial-gradient(circle at 50% 70%, #ffffff 1px, transparent 1px),
       radial-gradient(circle at 80% 20%, #ffffff 1px, transparent 1px),
       radial-gradient(circle at 30% 20%, #ffffff 1px, transparent 1px),
       linear-gradient(to bottom, ${top} 0%, ${top} 70%, ${gradientAnimation.bottomColor.get()} 100%)`,
        ),
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
    >
      <animated.div
        style={{
          ...cardAnimation,
          boxShadow:
            'rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px',
        }}
        className="w-[500px] h-[235px] flex items-center justify-between flex-col bg-text rounded-xl gap-5 p-5"
      >
        <div className="text-center w-full">
          <div className="relative text-4xl font-bold flex items-baseline justify-center gap-4 mb-3">
            <ScrambleText text="DOT" className="mb-2 ml-[32px]" />
            <animated.span
              style={{
                transform: dotAnimation.y.to((y) => `translateY(${y}px)`),
                display: 'inline-block',
                position: 'absolute',
                bottom: '16px',
                width: '15px',
                height: '15px',
                borderRadius: '50%',
                backgroundColor: '#ffffffff',
              }}
            />
            <ScrambleText text="Vision" />
          </div>
          <div className="text-sm font-mono opacity-50">
            <ScrambleText text="dashboard for tracking wallet activity and transactions" />
          </div>
        </div>

        <Button
          variant="primary"
          size="lg"
          onClick={() => router.push('/dashboard')}
          className="hover:scale-110"
        >
          Try Demo
        </Button>
      </animated.div>
    </animated.div>
  );
}
