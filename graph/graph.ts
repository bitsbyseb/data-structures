class Graph {
    private adjacencies:Record<string,string[]> = {}
    length:number = 0;
    
    addVertex(value:string):void {
        this.adjacencies[value] = [];
        this.length++;
    }

    joinVertexes(vertex1:string,vertex2:string):void {
        if (Array.isArray(this.adjacencies[vertex1]) && Array.isArray(this.adjacencies[vertex2])) {
            this.adjacencies[vertex1].push(vertex2);
            this.adjacencies[vertex2].push(vertex1);
        }
    }
}