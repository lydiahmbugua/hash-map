class HashMap {
  constructor() {
    this.loadFactor = 0.75;
    this.buckets = [];
    this.capacity = 16;
    this.count = 0;
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }
  set(key, value) {
    let bucket = this.hash(key);
    if (this.count >= this.loadFactor * this.capacity) {
      this.capacity *= 2;
      bucket = this.hash(key);
      let temp = [];
      this.count = 0;
      temp = this.buckets;
      this.buckets = [];
      temp.forEach((part) => {
        let current = part.head;
        while (current) {
          this.set(current.key, current.value);
          current = current.nextNode;
        }
      });
    }
    if (!this.buckets[bucket]) {
      const list = new LinkedList();
      list.append(value, key);
      this.buckets[bucket] = list;
    } else {
      const check = this.buckets[bucket].findKey(key);
      if (check == undefined) {
        this.buckets[bucket].append(value, key);
      } else {
        check.value = value;
      }
    }
    this.count++;
  }
  get(key) {
    const bucket = this.hash(key);
    if (!this.buckets[bucket]) {
      return null;
    } else {
      const check = this.buckets[bucket].findKey(key);
      if (check == undefined) {
        return null;
      } else {
        return check.value;
      }
    }
  }
  has(key) {
    const bucket = this.hash(key);
    if (!this.buckets[bucket]) {
      return false;
    } else {
      const check = this.buckets[bucket].findKey(key);
      if (check === undefined) {
        return false;
      } else {
        return true;
      }
    }
  }
  remove(key) {
    const hasKey = this.has(key);
    if (hasKey === false) {
      return false;
    } else {
      this.buckets[this.hash(key)].removeAt(key);
      this.count--;
      return true;
    }
  }
  length() {
    let counter = 0;
    this.buckets.forEach((bucket) => {
      if (bucket != undefined) {
        counter += bucket.getSize();
      }
    });
    return counter;
  }
  clear() {
    this.buckets = [];
    this.count = 0;
  }
  keys() {
    let keysArr = [];
    this.buckets.forEach((bucket) => {
      if (bucket === undefined) {
        return;
      } else {
        let current = bucket.head;
        while (current) {
          keysArr.push(current.key);
          current = current.nextNode;
        }
      }
    });
    return keysArr;
  }
  values() {
    let valuesArr = [];
    this.buckets.forEach((bucket) => {
      if (bucket === undefined) {
        return;
      } else {
        let current = bucket.head;
        while (current) {
          valuesArr.push(current.value);
          current = current.nextNode;
        }
      }
    });
    return valuesArr;
  }
  entries() {
    let entriesArr = [];
    this.buckets.forEach((bucket) => {
      if (bucket == undefined) {
        return;
      } else {
        let current = bucket.head;
        while (current) {
          let entry = [];
          entry.push(current.key, current.value);
          entriesArr.push(entry);
          current = current.nextNode;
        }
      }
    });
    return entriesArr;
  }
}
class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  append(value, key) {
    const newNode = new Node(value, key);
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
    }
    this.size++;
    return newNode;
  }
  findKey(key) {
    let current = this.head;

    while (current) {
      if (current.key == key) {
        return current;
      } else {
        current = current.nextNode;
      }
    }
    return;
  }
  removeAt(key) {
    let current = this.head;
    let prev = null;
    while (current) {
      if (this.head.key == key) {
        this.head = this.head.nextNode;
        break;
      }
      if (key == current.key) {
        prev.nextNode = current.nextNode;
        break;
      } else {
        prev = current;
        current = current.nextNode;
      }
    }
    this.size--;
  }
  getSize() {
    return this.size;
  }
}
class Node {
  constructor(value = null, key, nextNode = null) {
    this.value = value;
    this.key = key;
    this.nextNode = nextNode;
  }
}
export default HashMap;
