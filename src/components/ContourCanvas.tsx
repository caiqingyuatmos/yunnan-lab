import { useEffect, useRef } from "react";

/**
 * 生成式等值线画布 —— 呼应实验室标识中的等高线纹样。
 * 标量场 = 少数几个低压/高压中心 + 多倍频程单纯形噪声（域扭曲）。
 * 噪声提供中小尺度扰动，使等值线呈现真实天气图般的不规则波动，
 * 整体场随时间缓慢平流、演变。
 */

/* —— 2D 单纯形噪声（种子化） ——————————————————————— */
const F2 = 0.5 * (Math.sqrt(3) - 1);
const G2 = (3 - Math.sqrt(3)) / 6;
const GRAD = [
  [1, 1], [-1, 1], [1, -1], [-1, -1],
  [1, 0], [-1, 0], [0, 1], [0, -1],
];

function makeNoise(seed: number) {
  const perm = new Uint8Array(512);
  const p = new Uint8Array(256);
  let s = seed >>> 0;
  const rand = () => {
    // xorshift32
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const t = p[i]; p[i] = p[j]; p[j] = t;
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];

  return (x: number, y: number): number => {
    const sk = (x + y) * F2;
    const i = Math.floor(x + sk);
    const j = Math.floor(y + sk);
    const t = (i + j) * G2;
    const x0 = x - (i - t);
    const y0 = y - (j - t);
    const i1 = x0 > y0 ? 1 : 0;
    const j1 = x0 > y0 ? 0 : 1;
    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;
    const ii = i & 255;
    const jj = j & 255;
    let n = 0;
    let tt = 0.5 - x0 * x0 - y0 * y0;
    if (tt > 0) {
      const g = GRAD[perm[ii + perm[jj]] & 7];
      tt *= tt;
      n += tt * tt * (g[0] * x0 + g[1] * y0);
    }
    tt = 0.5 - x1 * x1 - y1 * y1;
    if (tt > 0) {
      const g = GRAD[perm[ii + i1 + perm[jj + j1]] & 7];
      tt *= tt;
      n += tt * tt * (g[0] * x1 + g[1] * y1);
    }
    tt = 0.5 - x2 * x2 - y2 * y2;
    if (tt > 0) {
      const g = GRAD[perm[ii + 1 + perm[jj + 1]] & 7];
      tt *= tt;
      n += tt * tt * (g[0] * x2 + g[1] * y2);
    }
    return 70 * n; // 约 [-1, 1]
  };
}

/* —— 大尺度气压系统（仅决定整体格局） —————————————— */
interface Blob {
  cx: number; cy: number;
  rx: number; ry: number;
  speed: number; phase: number;
  amp: number; size: number;
}
const BLOBS: Blob[] = [
  { cx: 0.7, cy: 0.32, rx: 0.12, ry: 0.09, speed: 0.04, phase: 0.0, amp: 0.95, size: 0.22 },
  { cx: 0.26, cy: 0.66, rx: 0.15, ry: 0.11, speed: -0.03, phase: 1.9, amp: 0.85, size: 0.26 },
  { cx: 0.85, cy: 0.82, rx: 0.1, ry: 0.12, speed: 0.028, phase: 4.2, amp: 0.7, size: 0.2 },
];

const LEVELS = [0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4];
const MAIN_LEVEL_INDEX = 3;
const CHAIKIN_ITERS = 2;

type Pt = { x: number; y: number };

function keyOf(p: Pt) {
  return `${Math.round(p.x * 2)}:${Math.round(p.y * 2)}`;
}

function edgeId(a: string, b: string) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

