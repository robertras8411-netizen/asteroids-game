// Pruebas automáticas del juego Asteroids
// Se ejecutan con: npm test
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const raiz = path.join(__dirname, '..');
const leer = (archivo) => fs.readFileSync(path.join(raiz, archivo), 'utf8');

test('existen los archivos principales del juego', () => {
  for (const archivo of ['index.html', 'game.js', 'favicon.svg', 'README.md']) {
    assert.ok(fs.existsSync(path.join(raiz, archivo)), 'Falta el archivo ' + archivo);
  }
});

test('index.html tiene el canvas y carga game.js', () => {
  const html = leer('index.html');
  assert.match(html, /<canvas id="canvas"/);
  assert.match(html, /<script src="game.js"><\/script>/);
});

test('game.js no tiene errores de sintaxis', () => {
  assert.doesNotThrow(() => new vm.Script(leer('game.js')));
});

test('game.js maneja los controles del juego', () => {
  const codigo = leer('game.js');
  for (const tecla of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space']) {
    assert.ok(codigo.includes(tecla), 'No se maneja la tecla ' + tecla);
  }
});