const assert = require("node:assert/strict");
global.window = global;
require("../data.js");
const data = global.SINTAXIS_DATA;
const levelIds = data.levels.map(level => level.id);

assert.equal(levelIds.length, 6, "Deben existir los seis niveles educativos.");
assert.equal(new Set(levelIds).size, 6, "Los niveles no deben repetirse.");
assert.equal(data.exercises.length, 24, "El banco debe contener 24 ejercicios.");
for (const level of levelIds) {
  assert.ok(data.exercises.filter(item => item.level === level).length >= 4, `Faltan ejercicios en ${level}.`);
  assert.equal(data.syntaxTasks.filter(item => item.level === level).length, 2, `Deben existir dos bases de análisis en ${level}.`);
  const analysisActivities = data.exercises.filter(item => item.level === level).length + data.syntaxTasks.filter(item => item.level === level).length * 2;
  assert.ok(analysisActivities >= 8, `El apartado Analiza debe ofrecer al menos ocho actividades por nivel (${level}).`);
}
for (const item of data.exercises) {
  assert.ok(levelIds.includes(item.level), `Nivel desconocido en ${item.id}.`);
  assert.ok(item.prompt && item.explain, `Ejercicio incompleto: ${item.id}.`);
  assert.ok(item.options[item.answer] !== undefined, `Respuesta correcta inválida: ${item.id}.`);
}
for (const task of data.syntaxTasks) {
  const words = task.sentence.split(/\s+/);
  const targetIndex = words.findIndex((_, index) => task.target.every((word, offset) => words[index + offset] === word));
  assert.ok(targetIndex >= 0, `El grupo objetivo no aparece seguido en: ${task.sentence}`);
  assert.ok(task.target.includes(task.head), `El núcleo no está dentro del grupo objetivo: ${task.sentence}`);
  assert.ok(task.phraseType && task.function && task.explanation, `Tarea incompleta: ${task.sentence}`);
}
console.log("Validación correcta: 6 niveles, 24 ejercicios y al menos 8 actividades de análisis por nivel.");
