const encoder = new TextEncoder();

function print(data: string) {
    Deno.stdout.write(encoder.encode(data));
}

interface listItem<ValueType> {
    value: ValueType;
    next: listItem<ValueType> | null;
    prev: listItem<ValueType> | null;
}
class Node<ValueType> implements listItem<ValueType> {
    value: ValueType;
    next: Node<ValueType> | null;
    prev: Node<ValueType> | null;
    constructor(firstValue: ValueType) {
        this.value = firstValue;
        this.next = null;
        this.prev = null;
    }
}

export class DoublyLinkedList<ValueType> {
    private head: Node<ValueType>;
    private newNode: Node<ValueType> | null = null;
    private tail: Node<ValueType>;
    length: number = 1;
    constructor(value: ValueType) {
        this.head = new Node(value);
        this.tail = this.head;
    }

    append(value: ValueType): DoublyLinkedList<ValueType> {
        this.newNode = new Node(value);
        this.newNode.prev = this.tail;
        this.tail.next = this.newNode;
        this.tail = this.newNode;
        this.length++;
        this.newNode = null;
        return this;
    }

    prepend(value: ValueType): DoublyLinkedList<ValueType> {
        this.newNode = new Node(value);
        this.head.prev = this.newNode;
        this.newNode.next = this.head;
        this.head = this.newNode;
        this.length++;
        this.newNode = null;
        return this;
    }

    insert(index: number, value: ValueType): DoublyLinkedList<ValueType> {
        if (index >= this.length) return this.append(value);
        if (index === 0) return this.prepend(value);
        this.newNode = new Node(value);
        let count = 0;
        let currentObj: Node<ValueType> = this.head;
        while (count !== index - 1) {
            if (currentObj.next !== null) {
                currentObj = currentObj.next;
                count++;
            }
        }
        const temporalPointer = currentObj.next;
        const temporalPreviousElement = currentObj.prev;
        this.newNode.next = temporalPointer;
        this.newNode.prev = temporalPreviousElement;
        currentObj.next = this.newNode;
        this.length++;
        this.newNode = null;
        return this;
    }

    remove(index: number): DoublyLinkedList<ValueType> {
        let count = 0;
        let temporalPointer: Node<ValueType> | null = this.head.next;
        let previousNode: Node<ValueType> | null = this.head.prev;
        let currentObj: Node<ValueType> = this.head;
        if (index === 0 && temporalPointer !== null) {
            this.head = temporalPointer;
            this.head.prev = previousNode;
            this.length--;
            return this;
        }
        while (count < index) {
            if (currentObj.next !== null) {
                currentObj = currentObj.next;
                count++;
            }
            previousNode = currentObj.prev;
        }
        temporalPointer = currentObj.next;
        if (previousNode !== null) {
            previousNode.next = temporalPointer;
        }
        this.length--;
        return this;
    }

    printList() {
        let counter = 0;
        let currentObj: Node<ValueType> = this.head;
        while (counter < this.length) {
            print(`[${currentObj.value}]\t`);
            if (currentObj.next !== null) {
                currentObj = currentObj.next;
            }
            counter++;
        }
        print("\n");
    }
}

const myLinkedList = new DoublyLinkedList<number>(1);
myLinkedList.append(2);
myLinkedList.append(3);
myLinkedList.append(4);
myLinkedList.printList();
myLinkedList.remove(0);
myLinkedList.printList();
