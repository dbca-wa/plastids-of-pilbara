import { LAYOUT, type Layout } from "./tree-layout";
import { countLeaves, type Tree } from "./tree-model";

export const STYLE = {
	font: "10px monospace",
	fontSize: 10,
	lineColor: "#333",
	nodeColor: "#000",
	leafColor: "#000",
	highlightLine: "#f00",
	leafHighlight: "#90EE90",
	collapsedLabel: "#666",
	nodeRadius: 3,
	hoverGrowth: 2,
	lineWidth: 1,
} as const;

export interface DrawState {
	/** Colour overrides for nodes in a highlighted branch. */
	colors: ReadonlyMap<number, string>;
	selectedLeaves: ReadonlySet<number>;
	collapsed: ReadonlySet<number>;
	hovered: number | null;
}

export interface View {
	scrollLeft: number;
	scrollTop: number;
	width: number;
	height: number;
	/** Device pixels per CSS pixel. */
	scale: number;
}

/** Centre of the pixel a coordinate falls in, so one pixel wide lines stay sharp. */
const crisp = (value: number): number => Math.floor(value) + 0.5;

/** Text shown beside a collapsed branch. */
export const collapsedLabel = (tree: Tree, id: number): string => {
	const count = countLeaves(tree, id);
	return `\u25B8 ${count} species`;
};

/** Draws the part of the tree that is inside the view. */
export const drawTree = (
	ctx: CanvasRenderingContext2D,
	tree: Tree,
	layout: Layout,
	state: DrawState,
	view: View,
	charWidth: number,
): void => {
	const { scale, scrollLeft, scrollTop, width, height } = view;
	ctx.setTransform(scale, 0, 0, scale, -scrollLeft * scale, -scrollTop * scale);
	ctx.clearRect(scrollLeft, scrollTop, width, height);
	ctx.lineWidth = STYLE.lineWidth;
	ctx.lineCap = "butt";
	ctx.font = STYLE.font;
	ctx.textBaseline = "middle";

	const top = scrollTop - LAYOUT.rowHeight;
	const bottom = scrollTop + height + LAYOUT.rowHeight;

	const line = (
		x1: number,
		y1: number,
		x2: number,
		y2: number,
		colour: string,
	) => {
		ctx.strokeStyle = colour;
		ctx.beginPath();
		// Offset by half a pixel so one pixel wide lines are crisp.
		ctx.moveTo(crisp(x1), crisp(y1));
		ctx.lineTo(crisp(x2), crisp(y2));
		ctx.stroke();
	};

	for (const node of tree.nodes) {
		if (!node) continue;
		const placed = layout.placed[node.id];
		if (!placed) continue;
		if (placed.spanBottom < top && placed.y < top) continue;
		if (placed.spanTop > bottom && placed.y > bottom) continue;

		const colour = state.colors.get(node.id) ?? STYLE.lineColor;

		if (node.leaf) {
			// One branch from the parent runs straight to the label.
			line(placed.branchX, placed.y, layout.labelX, placed.y, colour);
			const rowTop = placed.y - LAYOUT.rowHeight / 2;
			const textWidth = node.label.length * charWidth;
			if (state.selectedLeaves.has(node.id)) {
				ctx.fillStyle = STYLE.leafHighlight;
				ctx.fillRect(layout.labelX, rowTop, textWidth, LAYOUT.rowHeight);
			}
			ctx.fillStyle = state.colors.get(node.id) ?? STYLE.leafColor;
			ctx.fillText(node.label, layout.labelX, placed.y - 0.5);
			continue;
		}

		// Branch from the parent.
		if (node.parent !== null) {
			line(placed.branchX, placed.y, placed.x, placed.y, colour);
		}

		const collapsed = state.collapsed.has(node.id);
		if (collapsed) {
			line(placed.x, placed.y, layout.labelX, placed.y, colour);
			ctx.fillStyle = STYLE.collapsedLabel;
			ctx.fillText(
				collapsedLabel(tree, node.id),
				layout.labelX,
				placed.y - 0.5,
			);
		} else {
			// Vertical span across the children.
			line(placed.x, placed.spanTop, placed.x, placed.spanBottom, colour);
		}

		const radius =
			STYLE.nodeRadius + (state.hovered === node.id ? STYLE.hoverGrowth : 0);
		ctx.fillStyle = state.colors.get(node.id) ?? STYLE.nodeColor;
		ctx.beginPath();
		ctx.arc(crisp(placed.x), crisp(placed.y), radius, 0, Math.PI * 2);
		ctx.fill();
		if (collapsed) {
			// A ring marks a branch that can be opened.
			ctx.strokeStyle = ctx.fillStyle;
			ctx.beginPath();
			ctx.arc(crisp(placed.x), crisp(placed.y), radius + 2, 0, Math.PI * 2);
			ctx.stroke();
		}
	}
};

export type Hit =
	{ kind: "leaf"; id: number } | { kind: "node"; id: number } | null;

/** Finds the node dot or leaf label under a point, in tree coordinates. */
export const hitTest = (
	tree: Tree,
	layout: Layout,
	px: number,
	py: number,
	charWidth: number,
): Hit => {
	for (const id of layout.rows) {
		const node = tree.nodes[id];
		const placed = layout.placed[id];
		if (!placed) continue;
		if (node.leaf) {
			const inRow = Math.abs(py - placed.y) <= LAYOUT.rowHeight / 2;
			const inLabel =
				px >= layout.labelX &&
				px <= layout.labelX + node.label.length * charWidth;
			if (inRow && inLabel) return { kind: "leaf", id };
		}
	}
	const reach = STYLE.nodeRadius + STYLE.hoverGrowth + 1;
	for (const node of tree.nodes) {
		if (!node || node.leaf) continue;
		const placed = layout.placed[node.id];
		if (!placed) continue;
		if (Math.hypot(px - placed.x, py - placed.y) <= reach) {
			return { kind: "node", id: node.id };
		}
	}
	return null;
};
