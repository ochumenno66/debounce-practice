const textinput = document.getElementById('text-input');
const output = document.getElementById('output');
let timer;

textinput.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    output.textContent = textinput.value;
  }, 300);
});