/** 将 marching squares 短线段按端点接成连续折线（开放曲线或闭合环）。 */
function stitchPolylines(segs: [Pt, Pt][]): { pts: Pt[]; closed: boolean }[] {
  const pos = new Map<string, Pt>();
  const adj = new Map<string, string[]>();

  const touch = (p: Pt) => {
    const k = keyOf(p);
    if (!pos.has(k)) pos.set(k, p);
    if (!adj.has(k)) adj.set(k, []);
    return k;
  };

  for (const [a, b] of segs) {
    const ka = touch(a);
    const kb = touch(b);
    if (ka === kb) continue;
    adj.get(ka)!.push(kb);
    adj.get(kb)!.push(ka);
  }

  const used = new Set<string>();
  const polylines: { pts: Pt[]; closed: boolean }[] = [];

  const unusedNeighbor = (k: string) => {
    const nbs = adj.get(k);
    if (!nbs) return null;
    for (const nb of nbs) {
      const id = edgeId(k, nb);
      if (!used.has(id)) return nb;
    }
    return null;
  };

  const unusedDegree = (k: string) => {
    const nbs = adj.get(k);
    if (!nbs) return 0;
    let n = 0;
    for (const nb of nbs) if (!used.has(edgeId(k, nb))) n++;
    return n;
  };

  const walk = (start: string): { pts: Pt[]; closed: boolean } => {
    const pts: Pt[] = [pos.get(start)!];
    let cur = start;
    while (true) {
      const next = unusedNeighbor(cur);
      if (!next) return { pts, closed: false };
      used.add(edgeId(cur, next));
      if (next === start) {
        return { pts, closed: true };
      }
      pts.push(pos.get(next)!);
      cur = next;
    }
  };

  for (const k of adj.keys()) {
    if (unusedDegree(k) === 1) {
      const line = walk(k);
      if (line.pts.length > 1) polylines.push(line);
    }
  }
  for (const k of adj.keys()) {
    if (unusedDegree(k) > 0) {
      const line = walk(k);
      if (line.pts.length > 1) polylines.push(line);
    }
  }
  return polylines;
}

/** Chaikin 切角：保留起伏，收掉 marching squares 的尖角。 */
function chaikin(pts: Pt[], closed: boolean, iters: number): Pt[] {
  if (pts.length < 3) return pts;
  let cur = pts;
  for (let n = 0; n < iters; n++) {
    const next: Pt[] = [];
    const len = cur.length;
    if (closed) {
      for (let i = 0; i < len; i++) {
        const a = cur[i];
        const b = cur[(i + 1) % len];
        next.push({ x: 0.75 * a.x + 0.25 * b.x, y: 0.75 * a.y + 0.25 * b.y });
        next.push({ x: 0.25 * a.x + 0.75 * b.x, y: 0.25 * a.y + 0.75 * b.y });
      }
    } else {
      next.push(cur[0]);
      for (let i = 0; i < len - 1; i++) {
        const a = cur[i];
        const b = cur[i + 1];
        next.push({ x: 0.75 * a.x + 0.25 * b.x, y: 0.75 * a.y + 0.25 * b.y });
        next.push({ x: 0.25 * a.x + 0.75 * b.x, y: 0.25 * a.y + 0.75 * b.y });
      }
      next.push(cur[len - 1]);
    }
    cur = next;
  }
  return cur;
}

function strokePolyline(ctx: CanvasRenderingContext2D, pts: Pt[], closed: boolean) {
  if (pts.length < 2) return;
  ctx.beginPath();
  if (pts.length === 2) {
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[1].x, pts[1].y);
    ctx.stroke();
    return;
  }

  if (closed) {
    const last = pts[pts.length - 1];
    ctx.moveTo((last.x + pts[0].x) / 2, (last.y + pts[0].y) / 2);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      ctx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
    }
    ctx.closePath();
  } else {
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const midX = (pts[i].x + pts[i + 1].x) / 2;
      const midY = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
  }
  ctx.stroke();
}

