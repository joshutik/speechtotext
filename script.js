// Check browser support
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Your browser does not support Speech Recognition. Try Chrome or Edge.");
} else {
  const recognition = new SpeechRecognition();
  recognition.continuous = true; // Keep listening until stopped
  recognition.lang = 'en-US';    // Language
  recognition.interimResults = true;

  const resultDiv = document.getElementById('result');
  const startBtn = document.getElementById('start-btn');
  const stopBtn = document.getElementById('stop-btn');

  let finalTranscript = '';

  recognition.onresult = (event) => {
    let interimTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; i++) {
      let transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += transcript + ' ';
      } else {
        interimTranscript += transcript;
      }
    }

    resultDiv.innerHTML = finalTranscript + '<i style="color:gray;">' + interimTranscript + '</i>';
  };

  startBtn.onclick = () => {
    recognition.start();
  };

  stopBtn.onclick = () => {
    recognition.stop();
  };
}
