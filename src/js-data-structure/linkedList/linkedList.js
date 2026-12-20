class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor(value) {
    this.head = new Node(value);
    this.tail = this.head;
    this.length = 1;
  }

  push(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    }
    this.tail.next = newNode;
    this.tail = newNode;
    this.length++;
    return newNode;
  }

  pop() {
    let lastNode = this.head;
    let prevNode = this.head;

    while (lastNode.next) {
      prevNode = lastNode;
      lastNode = prevNode.next;
    }

    this.tail = prevNode;
    this.tail.next = null;
    this.length--;
    return lastNode;
  }

  unShift(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      this.length++;
      return newNode;
    }

    newNode.next = this.head;
    this.head = newNode;
    this.length++;
    return newNode;
  }

  shift() {
    const tempNode = this.head;
    this.head = this.head.next;
    this.head.next = this.head.next;
    tempNode.next = null;
    this.length--;
    if (this.length === 0) {
      this.tail = null;
    }
    return tempNode;
  }

  getByIndex(index) {
    let count=0;
    let tempNode = this.head;
    while (tempNode) {
      if (count == index) {
        return tempNode;
      }
      count++;
      tempNode = tempNode.next;
    }
    return null;
  }

  setByIndex(index, data) {
    let count = 0;
    let tempNode = this.head;
    while (tempNode) {
      if (count == index) {
        tempNode.data = data;
        // console.log("tempNode: ", tempNode);
        return tempNode;
      }
      count++;
      tempNode = tempNode.next;
    }
  }
}



const myLinkedList = new LinkedList(10);
console.log("myLinkedList: ", myLinkedList);

console.log("\n---------------------------");
console.log("pushing new value: ", myLinkedList.push(15));
console.log("pushing new value: ", myLinkedList.push(20));
console.log("pushing new value: ", myLinkedList.push(25));
console.log("myLinkedList after push: ", myLinkedList);
console.log("---------------------------");


console.log("\n---------------------------");
console.log("popping last value: ", myLinkedList.pop());
console.log("myLinkedList after pop: ", myLinkedList);
console.log("---------------------------");


console.log("\n---------------------------");
console.log("shifting value at starting - ", myLinkedList.shift());
console.log("myLinkedList after shift: ", myLinkedList);
console.log("---------------------------");


console.log("\n---------------------------");
console.log("unShifting value at starting - ", myLinkedList.unShift(5));
console.log("myLinkedList after unShift: ", myLinkedList);
console.log("---------------------------");


console.log("\n---------------------------");
console.log("get node of index 1: ", myLinkedList.getByIndex(1));
console.log("---------------------------");


console.log("\n---------------------------");
console.log("set node of index 1: ", myLinkedList.setByIndex(2, 50));
console.log("myLinkedList after set: ", myLinkedList);
console.log("---------------------------");

