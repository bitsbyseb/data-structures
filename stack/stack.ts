class Node<ValueType> {
    next: Node<ValueType> | null = null;
    constructor(public value: ValueType) {}
}

class Stack<Value> {
    private top: Node<Value> | null = null;
    private bottom: Node<Value> | null = null;
    private length = 0;
    peek() {
        return this.top;
    }
    push(value: Value) {
        const newNode = new Node(value);
        if (this.length === 0) {
            this.top = newNode;
            this.bottom = newNode;
        } else {
            const temporalPointer = this.top;
            this.top = newNode;
            this.top.next = temporalPointer;
        }
        this.length++;
        return this;
    }

    pop() {
        const deletedElement = this.top;
        const temporalPointer = this.top?.next;
        if (temporalPointer) {
            this.top = temporalPointer;
        }
        this.length--;
        return deletedElement;
    }
}
