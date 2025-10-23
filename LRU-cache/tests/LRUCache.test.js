import assert from "node:assert/strict";
import { test } from "node:test";
import { LRUCache } from "../LRUCache.js";

test("Operaciones básicas del LRUCache", () => {
  const cache = new LRUCache(2);
  cache.put("a", 1);
  cache.put("b", 2);
  assert.equal(cache.get("a"), 1);
  cache.put("c", 3); // elimina "b"
  assert.equal(cache.get("b"), null);
  cache.put("a", 4); // actualiza "a"
  assert.equal(cache.get("a"), 4);
});

test("Acceso actualiza prioridad de uso", () => {
  const cache = new LRUCache(2);
  cache.put("x", 1);
  cache.put("y", 2);
  cache.get("x"); // x se vuelve reciente
  cache.put("z", 3); // elimina y
  assert.equal(cache.get("y"), null);
  assert.deepEqual(cache.keys(), ["x", "z"]);
});

test("Excepción por capacidad inválida", () => {
  assert.throws(() => new LRUCache(0), /mayor que 0/);
});
