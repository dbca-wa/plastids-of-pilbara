/** One line of the tree data file. */
export interface TreeRow {
	node_id: string;
	parent_id: string;
	is_leaf: string;
	distance: string;
	label: string;
}

export interface TreeNode {
	id: number;
	parent: number | null;
	leaf: boolean;
	distance: number;
	label: string;
	/** Ids of the children, in the order they are drawn. */
	children: number[];
	/** Number of steps from the root. */
	depth: number;
}

export interface Tree {
	nodes: TreeNode[];
	root: number;
	/** Ids of the leaves from top to bottom. */
	leaves: number[];
	maxLeafDepth: number;
}

/** Builds the tree from its data rows. Node ids are positions in `nodes`. */
export const buildTree = (rows: TreeRow[]): Tree => {
	const nodes: TreeNode[] = [];
	for (const row of rows) {
		const id = Number(row.node_id);
		nodes[id] = {
			id,
			parent: row.parent_id === "" ? null : Number(row.parent_id),
			leaf: row.is_leaf === "1",
			distance: Number(row.distance),
			label: row.label,
			children: [],
			depth: 0,
		};
	}

	let root = 0;
	for (const node of nodes) {
		if (!node) continue;
		if (node.parent === null) {
			root = node.id;
		} else {
			nodes[node.parent]?.children.push(node.id);
		}
	}

	// Walk down from the root to set depths and collect leaves in drawing order.
	const leaves: number[] = [];
	let maxLeafDepth = 0;
	const stack = [root];
	while (stack.length > 0) {
		const node = nodes[stack.pop()!];
		if (node.parent !== null) node.depth = nodes[node.parent].depth + 1;
		if (node.leaf) {
			leaves.push(node.id);
			maxLeafDepth = Math.max(maxLeafDepth, node.depth);
		}
		for (let i = node.children.length - 1; i >= 0; i--) {
			stack.push(node.children[i]);
		}
	}

	return { nodes, root, leaves, maxLeafDepth };
};

/** Ids of the node and everything beneath it. */
export const subtreeIds = (tree: Tree, start: number): number[] => {
	const ids: number[] = [];
	const stack = [start];
	while (stack.length > 0) {
		const id = stack.pop()!;
		ids.push(id);
		stack.push(...tree.nodes[id].children);
	}
	return ids;
};

/** Number of leaves beneath a node, or 1 for a leaf. */
export const countLeaves = (tree: Tree, start: number): number =>
	subtreeIds(tree, start).filter((id) => tree.nodes[id].leaf).length;
