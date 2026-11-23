import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, random, Easing} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadGrotesk} from '@remotion/google-fonts/SpaceGrotesk';

export const FPS = 30;
export const DURATION = 600; // 20s
const {fontFamily: anton} = loadAnton();
const {fontFamily: grotesk} = loadGrotesk();

const WINE = '#a3123f';
const PINK = '#ff4d8d';
const GOLD = '#ffd166';
const BEAT = 15; // 120 BPM @30fps

/** Kick-synced pulse 1 -> 0 each beat */
const usePulse = () => {
  const f = useCurrentFrame();
  return Math.exp(-((f % BEAT) / BEAT) * 5);
};

const Background = () => {
  const f = useCurrentFrame();
  const pulse = usePulse();
  return (
    <AbsoluteFill style={{background: '#14020a'}}>
      <AbsoluteFill style={{transform: `scale(${3.4 + pulse * 0.05})`, filter: 'blur(40px) saturate(1.5) brightness(.55)'}}>
        <OffthreadVideo src={staticFile('screencast.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${50 + Math.sin(f / 40) * 25}% ${30 + Math.cos(f / 55) * 10}%, ${PINK}55, transparent 55%)`, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg,#000a,transparent 30%,transparent 70%,#000c)'}} />
    </AbsoluteFill>
  );
};

const Device = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pulse = usePulse();
  const enter = spring({frame: f - 6, fps, config: {damping: 14, stiffness: 90}});
  const exit = interpolate(f, [DURATION - 85, DURATION - 55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const y = interpolate(enter, [0, 1], [1300, 0]) + Math.sin(f / 25) * 14 + exit * 900;
  const rot = interpolate(enter, [0, 1], [-14, 0]) + Math.sin(f / 50) * 1.5;
  const W = 1000, H = Math.round((W * 864) / 1801) + 56;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', perspective: 1800}}>
      <div
        style={{
          width: W, height: H, marginTop: 70, borderRadius: 34, overflow: 'hidden', background: '#111',
          transform: `translateY(${y}px) rotateX(${interpolate(enter, [0, 1], [35, 6])}deg) rotateZ(${rot}deg) scale(${1 + pulse * 0.012 - exit * 0.3})`,
          boxShadow: `0 60px 140px #000d, 0 0 ${80 + pulse * 60}px ${PINK}66, 0 0 0 3px #ffffff22`,
        }}
      >
        <div style={{height: 56, background: '#1c1c22', display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px'}}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
          <div style={{flex: 1, margin: '0 40px', height: 30, borderRadius: 15, background: '#2c2c34', color: '#aaa', fontFamily: grotesk, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>🔒 winio.app</div>
        </div>
        <OffthreadVideo src={staticFile('screencast.mp4')} muted style={{width: W, height: H - 56, objectFit: 'cover', display: 'block'}} />
      </div>
    </AbsoluteFill>
  );
};

const Title = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pulse = usePulse();
  const words = ['WEB', 'IN', '2026'];
  const shrink = interpolate(f, [60, 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const outro = interpolate(f, [DURATION - 80, DURATION - 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', top: interpolate(shrink, [0, 1], [640, 120]), opacity: 1 - outro, flexWrap: 'nowrap', display: 'flex', gap: interpolate(shrink, [0, 1], [30, 24]), alignItems: 'baseline', justifyContent: 'center', transform: `scale(${interpolate(shrink, [0, 1], [1.1, 1])})`}}>
        {words.map((w, i) => {
          const s = spring({frame: f - i * 6, fps, config: {damping: 9, stiffness: 160, mass: 0.7}});
          return (
            <span key={w} style={{fontFamily: anton, fontSize: 190, lineHeight: 1, color: i === 2 ? 'transparent' : '#fff', background: i === 2 ? `linear-gradient(90deg,${GOLD},${PINK})` : undefined, WebkitBackgroundClip: i === 2 ? 'text' : undefined, backgroundClip: i === 2 ? 'text' : undefined, display: 'inline-block', transform: `translateY(${(1 - s) * 400}px) scale(${s * (1 + pulse * 0.04)}) rotate(${(1 - s) * -12}deg)`, opacity: s, textShadow: i === 2 ? undefined : `0 0 40px ${PINK}88`, letterSpacing: 2}}>
              {w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const captions: {from: number; to: number; text: string; emoji: string}[] = [
  {from: 90, to: 170, text: 'SCROLL = CINEMA', emoji: '🎬'},
  {from: 170, to: 260, text: 'SMOOTH AS WINE', emoji: '🍷'},
  {from: 260, to: 350, text: 'GSAP MAGIC', emoji: '✨'},
  {from: 350, to: 440, text: 'HEBREW-FIRST RTL', emoji: '🇮🇱'},
  {from: 440, to: 520, text: 'GLASS UI', emoji: '🧊'},
];

const Caption = ({text, emoji, dur}: {text: string; emoji: string; dur: number}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 10, stiffness: 180}});
  const out = interpolate(f, [dur - 8, dur], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <div style={{position: 'absolute', bottom: 270, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: out, transform: `scale(${s}) translateY(${(1 - s) * 80}px) rotate(${Math.sin(f / 9) * 1.2}deg)`}}>
      <div style={{fontFamily: grotesk, fontWeight: 700, fontSize: 72, color: '#fff', background: '#000a', backdropFilter: 'blur(10px)', border: `3px solid ${PINK}`, padding: '22px 46px', borderRadius: 70, boxShadow: `0 10px 50px ${PINK}66`, whiteSpace: 'nowrap'}}>
        <span style={{marginRight: 18}}>{emoji}</span>{text}
      </div>
    </div>
  );
};

const stickers: {at: number; label: string; x: number; y: number; rot: number; color: string}[] = [
  {at: 40, label: 'Next.js 15', x: 70, y: 400, rot: -8, color: '#fff'},
  {at: 110, label: 'GSAP ⚡', x: 730, y: 520, rot: 7, color: GOLD},
  {at: 200, label: 'Lenis 🌊', x: 60, y: 1280, rot: -6, color: '#7cf7d4'},
  {at: 285, label: '240 FRAMES', x: 690, y: 1330, rot: 6, color: PINK},
  {at: 370, label: 'Tailwind 🎨', x: 70, y: 470, rot: 5, color: '#67e8f9'},
  {at: 455, label: '60 FPS 🔥', x: 700, y: 480, rot: -7, color: GOLD},
];

const Sticker = ({label, x, y, rot, color}: {label: string; x: number; y: number; rot: number; color: string}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 7, stiffness: 200, mass: 0.6}});
  const out = interpolate(f, [62, 75], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: x, top: y + Math.sin(f / 10) * 10, transform: `scale(${s * out}) rotate(${rot + (1 - s) * 40}deg)`, fontFamily: grotesk, fontWeight: 700, fontSize: 48, padding: '16px 34px', borderRadius: 24, background: color, color: '#111', boxShadow: '0 14px 40px #000a, 0 0 0 5px #fff3', whiteSpace: 'nowrap'}}>
      {label}
    </div>
  );
};

const Outro = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 11, stiffness: 120}});
  const pulse = usePulse();
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingTop: 100}}>
      <div style={{transform: `scale(${s * (1 + pulse * 0.03)})`, textAlign: 'center', fontFamily: grotesk}}>
        <div style={{fontFamily: anton, fontSize: 150, color: '#fff', letterSpacing: 4, lineHeight: 1.05}}>OPEN SOURCE</div>
        <div style={{fontSize: 56, fontWeight: 700, color: GOLD, marginTop: 24}}>⭐ Star it on GitHub</div>
        <div style={{display: 'inline-block', marginTop: 40, fontSize: 46, fontWeight: 700, color: '#111', background: '#fff', padding: '18px 44px', borderRadius: 60, boxShadow: `0 0 70px ${PINK}`}}>
          github.com/yonash24/winio
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Particles = ({count = 36, from = 0}: {count?: number; from?: number}) => {
  const f = useCurrentFrame() - from;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: count}).map((_, i) => {
        const r = (k: string) => random(`${k}${i}`);
        const x = r('x') * 1080;
        const speed = 2 + r('s') * 5;
        const y = (((r('y') * 2200 - f * speed) % 2200) + 2200) % 2200 - 150;
        const size = 8 + r('z') * 22;
        return <div key={i} style={{position: 'absolute', left: x + Math.sin(f / 20 + i) * 30, top: y, width: size, height: size, borderRadius: '50%', background: i % 3 ? PINK : GOLD, opacity: 0.35 + r('o') * 0.4, filter: 'blur(1px)'}} />;
      })}
    </AbsoluteFill>
  );
};

