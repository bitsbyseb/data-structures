class Node<ValueType> {
    next: Node<ValueType> | null = null;
    constructor(public value: ValueType) {}
}

class Queue<ValueType> {
    private top: Node<ValueType> | null = null;
    private bottom: Node<ValueType> | null = null;
    private length: number = 0;

    peek() {
        return this.top;
    }

    enqueue(value: ValueType) {
        const newNode = new Node(value);
        if (this.length === 0) {
            this.top = newNode;
            this.bottom = newNode;
        } else if (this.bottom !== null) {
            this.bottom.next = newNode;
            this.bottom = newNode;
        }
        this.length++;
        return this;
    }

    dequeue() {
        if (this.top !== null) {
            const temporalPointer = this.top.next;
            this.top = temporalPointer;
            this.length--;
        }
        return this;
    }
}

const myQueue = new Queue<number>();
console.log(myQueue.enqueue(1));
console.log(myQueue.enqueue(2));
console.log(myQueue.dequeue());
