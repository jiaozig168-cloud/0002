const preview = document.querySelector('.preview');
    const moodOptions = [...document.querySelectorAll('.mood-option')];
    const setMood = (mood) => {
      preview.classList.toggle('is-random', mood === 'random');
      preview.classList.toggle('is-good', mood === 'good');
      document.querySelector('.after-state').setAttribute('aria-hidden', String(mood !== 'random'));
      document.querySelector('.good-state').setAttribute('aria-hidden', String(mood !== 'good'));
      moodOptions.forEach((option) => {
        option.setAttribute('aria-pressed', String(option.classList.contains(`mood-${mood}`)));
      });
    };
    document.querySelector('.mood-random').addEventListener('click', () => setMood('random'));
    document.querySelector('.mood-thinking').addEventListener('click', () => setMood('thinking'));
    document.querySelector('.mood-good').addEventListener('click', () => setMood('good'));
    const resultScreen = document.querySelector('.result-screen');
    const randomFrames = ['frame32.svg', 'frame33.svg', 'frame34.svg', 'frame35.svg', 'frame36.svg'];
    const resultFrame = document.querySelector('.result-frame');
    document.querySelector('.choose-trigger').addEventListener('click', () => {
      resultFrame.src = randomFrames[Math.floor(Math.random() * randomFrames.length)];
      preview.classList.add('show-result');
      resultScreen.setAttribute('aria-hidden', 'false');
    });
    document.querySelector('.result-back').addEventListener('click', () => {
      preview.classList.remove('show-result');
      resultScreen.classList.remove('show-share');
      resultScreen.setAttribute('aria-hidden', 'true');
      document.querySelector('.share-state').setAttribute('aria-hidden', 'true');
    });
    document.querySelector('.retry-trigger').addEventListener('click', () => {
      preview.classList.remove('show-result');
      resultScreen.classList.remove('show-share');
      resultScreen.setAttribute('aria-hidden', 'true');
      document.querySelector('.share-state').setAttribute('aria-hidden', 'true');
    });
    const shareState = document.querySelector('.share-state');
    const shareCardFrame = document.querySelector('.share-card-frame');
    document.querySelector('.share-trigger').addEventListener('click', () => {
      shareCardFrame.src = resultFrame.src;
      resultScreen.classList.add('show-share');
      shareState.setAttribute('aria-hidden', 'false');
    });
    document.querySelector('.share-close').addEventListener('click', () => {
      resultScreen.classList.remove('show-share');
      shareState.setAttribute('aria-hidden', 'true');
    });
