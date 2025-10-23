/**
 * 🧩 Algoritmo 1 — LRU Cache (Least Recently Used)
 * Complejidad: O(1) por operación
 *
 * @classdesc Implementación de un sistema de cache LRU eficiente
 */

class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

export class LRUCache {
  constructor(capacity) {
    if (capacity <= 0) throw new Error("La capacidad debe ser mayor que 0");
    this.capacity = capacity;
    this.map = new Map();
    this.head = new Node(null, null);
    this.tail = new Node(null, null);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  // Elimina un nodo de la lista
  _remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  // Inserta un nodo al frente (más reciente)
  _add(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  /**
   * Retorna el valor asociado a una clave
   * y marca el elemento como recientemente usado
   * @param {string} key
   * @returns {any|null}
   */
  get(key) {
    if (!this.map.has(key)) return null;
    const node = this.map.get(key);
    this._remove(node);
    this._add(node);
    return node.value;
  }

  /**
   * Inserta o actualiza un valor en el cache
   * @param {string} key
   * @param {any} value
   */
  put(key, value) {
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.value = value;
      this._remove(node);
      this._add(node);
    } else {
      const node = new Node(key, value);
      this.map.set(key, node);
      this._add(node);

      if (this.map.size > this.capacity) {
        const lru = this.tail.prev;
        this._remove(lru);
        this.map.delete(lru.key);
      }
    }
  }

  // Devuelve las claves en orden de uso (para depuración)
  keys() {
    const keys = [];
    let curr = this.head.next;
    while (curr !== this.tail) {
      keys.push(curr.key);
      curr = curr.next;
    }
    return keys;
  }
}

// Ejemplo de uso
if (import.meta.main) {
  const cache = new LRUCache(3);
  cache.put("a", 1);
  cache.put("b", 2);
  cache.put("c", 3);
  cache.get("a");
  cache.put("d", 4); // elimina "b"
  console.log(cache.keys()); // ["a", "c", "d"]
}
