import { LAYOUT, computeLayout } from "./tree-layout";
import { buildTree, countLeaves, subtreeIds, type TreeRow } from "./tree-model";

// root(0) -> a(1) -> leaf 2, leaf 3 ; root -> leaf 4
const rows: TreeRow[] = [
	{ node_id: "0", parent_id: "", is_leaf: "0", distance: "0", label: "" },
	{ node_id: "1", parent_id: "0", is_leaf: "0", distance: "0.1", label: "" },
	{ node_id: "2", parent_id: "1", is_leaf: "1", distance: "0.2", label: ">A" },
	{ node_id: "3", parent_id: "1", is_leaf: "1", distance: "0.2", label: ">B" },
	{ node_id: "4", parent_id: "0", is_leaf: "1", distance: "0.3", label: ">C" },
];

describe("buildTree", () => {
	const tree = buildTree(rows);

	it("links children to parents and sets depths", () => {
		expect(tree.root).toBe(0);
		expect(tree.nodes[0].children).toEqual([1, 4]);
		expect(tree.nodes[1].children).toEqual([2, 3]);
		expect(tree.nodes[2].depth).toBe(2);
		expect(tree.maxLeafDepth).toBe(2);
	});

	it("lists leaves from top to bottom", () => {
		expect(tree.leaves).toEqual([2, 3, 4]);
	});

	it("collects subtrees and counts their leaves", () => {
		expect(subtreeIds(tree, 1).sort()).toEqual([1, 2, 3]);
		expect(countLeaves(tree, 1)).toBe(2);
		expect(countLeaves(tree, 4)).toBe(1);
	});
});

describe("computeLayout", () => {
	const tree = buildTree(rows);

	it("gives each leaf its own row and centres parents on their children", () => {
		const layout = computeLayout(tree, new Set(), 100);
		expect(layout.rows).toEqual([2, 3, 4]);
		const rowY = (index: number) =>
			LAYOUT.topPadding + index * LAYOUT.rowHeight + LAYOUT.rowHeight / 2;
		expect(layout.placed[2]?.y).toBe(rowY(0));
		expect(layout.placed[3]?.y).toBe(rowY(1));
		expect(layout.placed[1]?.y).toBe((rowY(0) + rowY(1)) / 2);
		expect(layout.placed[0]?.y).toBe((layout.placed[1]!.y + rowY(2)) / 2);
	});

	it("draws a collapsed node as one row and hides what is beneath it", () => {
		const layout = computeLayout(tree, new Set([1]), 100);
		expect(layout.rows).toEqual([1, 4]);
		expect(layout.placed[2]).toBeUndefined();
	});

	it("keeps the overall size when branches are collapsed", () => {
		const open = computeLayout(tree, new Set(), 100);
		const closed = computeLayout(tree, new Set([1]), 100);
		expect(closed.width).toBe(open.width);
		expect(closed.height).toBe(open.height);
	});

	it("never shrinks below the minimum size", () => {
		const layout = computeLayout(tree, new Set(), 10);
		expect(layout.width).toBe(LAYOUT.minWidth);
		expect(layout.height).toBe(LAYOUT.minHeight);
	});
});
