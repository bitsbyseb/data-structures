interface listItem<ValueType> {
    value: ValueType;
    next: listItem<ValueType> | null;
}

class Node<ValueType> implements listItem<ValueType> {
    value: ValueType;
    next: Node<ValueType> | null;
    constructor(firstValue: ValueType) {
        this.value = firstValue;
        this.next = null;
    }
}

export class singlyLinkedList<ValueType> {
    private head: Node<ValueType>;
    private tail: Node<ValueType>;
    private length: number = 1;
    constructor(value: ValueType) {
        this.head = new Node(value);
        this.tail = this.head;
    }

    append(value: ValueType):singlyLinkedList<ValueType> {
        const newNode = new Node<ValueType>(value);
        this.tail.next = newNode;
        this.tail = newNode;
        this.length++;
        return this;
    }

    prepend(value: ValueType):singlyLinkedList<ValueType> {
        const newNode = new Node<ValueType>(value);
        newNode.next = this.head;
        this.head = newNode;
        this.length++;
        return this;
    }

    insert(index: number, value: ValueType):singlyLinkedList<ValueType> {
        if (index >= this.length) return this.append(value);
        if (index === 0) return this.prepend(value);
        const newNode = new Node<ValueType>(value);
        let count = 0;
        let currentObj: Node<ValueType> = this.head;
        while (count !== index - 1) {
            if (currentObj.next !== null) {
                currentObj = currentObj.next;
                count++;
            }
        }
        const temporalPointer = currentObj.next;
        newNode.next = temporalPointer;
        currentObj.next = newNode;
        this.length++;
        return this;
    }

    remove(index: number):singlyLinkedList<ValueType> {
        let count = 0;
        let previousNode:Node<ValueType> = this.head;
        let currentObj: Node<ValueType> = this.head;
        while (count !== index) {
            if (currentObj.next !== null) {
                currentObj = currentObj.next;
                count++;
            }
            if (count === index-1) {
                previousNode = currentObj;
            }
        }
        const temporalPointer = currentObj.next;
        previousNode.next = temporalPointer;
        this.length--;
        return this;
    }
}

const myLinkedList = new singlyLinkedList<number>(1);
myLinkedList.append(2);
myLinkedList.append(3);
myLinkedList.append(4);
console.log(myLinkedList.insert(2, 5));
console.log(myLinkedList.remove(2));
