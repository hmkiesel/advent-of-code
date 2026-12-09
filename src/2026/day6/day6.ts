// https://adventofcode.com/2026/day/6
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const day6 = async () => {
    const data = await readFile(path.join(__dirname, 'day6input.txt'), 'utf8');
    const rows = data.split(/\r?\n/);
    const edgesByNode = new Map<string, string[]>();
    for (const row of rows) {
        const [node, edgesString] = row.split('-');
        const edges = edgesString.split(',');
        edgesByNode.set(node, [...(edgesByNode.get(node) ?? []), ...edges]);

        for (const edge of edges) {
            edgesByNode.set(edge, [...(edgesByNode.get(edge) ?? []), node]);
        }
    }
    const allEdgesByNode = new Map(edgesByNode);

    while (edgesByNode.size > 1) {
        const outerNodes = new Set<string>();
        for (const [node, edges] of edgesByNode) {
            if (edges.length < 4) {
                outerNodes.add(node);
            }
        }
        for (const node of outerNodes) {
            const edges = edgesByNode.get(node) ?? [];
            for (const edge of edges) {
                const edgesWithoutNode = edgesByNode.get(edge)?.filter((value) => value !== node) ?? [];
                edgesByNode.set(edge, edgesWithoutNode);
            }
            edgesByNode.delete(node);
        }
    }
    console.log(edgesByNode.keys());

    // part 2
    const corners = [];
    for (const [node, edges] of allEdgesByNode) {
        if (edges.length === 2) {
            corners.push(node);
        }
    }

    const size = Math.sqrt(allEdgesByNode.size);
    const grid = new Array(size);
    const placedNodes = new Set();
    const coordsByNode = new Map();
    for (let i = 0; i < size; i++) {
        grid[i] = new Array(size);
        for (let j = 0; j < size; j++) {
            if (i === 0 && j === 0) {
                grid[i][j] = corners[2];
                placedNodes.add(corners[2]);
                coordsByNode.set(corners[2], `${i},${j}`);
            } else if (i === 0) {
                const prevNode = grid[i][j-1];
                const edges = allEdgesByNode.get(prevNode)?.filter((val) => !placedNodes.has(val)) ?? [];
                const nextNode = edges.find((val) => allEdgesByNode.get(val)?.length === 3);
                if (nextNode) {
                    grid[i][j] = nextNode;
                    placedNodes.add(nextNode);
                    coordsByNode.set(nextNode, `${i},${j}`);
                }
            } else if (j === 0) {
                const prevNode = grid[i-1][j];
                const edges = allEdgesByNode.get(prevNode)?.filter((val) => !placedNodes.has(val)) ?? [];
                const nextNode = edges.find((val) => allEdgesByNode.get(val)?.length === 3);
                if (nextNode) {
                    grid[i][j] = nextNode;
                    placedNodes.add(nextNode);
                    coordsByNode.set(nextNode, `${i},${j}`);
                }
            } else {
                const prevNode1 = grid[i-1][j];
                const prevNode2 = grid[i][j-1];
                const edges1 = allEdgesByNode.get(prevNode1)?.filter((val) => !placedNodes.has(val)) ?? [];
                const edges2 = allEdgesByNode.get(prevNode2)?.filter((val) => !placedNodes.has(val)) ?? [];
                const nextNode = edges1.find((val) => edges2.includes(val));
                if (nextNode) {
                    grid[i][j] = nextNode;
                    placedNodes.add(nextNode);
                    coordsByNode.set(nextNode, `${i},${j}`);
                }
            }
        }
    }

    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size/2; j++) {
            const cur = grid[i][j];
            const curCoords = `${i+20},${j+25}`;
            const next = grid[i][size - j];
            const nextCoords = `${i+20},${size-j+25}`;
            grid[i][j] = next;
            grid[i][size-j] = cur;
            coordsByNode.set(cur, nextCoords);
            coordsByNode.set(next, curCoords);
        }
    }

    console.log(coordsByNode.get('2026'));
}

day6();