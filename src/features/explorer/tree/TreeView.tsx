import {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
	type MouseEvent,
} from "react";
import { cn } from "@/shared/utils/cn";
import { STYLE, drawTree, hitTest } from "./tree-draw";
import { computeLayout } from "./tree-layout";
import { subtreeIds, type Tree } from "./tree-model";
import { useTree } from "./useTree";

/** Time allowed between two clicks for them to count as a double click. */
const DOUBLE_CLICK_MS = 200;

const controlClass =
	"mx-[5px] inline-block cursor-pointer rounded-[3px] border-0 bg-[#007cba] px-[10px] py-[5px] text-[13.3333px] leading-[normal] text-white no-underline hover:bg-[#005a87] disabled:cursor-not-allowed disabled:bg-[#ccc]";

/** Width of one character in the tree's monospace font. */
const measureCharWidth = (): number => {
	const ctx = document.createElement("canvas").getContext("2d");
	if (!ctx) return 6;
	ctx.font = STYLE.font;
	return ctx.measureText("0").width;
};

const TreeCanvas = ({ tree }: { tree: Tree }) => {
	const scroller = useRef<HTMLDivElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const pending = useRef<number | null>(null);
	const [size, setSize] = useState({ width: 0, height: 0 });
	const [collapsed, setCollapsed] = useState<ReadonlySet<number>>(new Set());
	const [colors, setColors] = useState<ReadonlyMap<number, string>>(new Map());
	const [highlighted, setHighlighted] = useState<ReadonlySet<number>>(
		new Set(),
	);
	const [selectedLeaves, setSelectedLeaves] = useState<ReadonlySet<number>>(
		new Set(),
	);
	const [hovered, setHovered] = useState<number | null>(null);

	const charWidth = useMemo(() => measureCharWidth(), []);
	const longestLabel = useMemo(
		() => Math.max(0, ...tree.leaves.map((id) => tree.nodes[id].label.length)),
		[tree],
	);
	const layout = useMemo(
		() => computeLayout(tree, collapsed, longestLabel * charWidth),
		[tree, collapsed, longestLabel, charWidth],
	);

	const draw = useCallback(() => {
		const element = canvas.current;
		const box = scroller.current;
		const ctx = element?.getContext("2d");
		if (!element || !box || !ctx || size.width === 0) return;
		drawTree(
			ctx,
			tree,
			layout,
			{ colors, selectedLeaves, collapsed, hovered },
			{
				scrollLeft: box.scrollLeft,
				scrollTop: box.scrollTop,
				width: size.width,
				height: size.height,
				scale: window.devicePixelRatio || 1,
			},
			charWidth,
		);
	}, [
		tree,
		layout,
		colors,
		selectedLeaves,
		collapsed,
		hovered,
		size,
		charWidth,
	]);

	// Keep the canvas the size of the visible area.
	useEffect(() => {
		const box = scroller.current;
		if (!box) return;
		const update = () =>
			setSize({ width: box.clientWidth, height: box.clientHeight });
		update();
		const observer = new ResizeObserver(update);
		observer.observe(box);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const element = canvas.current;
		if (!element) return;
		const scale = window.devicePixelRatio || 1;
		element.width = Math.round(size.width * scale);
		element.height = Math.round(size.height * scale);
	}, [size]);

	useEffect(draw, [draw]);

	const pointOf = (event: MouseEvent) => {
		const box = scroller.current!;
		const rect = box.getBoundingClientRect();
		return {
			x: event.clientX - rect.left + box.scrollLeft,
			y: event.clientY - rect.top + box.scrollTop,
		};
	};

	const toggle = <T,>(set: ReadonlySet<T>, value: T): ReadonlySet<T> => {
		const next = new Set(set);
		if (!next.delete(value)) next.add(value);
		return next;
	};

	const toggleHighlight = (id: number) => {
		const on = !highlighted.has(id);
		setHighlighted(toggle(highlighted, id));
		const next = new Map(colors);
		for (const member of subtreeIds(tree, id)) {
			if (on) next.set(member, STYLE.highlightLine);
			else next.delete(member);
		}
		setColors(next);
	};

	const handleClick = (event: MouseEvent) => {
		const { x, y } = pointOf(event);
		const hit = hitTest(tree, layout, x, y, charWidth);
		if (!hit) return;
		if (hit.kind === "leaf") {
			setSelectedLeaves(toggle(selectedLeaves, hit.id));
			return;
		}
		// One click highlights a branch. Two quick clicks open or close it.
		if (pending.current !== null) {
			window.clearTimeout(pending.current);
			pending.current = null;
			setCollapsed(toggle(collapsed, hit.id));
		} else {
			pending.current = window.setTimeout(() => {
				pending.current = null;
				toggleHighlight(hit.id);
			}, DOUBLE_CLICK_MS);
		}
	};

	const handleMove = (event: MouseEvent) => {
		const { x, y } = pointOf(event);
		const hit = hitTest(tree, layout, x, y, charWidth);
		const nodeId = hit?.kind === "node" ? hit.id : null;
		if (nodeId !== hovered) setHovered(nodeId);
		if (canvas.current) {
			canvas.current.style.cursor = hit ? "pointer" : "default";
		}
	};

	const expandAll = () => setCollapsed(new Set());
	const collapseAll = () =>
		setCollapsed(
			new Set(
				tree.nodes[tree.root].children.filter((id) => !tree.nodes[id].leaf),
			),
		);

	return (
		<>
			<div
				ref={scroller}
				onScroll={draw}
				className="relative mt-[20px] h-[600px] resize-y overflow-scroll border border-dotted border-gray-400"
			>
				<div style={{ width: layout.width, height: layout.height }}>
					<canvas
						ref={canvas}
						role="img"
						aria-label={`Similarity tree of ${tree.leaves.length} species. The same data can be downloaded below.`}
						style={{ width: size.width, height: size.height }}
						className="sticky top-0 left-0 block"
						onClick={handleClick}
						onMouseMove={handleMove}
						onMouseLeave={() => setHovered(null)}
					/>
				</div>
			</div>
			<div className="my-[10px] rounded-[4px] border border-[#ddd] bg-[#f9f9f9] p-[10px]">
				<a
					href="/data/tree.tsv"
					download="pilbara_tree_data.tsv"
					className={controlClass}
				>
					📥 Download tree data
				</a>
				<button type="button" className={controlClass} onClick={expandAll}>
					🌳 Expand All
				</button>
				<button type="button" className={controlClass} onClick={collapseAll}>
					📁 Collapse All
				</button>
				<button
					type="button"
					className={controlClass}
					onClick={() => scroller.current?.scrollTo(0, 0)}
				>
					🔄 Reset View
				</button>
				<span className="ml-[15px] text-[#666]">
					{tree.nodes.length} total nodes, {tree.leaves.length} species
				</span>
			</div>
		</>
	);
};

/** Similarity tree of every sequence. Select a leaf, highlight or open a branch. */
export const TreeView = ({ className }: { className?: string }) => {
	const { tree, isPending, isError } = useTree();
	return (
		<div className={cn(className)}>
			{isPending && <p>Loading the similarity tree…</p>}
			{isError && <p role="alert">The tree data could not be loaded.</p>}
			{tree && <TreeCanvas tree={tree} />}
		</div>
	);
};
