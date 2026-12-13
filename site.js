'use strict';

const search = document.querySelector('[data-search]');
if (search) {
  const groups = document.querySelectorAll('.catalog-group');
  const normalize = text => text.toLowerCase().replaceAll('ё', 'е');
  search.closest('label').hidden = false;
  search.addEventListener('input', () => {
    const words = normalize(search.value).trim().split(/\s+/);
    let total = 0;
    for (const group of groups) {
      let matches = 0;
      for (const item of group.querySelectorAll('[data-entry]')) {
        const text = normalize(item.textContent + ' ' + group.querySelector('h2').textContent);
        item.hidden = !words.every(word => text.includes(word));
        if (!item.hidden) matches++;
      }
      total += matches;
      group.hidden = matches === 0;
    }
    document.querySelector('[data-empty]').hidden = total > 0;
  });
}

const years = document.querySelector('[data-years]');
if (years) {
  const dates = document.querySelectorAll('[data-year]');
  years.closest('label').hidden = false;
  years.addEventListener('change', () => {
    for (const date of dates) date.hidden = Boolean(years.value && date.dataset.year !== years.value);
  });
}

const quiz = document.querySelector('[data-quiz]');
if (quiz) {
  const questions = [...quiz.querySelectorAll('fieldset')];
  const result = quiz.querySelector('.score');
  quiz.addEventListener('submit', event => {
    event.preventDefault();
    let points = 0;
    for (const question of questions) {
      const correct = question.querySelector(':checked')?.value === question.dataset.answer;
      if (correct) points++;
      const explanation = question.querySelector('.explanation');
      explanation.querySelector('strong')?.remove();
      const status = document.createElement('strong');
      status.textContent = correct ? 'Верно. ' : 'Ответ неверен. ';
      explanation.prepend(status);
      explanation.hidden = false;
    }
    result.textContent = `Правильных ответов: ${points} из ${questions.length}`;
  });
  quiz.addEventListener('reset', () => {
    result.textContent = '';
    for (const question of questions) question.querySelector('.explanation').hidden = true;
  });
}
