interface elementStructure<ItemType> extends Record<string, ItemType> {
}

export class CustomArray<ItemType> {
    private length: number = 0;
    data: elementStructure<ItemType> = {};
    constructor(...values: ItemType[]) {
        values.forEach((x) => this.push(x));
    }
    get(index: number):ItemType {
        return this.data[index];
    }

    push(item: ItemType):elementStructure<ItemType> {
        this.data[this.length] = item;
        this.length++;
        return this.data;
    }
    print() {
        const result: string[] = [];
        for (let i = 0; i < this.length; i++) {
            result.push(`${this.data[i]}`);
        }
        console.log(`[${result.join(",")}]`);
    }

    pop():ItemType {
        // let newData:elementStructure<ItemType> = {};
        // for (let i = 0;i<this.length-1;i++) {
        // newData[i] = this.data[i];
        // }
        // this.data = newData;
        const lastItem = this.data[this.length - 1];
        delete this.data[this.length - 1];
        this.length--;
        return lastItem;
    }

    delete(index: number):elementStructure<ItemType> {
        delete this.data[index];
        for (let i = index + 1; i < this.length; i++) {
            this.data[i - 1] = this.data[i];
        }
        delete this.data[this.length - 1];
        this.length--;
        return this.data;
    }

    unshiftOne(item: ItemType):elementStructure<ItemType> {
        let temp: ItemType = item;
        let next: ItemType;
        this.push(this.data[this.length]);
        for (let i = 0; i < this.length; i++) {
            next = this.data[i];
            this.data[i] = temp;
            temp = next;
        }
        return this.data;
    }

    unshift(...items: ItemType[]):elementStructure<ItemType> {
        for (let i = 0; i < items.length; i++) {
            this.unshiftOne(items[i]);
        }
        return this.data;
    }

    shift():ItemType | undefined {
        if (this.length > 0) {
            const deletedElement = this.data[0];
            for (let i = 0; i < this.length - 1; i++) {
                this.data[i] = this.data[i + 1];
            }
            this.delete(this.length - 1);
            return deletedElement;
        }
        return undefined;
    }
}

const customArr = new CustomArray<string>(
    "Este Item debe desaparecer",
    "lo",
    "logre",
);
customArr.shift();
console.log(customArr.data);
