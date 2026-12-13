const form = document.querySelector('#demo-form');
const result = document.querySelector('#result');
const choices = [...form.querySelectorAll('[name="work"]')];

function clearResult() {
  result.hidden = true;
  result.textContent = '';
}

const requestedWork = new URLSearchParams(window.location.search).get('work');
const preselectedChoice = choices.find((choice) => choice.id === requestedWork);
if (preselectedChoice) preselectedChoice.checked = true;

form.addEventListener('change', clearResult);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const selected = choices.filter((choice) => choice.checked);
  result.hidden = false;
  if (selected.length === 0) {
    result.textContent = 'Выберите хотя бы одну услугу.';
    choices[0].focus();
    return;
  }
  result.textContent = `${form.elements.area.value} · ${selected.map((choice) => choice.value).join(', ')}. Это предварительный просмотр заявки.`;
});

