class Node {
    public left: Node | null = null;
    public right: Node | null = null;
    constructor(public value: number) {
    }
}

class BinarySearchTree {
    root: Node | null = null;
    insert(value: number) {
        const newNode = new Node(value);
        if (this.root === null) {
            this.root = newNode;
            return;
        }
        let currentNode: Node = this.root;
        while (true) {
            if (currentNode.value < value) {
                if (currentNode.right !== null) {
                    currentNode = currentNode.right;
                } else {
                    currentNode.right = newNode;
                    return this;
                }
            } else if (currentNode.value > value) {
                if (currentNode.left !== null) {
                    currentNode = currentNode.left;
                } else {
                    currentNode.left = newNode;
                    return this;
                }
            }
        }
    }
    search(value: number,node = this.root):Node | undefined {
        if (node === null) {
            return undefined;
        }
        if (node.value === value) {
            return node;
        }
        if (node.value > value) {
            return this.search(value,node.left);
        }
        if (node.value < value) {
            return this.search(value,node.right);
        }
    }
}
const newTree = new BinarySearchTree();
newTree.insert(4);
newTree.insert(2);
newTree.insert(6);
newTree.insert(1);
newTree.insert(3);
newTree.insert(5);
newTree.insert(7);
console.log(newTree);
console.log("Search node", newTree.search(6));
