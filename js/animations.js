import { portfolioData } from './data.js';

export const initTyping = () => {
  const element = document.querySelector('#typing-text');
  if (!element) return;

  const words = portfolioData.typingWords;
  let wordIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  const tick = () => {
    const currentWord = words[wordIndex % words.length];
    element.textContent = currentWord.slice(0, letterIndex);

    if (!deleting && letterIndex < currentWord.length) {
      letterIndex += 1;
      setTimeout(tick, 95);
      return;
    }

    if (!deleting && letterIndex === currentWord.length) {
      deleting = true;
      setTimeout(tick, 1100);
      return;
    }

    if (deleting && letterIndex > 0) {
      letterIndex -= 1;
      setTimeout(tick, 55);
      return;
    }

    deleting = false;
    wordIndex += 1;
    setTimeout(tick, 180);
  };

  tick();
};
