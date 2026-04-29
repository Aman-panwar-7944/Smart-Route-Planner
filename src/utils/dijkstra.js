 

export class Graph {
  constructor() {
    this.nodes = new Set();
    this.adjacencyList = new Map();
  }

  addNode(node) {
    this.nodes.add(node);
    this.adjacencyList.set(node, []);
  }

  addEdge(node1, node2, weight) {
    this.adjacencyList.get(node1).push({ node: node2, weight: weight });
    this.adjacencyList.get(node2).push({ node: node1, weight: weight });
  }

  findShortestPath(startNode, endNode) {
    let times = {};
    let backtrace = {};
    let pq = new PriorityQueue();

    times[startNode] = 0;
    this.nodes.forEach(node => {
      if (node !== startNode) times[node] = Infinity;
    });

    pq.enqueue([startNode, 0]);

    while (!pq.isEmpty()) {
      let shortestStep = pq.dequeue();
      let currentNode = shortestStep[0];

      this.adjacencyList.get(currentNode).forEach(neighbor => {
        let time = times[currentNode] + neighbor.weight;

        if (time < times[neighbor.node]) {
          times[neighbor.node] = time;
          backtrace[neighbor.node] = currentNode;
          pq.enqueue([neighbor.node, time]);
        }
      });
    }
 
    let path = [endNode];
    let lastStep = endNode;

    while (lastStep !== startNode) {
      path.unshift(backtrace[lastStep]);
      lastStep = backtrace[lastStep];
    }

    return {
      path: path,
      distance: times[endNode]
    };
  }
}

 
class PriorityQueue {
  constructor() {
    this.values = [];
  }
  enqueue(val) {
    this.values.push(val);
    this.sort();
  }
  dequeue() {
    return this.values.shift();
  }
  sort() {
    this.values.sort((a, b) => a[1] - b[1]);
  }
  isEmpty() {
    return this.values.length === 0;
  }
}