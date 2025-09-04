# Data Structures in TypeScript

This project provides implementations of various common data structures using TypeScript, designed to run with Deno.

## Implemented Data Structures

This repository contains the following data structures:

*   **Array**: A custom implementation of a dynamic array.
*   **Graph**: A representation of a graph data structure.
*   **HashTable**: A hash table implementation for key-value storage.
*   **LinkedList**:
    *   Singly Linked List
    *   Doubly Linked List
*   **Queue**: A queue (First-In, First-Out) implementation.
*   **Stack**: A stack (Last-In, First-Out) implementation.
*   **Tree**: A basic tree structure.

## Project Structure

Each data structure is contained in its own file and directory. The `mod.ts` file serves as the main module, exporting all the data structures for easy use in other projects.

## How to Use

To use any of the data structures in this project, you can import them from the `mod.ts` file:

```typescript
import { Stack, CustomArray } from './mod.ts';

// Example using Stack
const myStack = new Stack<number>();
myStack.push(1);
myStack.push(2);
myStack.push(3);
console.log(myStack.peek()); // 3

// Example using CustomArray
const myArray = new CustomArray<string>('a', 'b', 'c');
myArray.print(); // [a,b,c]
```
