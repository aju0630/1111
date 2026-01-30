// src/hooks/useSound.ts
import { useRef } from 'react';

// ！！！核心步骤：请将下方的示例URL替换成你刚刚复制的真实在线音效链接！！！
const soundMap: Record<string, string> = {
  click: 'https://opengameart.org/sites/default/files/Menu%20Selection%20Click.wav', // 替换成你的UI点击音效URL
  start: 'https://freesound.org/people/X3nus/sounds/564911/download/564911__x3nus__night-across-the-stars-20.wav', // 替换成你的启动音效URL
  type: 'https://freesound.org/people/NoisyRedFox/sounds/760572/download/760572__noisyredfox__aggressivetyping.ogg', // 替换成你的打字音效URL
  correct: 'https://freesound.org/people/StavSounds/sounds/546081/download/546081__stavsounds__correct3.wav', // 替换成你的正确音效URL
  error: 'https://freesound.org/people/original_sound/sounds/372198/download/372198__original_sound__error-bleep-3.mp3', // 替换成你的错误音效URL
  gameOver: 'https://freesound.org/people/minimalistiga/sounds/767605/download/767605__minimalistiga__gameover-sfx.wav', // 替换成你的失败音效URL
  glitch: 'https://freesound.org/people/AlienXXX/sounds/196181/download/196181__alienxxx__digital-glitch_053.wav', // 故障音效URL
};

export function useSound() {
  const audioCache = useRef<Map<string, HTMLAudioElement>>(new Map());

  const play = (soundName: keyof typeof soundMap) => {
    // 浏览器安全策略：必须在用户交互后（如点击按钮）才能播放声音
    // 首次播放可能静音，这是正常现象，后续交互会正常
    const audioSrc = soundMap[soundName];
    if (!audioSrc) {
      console.warn(`未找到音效: ${soundName}`);
      return;
    }

    let audio = audioCache.current.get(soundName);
    if (!audio) {
      audio = new Audio(audioSrc);
      audio.volume = 0.5; // 设置音量（0.0 到 1.0）
      audioCache.current.set(soundName, audio);
    }

    // 重置播放进度并播放
    audio.currentTime = 0;
    audio.play().catch(e => {
      // 首次交互前的自动播放会被阻止，忽略此错误
      console.log('音效播放被阻止（通常是因为用户尚未与页面交互）:', e);
    });
  };

  return { play };
}
