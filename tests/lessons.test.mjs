import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS, lessonById } from '../js/lessons.js';
import { CLASSES } from '../js/coach.js';

test('каталог уроков содержит дебюты и основы', () => {
  assert.ok(LESSONS.length >= 5);
  assert.ok(LESSONS.some((lesson) => /Итальянская/.test(lesson.title)));
  assert.ok(LESSONS.some((lesson) => /Сицилианская/.test(lesson.title)));
  assert.ok(LESSONS.every((lesson) => lesson.steps.length >= 3));
});

test('урок по id находится и неизвестный id возвращает первый урок', () => {
  assert.equal(lessonById('italian').title, 'Итальянская партия');
  assert.equal(lessonById('unknown').id, LESSONS[0].id);
});

test('классификация содержит все основные маркировки', () => {
  assert.equal(CLASSES.brilliant.sym, '!!');
  assert.equal(CLASSES.great.sym, '‼');
  assert.equal(CLASSES.book.sym, '📖');
  assert.equal(CLASSES.miss.label, 'Упущена возможность');
  assert.equal(CLASSES.blunder.label, 'Зевок');
});

test('линии уроков и ходы пользователя согласованы', () => {
  for (const lesson of LESSONS) {
    assert.ok(lesson.line.length >= lesson.playerMoves.length);
    assert.ok(lesson.steps.length >= lesson.playerMoves.length);
    for (const uci of lesson.playerMoves) assert.ok(lesson.line.includes(uci));
  }
});