export default function ContourCanvas({
  className = "",
  paused = false,
}: {
  className?: string;
  paused?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const noise = makeNoise(20220723);
    const noiseWarp = makeNoise(19491001);

    let raf = 0;
    let w = 0;
    let h = 0;
    let t = 40.0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    /**
     * 标量场。坐标以“屏幕短边”为单位，横向随宽高比延展，
     * 使特征尺度与屏幕尺寸无关。
     */
    const fieldAt = (nx: number, ny: number, aspect: number, time: number): number => {
      const x = nx * aspect;
      const y = ny;

      // 平流坐标：整个噪声场缓慢向东南漂移，并带一点整体旋转感
      const ax = x * 2.6 - time * 0.014;
      const ay = y * 2.6 + time * 0.008;

      // 域扭曲：先用一层低频噪声偏移采样坐标，等值线随之弯曲
      const wx = noiseWarp(ax * 0.55 + 13.7, ay * 0.55 + 5.1) * 0.4;
      const wy = noiseWarp(ax * 0.55 - 4.3, ay * 0.55 + 19.2) * 0.4;

      // 多倍频程噪声：长波定走势，短波只作轻微扰动，避免尖角
      const n =
        noise(ax * 0.7 + wx, ay * 0.7 + wy) * 0.56 +
        noise(ax * 1.6 + wx * 1.6 + 40.2, ay * 1.6 + wy * 1.6 - 8.8) * 0.27 +
        noise(ax * 3.4 - 11.4, ay * 3.4 + 27.9) * 0.04;

      // 大尺度气压中心：强度压低至与噪声相当，只塑造宏观格局
      let v = n;
      for (const b of BLOBS) {
        const bx = (b.cx + Math.cos(time * b.speed + b.phase) * b.rx) * aspect;
        const by = b.cy + Math.sin(time * b.speed * 1.25 + b.phase * 1.6) * b.ry;
        const dx = (x - bx) / (b.size * aspect);
        const dy = (y - by) / b.size;
        v += b.amp * Math.exp(-(dx * dx + dy * dy));
      }

      // 纬向背景梯度（南高北低）+ 超长波槽脊
      v += 0.34 * (1 - y) + 0.1 * Math.sin(x * 1.4 + time * 0.01);
      return v;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const aspect = w / h;
      const cell = Math.max(8, Math.round(Math.min(w, h) / 95));
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;

      const field = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          field[j * cols + i] = fieldAt(i / (cols - 1), j / (rows - 1), aspect, t);
        }
      }

      LEVELS.forEach((level, li) => {
        const isMain = li === MAIN_LEVEL_INDEX;
        ctx.strokeStyle = isMain
          ? "rgba(140, 180, 231, 0.85)"
          : `rgba(140, 180, 231, ${0.09 + li * 0.04})`;
        ctx.lineWidth = isMain ? 1.6 : 1;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";

        const segs: [Pt, Pt][] = [];
        const push = (p: Pt, q: Pt) => segs.push([p, q]);

        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = field[j * cols + i];
            const b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i + 1];
            const d = field[(j + 1) * cols + i];
            let idx = 0;
            if (a > level) idx |= 8;
            if (b > level) idx |= 4;
            if (c > level) idx |= 2;
            if (d > level) idx |= 1;
            if (idx === 0 || idx === 15) continue;

            const x = i * cell;
            const y = j * cell;
            const lerp = (v0: number, v1: number) =>
              Math.min(1, Math.max(0, (level - v0) / (v1 - v0 || 1e-6)));
            const top = { x: x + lerp(a, b) * cell, y };
            const right = { x: x + cell, y: y + lerp(b, c) * cell };
            const bottom = { x: x + lerp(d, c) * cell, y: y + cell };
            const left = { x, y: y + lerp(a, d) * cell };

            switch (idx) {
              case 1: case 14: push(left, bottom); break;
              case 2: case 13: push(bottom, right); break;
              case 3: case 12: push(left, right); break;
              case 4: case 11: push(top, right); break;
              case 5: push(top, left); push(bottom, right); break;
              case 6: case 9: push(top, bottom); break;
              case 7: case 8: push(top, left); break;
              case 10: push(top, right); push(left, bottom); break;
            }
          }
        }

        for (const line of stitchPolylines(segs)) {
          strokePolyline(ctx, chaikin(line.pts, line.closed, CHAIKIN_ITERS), line.closed);
        }
      });
    };

    const loop = () => {
      if (!pausedRef.current && !document.hidden) {
        t += 0.016;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    if (reduced) {
      draw(); // 静态一帧
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
