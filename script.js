const form = document.getElementById('surveyForm');
const resultDiv = document.getElementById('result');
const answersList = document.getElementById('answersList');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  answersList.innerHTML = '';

  formData.forEach((value, key) => {
    const li = document.createElement('li');
    li.textContent = `${key.toUpperCase()}: ${value}`;
    answersList.appendChild(li);
  });

  form.classList.add('hidden');
  resultDiv.classList.remove('hidden');
});
