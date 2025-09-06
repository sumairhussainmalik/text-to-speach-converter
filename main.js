    const input = document.querySelector('input');
    const button = document.getElementById('btn');

    const texttospeach = () => {
      let text = input.value;
      const voice = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(voice);
    };

    button.addEventListener('click', texttospeach);