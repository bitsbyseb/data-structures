type elementStructure<T> = [string, T][];
export class HashTable<valueType> {
    private data: elementStructure<valueType>[];
    constructor(private size: number) {
        this.data = new Array(size);
    }

    hashMethod(key: string):number {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash + key.charCodeAt(i) * i) % this.data.length;
        }
        return hash;
    }

    set(key: string, value: valueType):elementStructure<valueType>[] {
        const address = this.hashMethod(key);
        if (!this.data[address]) {
            this.data[address] = [];
        }
        this.data[address].push([key, value]);
        return this.data;
    }

    get(key: string):valueType | undefined {
        const address = this.hashMethod(key);
        const bucket = this.data[address];
        if (bucket) {
            for (let i = 0; i < bucket.length; i++) {
                if (bucket[i][0] === key) {
                    return bucket[i][1];
                }
            }
        }
        return undefined;
    }

    delete(key: string):[string,valueType] | undefined {
        const address = this.hashMethod(key);
        const currentBucket = this.data[address];
        const deletedElement = currentBucket.find((x) => x[0] === key);
        this.data[address] = currentBucket.filter((x) => x[0] !== key);
        return deletedElement;
    }

    getAllKeys(): string[] {
        const keys: string[] = [];
        for (let i = 0; i < this.data.length; i++) {
            if (typeof this.data[i] === "object") {
                for (let e = 0; e < this.data.length; e++) {
                    const element = this.data[i][e];
                    if (typeof element !== "undefined") {
                        keys.push(element[0]);
                    }
                }
            }
        }
        return keys;
    }
}

const newHash = new HashTable<number>(20);
console.log(newHash.set("Artyom", 2033));
console.log(newHash.set("Jose", 2033));
console.log(newHash.set("Ana", 2013));
console.log(newHash.set("Pedro", 2015));
console.log(newHash.get("Ana"));
console.log(newHash.getAllKeys());
