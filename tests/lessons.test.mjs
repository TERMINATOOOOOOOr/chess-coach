import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS, TACTICS, lessonById } from '../js/lessons.js';
import { CLASSES } from '../js/coach.js';
import { Chess } from '../vendor/chess.js';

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
    assert.ok(lesson.steps.length >= 3);
    for (const uci of lesson.playerMoves) assert.ok(lesson.line.includes(uci));
    const chess = new Chess(lesson.fen);
    for (const uci of lesson.line) {
      assert.doesNotThrow(() => chess.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci[4],
      }), `${lesson.id}: ${uci}`);
    }
  }
});

test('тактический зал содержит сложные проверяемые линии', () => {
  assert.ok(TACTICS.length >= 6);
  for (const tactic of TACTICS) {
    const chess = new Chess(tactic.fen);
    assert.equal(chess.get(tactic.playerMoves[0].slice(0, 2)) !== null, true, tactic.id);
    for (const uci of tactic.line) {
      assert.doesNotThrow(() => chess.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci[4],
      }), `${tactic.id}: ${uci}`);
    }
  }
  assert.equal(lessonById('tactic-knight-fork').title, 'Вилка конём');
});
