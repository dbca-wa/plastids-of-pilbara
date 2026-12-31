import type { Tree } from "./tree-model";

export const LAYOUT = {
	/** Horizontal distance between a node and its children. */
	branchLength: 15,
	/** Height of one row of leaves. */
	rowHeight: 12,
	topPadding: 50,
	leftPadding: 20,
	minWidth: 1000,
	minHeight: 1000,
	/** Space left of the labels, beyond the deepest branch. */
	labelGap: 50,
	/** Space right of the longest label. */
	rightMargin: 150,
	bottomMargin: 200,
} as const;

export interface PlacedNode {
	/** Where the branch to this node starts (the parent's x). */
	branchX: number;
	/** The node's own x. */
	x: number;
	/** The y of the horizontal branch to this node. */
	y: number;
	/** For internal nodes that are open, the vertical span across its children. */
	spanTop: number;
	spanBottom: number;
	/** True when the node is drawn as a single row. */
	row: boolean;
}

export interface Layout {
	placed: (PlacedNode | undefined)[];
	/** Ids drawn as a row, from top to bottom: open leaves and collapsed nodes. */
	rows: number[];
	/** Left edge of the labels. */
	labelX: number;
	width: number;
	height: number;
}

/**
 * Positions every visible node. A collapsed node is drawn as one row, like a
 * leaf, and hides everything beneath it. The overall size does not depend on
 * what is collapsed, so scrolling stays put when branches open and close.
 */
export const computeLayout = (
	tree: Tree,
	collapsed: ReadonlySet<number>,
	longestLabelWidth: number,
): Layout => {
	const { branchLength, rowHeight, topPadding, leftPadding } = LAYOUT;
	const placed: (PlacedNode | undefined)[] = new Array(tree.nodes.length);
	const rows: number[] = [];

	const labelX =
		tree.maxLeafDepth * branchLength + LAYOUT.labelGap + leftPadding;

	const place = (id: number): number => {
		const node = tree.nodes[id];
		const x = node.depth * branchLength + leftPadding;
		const branchX =
			node.parent === null
				? leftPadding
				: tree.nodes[node.parent].depth * branchLength + leftPadding;

		if (node.leaf || collapsed.has(id)) {
			const y = topPadding + rows.length * rowHeight + rowHeight / 2;
			rows.push(id);
			placed[id] = {
				branchX: node.leaf
					? (node.depth - 1) * branchLength + leftPadding
					: branchX,
				x,
				y,
				spanTop: y,
				spanBottom: y,
				row: true,
			};
			return y;
		}

		const childYs = node.children.map(place);
		const spanTop = childYs[0] ?? topPadding;
		const spanBottom = childYs[childYs.length - 1] ?? spanTop;
		const y = (spanTop + spanBottom) / 2;
		placed[id] = { branchX, x, y, spanTop, spanBottom, row: false };
		return y;
	};
	place(tree.root);

	const width = Math.max(
		LAYOUT.minWidth,
		Math.round(
			tree.maxLeafDepth * branchLength +
				LAYOUT.labelGap +
				longestLabelWidth +
				LAYOUT.rightMargin,
		),
	);
	const height = Math.max(
		LAYOUT.minHeight,
		tree.leaves.length * rowHeight + LAYOUT.bottomMargin,
	);

	return { placed, rows, labelX, width, height };
};
