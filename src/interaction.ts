import type { AtlasLink, AtlasNode } from './types';

export interface GraphCallbacks {
  onNode: (node: AtlasNode) => void;
  onPin: (node: AtlasNode) => void;
  onHover: (node: AtlasNode | null) => void;
  onLinkHover: (link: AtlasLink | null) => void;
  onBackground: () => void;
}

export function primaryHighlight(visible: { has(id: string): boolean }, pinned: string | null, hovered: string | null, selected: string | null) {
  return [pinned, hovered, selected].find(id => id && visible.has(id)) ?? null;
}

export function focusPoint(graph: HTMLElement) {
  const { width, height, left, top } = graph.getBoundingClientRect();
  const drawer = document.getElementById('detail-panel');
  const sidebar = document.getElementById('sidebar');
  const visibleLeft = width > 900 ? Math.max(0, (sidebar?.getBoundingClientRect().right ?? left) - left) : 0;
  if (!drawer || drawer.hidden) return { x: (visibleLeft + width) / 2, y: height / 2 };

  if (width > 600) {
    // offsetLeft measures the final position even while the drawer is sliding in.
    const right = Math.max(visibleLeft, drawer.offsetLeft - left - 16);
    return { x: (visibleLeft + right) / 2, y: height / 2 };
  }

  const bottom = drawer.offsetTop - top;
  const toolbarBottom = (document.querySelector('.view-switcher')?.getBoundingClientRect().bottom ?? top) - top;
  const captionBottom = (document.querySelector('.canvas-heading')?.getBoundingClientRect().bottom ?? top) - top;
  const visibleTop = Math.min(captionBottom + 8, Math.max(toolbarBottom + 8, bottom - 52));
  return { x: width / 2, y: (visibleTop + bottom) / 2 };
}
