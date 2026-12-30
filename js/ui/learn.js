import { LESSONS, TACTICS } from '../lessons.js';
import { byId, h } from './dom.js';
import { navigate } from './tabs.js';

let onPractice = null;

export function initLearn({ onPractice: practice } = {}) {
  onPractice = practice;
  const body = byId('learn-body');
  body.innerHTML = '';

  body.append(h('section.tactics-head.card', {},
    h('b.card-title', {}, `Дебютный репертуар · ${LESSONS.length} модулей`),
    h('p', {}, 'Учись по конкретным линиям за белых и чёрных от первых ходов до стандартных планов.')));

  for (const lesson of LESSONS) {
    const card = h('section.lesson-card.card', {},
      h('div.lesson-top', {},
        h('span.lesson-level', {}, lesson.level),
        h('b', {}, lesson.title)),
      h('p.lesson-description', {}, lesson.description),
      h('ol.lesson-steps', {}),
      h('div.lesson-actions', {},
        h('button.btn.primary', { type: 'button', onclick: () => {
          navigate('play');
          onPractice?.(lesson.fen, lesson.color, lesson.id);
        } }, 'Играть этот вариант')));

    const ol = card.querySelector('.lesson-steps');
    lesson.steps.forEach((step) => {
      ol.append(h('li', {},
        h('b', {}, step.move),
        h('span', {}, step.text)));
    });
    body.append(card);
  }

  body.append(h('section.tactics-head.card', {},
    h('b.card-title', {}, `Тактический зал · ${TACTICS.length} задач`),
    h('p', {}, 'Решай задачи от матовой атаки до сложного эндшпиля. За неправильный ход позиция не засчитывается.')));

  for (const tactic of TACTICS) {
    const card = h('section.lesson-card.card tactic-card', {},
      h('div.lesson-top', {},
        h('span.lesson-level tactic-level', {}, tactic.level),
        h('b', {}, tactic.title)),
      h('p.lesson-description', {}, tactic.description),
      h('ol.lesson-steps', {}),
      h('div.lesson-actions', {},
        h('button.btn.primary', { type: 'button', onclick: () => {
          navigate('play');
          onPractice?.(tactic.fen, tactic.color, tactic.id);
        } }, 'Решить задачу')));

    tactic.steps.forEach((step) => {
      card.querySelector('.lesson-steps').append(h('li', {},
        h('b', {}, step.move),
        h('span', {}, step.text)));
    });
    body.append(card);
  }
}