const Confetti = () => {
  const f = useCurrentFrame();
  const colors = [GOLD, PINK, '#fff', '#7cf7d4'];
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: 70}).map((_, i) => {
        const a = random(`a${i}`) * Math.PI * 2, v = 14 + random(`v${i}`) * 26;
        const x = 540 + Math.cos(a) * v * f * 0.9, y = 900 + Math.sin(a) * v * f * 0.9 + 0.7 * f * f;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 18, height: 30, background: colors[i % 4], transform: `rotate(${f * (10 + i)}deg)`, opacity: interpolate(f, [30, 60], [1, 0], {extrapolateRight: 'clamp'})}} />;
      })}
    </AbsoluteFill>
  );
};

const Progress = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / DURATION) * 100}%`, background: `linear-gradient(90deg,${PINK},${GOLD})`, zIndex: 9}} />;
};

export const Reel = () => {
  const f = useCurrentFrame();
  const flash = interpolate(f, [0, 4], [0.9, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Audio src={staticFile('music.mp3')} volume={(fr) => interpolate(fr, [0, 15, DURATION - 45, DURATION], [0, 0.9, 0.9, 0])} />
      <Background />
      <Particles />
      <Device />
      <Title />
      {stickers.map((s) => (
        <Sequence key={s.label} from={s.at} durationInFrames={75} layout="none">
          <Sticker {...s} />
        </Sequence>
      ))}
      {captions.map((c) => (
        <Sequence key={c.text} from={c.from} durationInFrames={c.to - c.from} layout="none">
          <Caption text={c.text} emoji={c.emoji} dur={c.to - c.from} />
        </Sequence>
      ))}
      <Sequence from={525} layout="none"><Outro /></Sequence>
      <Sequence from={525} layout="none"><Confetti /></Sequence>
      <Progress />
      <AbsoluteFill style={{background: '#fff', opacity: flash, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
