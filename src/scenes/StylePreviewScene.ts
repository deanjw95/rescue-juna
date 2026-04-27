import Phaser from 'phaser';

const FONT = '"Jua", "Apple SD Gothic Neo", sans-serif';

// ── Style preview: 3 distinct options side by side ──────────────────────
export default class StylePreviewScene extends Phaser.Scene {
  constructor() { super({ key: 'StylePreviewScene' }); }

  create(): void {
    const W = this.scale.width;
    const H = this.scale.height;

    const bg = this.add.graphics();
    bg.fillStyle(0x1a1a2e);
    bg.fillRect(0, 0, W, H);

    this.add.text(W / 2, 22, '캐릭터 스타일 선택', {
      fontFamily: FONT, fontSize: '28px', color: '#FFD700',
      stroke: '#000', strokeThickness: 4,
    }).setOrigin(0.5);

    const styles = [
      { x: W * 0.18, label: 'A', name: '치비 (Chibi)', desc: '큰 머리 · 동그란 눈\n포켓몬 트레이너 느낌', color: 0xff80ab },
      { x: W * 0.5,  label: 'B', name: '미니멀 플랫', desc: '깔끔한 도형 · 선명한 색\n모던 아이콘 스타일', color: 0x40c4ff },
      { x: W * 0.82, label: 'C', name: '레트로 픽셀', desc: '각진 도트 · 8비트 감성\n스타듀밸리 느낌', color: 0x69f0ae },
    ];

    styles.forEach(({ x, label, name, desc, color }) => {
      // Panel
      const panel = this.add.graphics();
      panel.lineStyle(3, color, 0.8);
      panel.strokeRoundedRect(x - 115, 48, 230, H - 80, 14);
      panel.fillStyle(color, 0.06);
      panel.fillRoundedRect(x - 115, 48, 230, H - 80, 14);

      // Option label
      this.add.text(x, 68, label, {
        fontFamily: FONT, fontSize: '38px', color: `#${color.toString(16).padStart(6,'0')}`,
        stroke: '#000', strokeThickness: 5,
      }).setOrigin(0.5);

      this.add.text(x, 100, name, {
        fontFamily: FONT, fontSize: '18px', color: '#ffffff',
      }).setOrigin(0.5);

      this.add.text(x, 128, desc, {
        fontFamily: FONT, fontSize: '13px', color: '#aaaacc',
        align: 'center',
      }).setOrigin(0.5);
    });

    // ── Style A: Chibi ─────────────────────────────────────────────────
    const cxA = Math.round(W * 0.18);
    this.drawChibiCouple(cxA, 290);

    // ── Style B: Minimal Flat ──────────────────────────────────────────
    const cxB = Math.round(W * 0.5);
    this.drawMinimalCouple(cxB, 290);

    // ── Style C: Retro Pixel ───────────────────────────────────────────
    const cxC = Math.round(W * 0.82);
    this.drawRetroCouple(cxC, 290);

    // Instructions
    this.add.text(W / 2, H - 26, '원하는 스타일을 말해주세요! (A / B / C)', {
      fontFamily: FONT, fontSize: '18px', color: '#ffe082',
      stroke: '#000', strokeThickness: 3,
    }).setOrigin(0.5);
  }

  // ── A: Chibi — huge head, tiny body, big sparkly eyes ─────────────────
  private drawChibiCouple(cx: number, y: number): void {
    const g = this.add.graphics();

    // --- GF ---
    const gx = cx - 45;

    // Body (tiny)
    g.fillStyle(0xd4c0a8); // beige top
    g.fillRoundedRect(gx - 14, y + 52, 28, 28, 4);
    g.fillStyle(0x222233); // dark pants
    g.fillRect(gx - 12, y + 76, 24, 22);
    // legs
    g.fillStyle(0xfff0e0);
    g.fillRect(gx - 10, y + 96, 8, 16);
    g.fillRect(gx + 2,  y + 96, 8, 16);
    // shoes
    g.fillStyle(0x333333);
    g.fillRoundedRect(gx - 12, y + 110, 11, 6, 2);
    g.fillRoundedRect(gx + 1,  y + 110, 11, 6, 2);

    // Big head (55% of total height)
    g.fillStyle(0xfff0e0);
    g.fillCircle(gx, y + 26, 30);

    // Hair — dark loose ponytail
    g.fillStyle(0x111111);
    g.fillEllipse(gx + 1, y + 4, 56, 24);
    g.fillRect(gx - 28, y + 6, 12, 24);
    g.fillRect(gx + 16, y + 6, 12, 18);
    g.fillEllipse(gx + 25, y + 20, 13, 20); // ponytail
    g.fillStyle(0x444);
    g.fillRect(gx + 20, y + 14, 7, 5); // hair tie

    // Big sparkly eyes (chibi style)
    g.fillStyle(0xffffff);
    g.fillCircle(gx - 11, y + 28, 10);
    g.fillCircle(gx + 11, y + 28, 10);
    g.fillStyle(0x111100);
    g.fillCircle(gx - 11, y + 29, 7);
    g.fillCircle(gx + 11, y + 29, 7);
    // Big star highlight
    g.fillStyle(0xffffff);
    g.fillCircle(gx - 8,  y + 25, 4);
    g.fillCircle(gx + 14, y + 25, 4);
    g.fillCircle(gx - 6,  y + 31, 2);
    g.fillCircle(gx + 16, y + 31, 2);
    // Upper lashes
    g.fillStyle(0x111);
    g.fillRect(gx - 21, y + 19, 4, 4);
    g.fillRect(gx + 17, y + 19, 4, 4);

    // Blush (big round circles — chibi style)
    g.fillStyle(0xffaaaa, 0.7);
    g.fillCircle(gx - 20, y + 34, 8);
    g.fillCircle(gx + 20, y + 34, 8);

    // Tiny nose + small smile
    g.fillStyle(0xdd9988);
    g.fillCircle(gx, y + 36, 2);
    g.fillStyle(0xcc7766);
    g.fillRect(gx - 6, y + 41, 12, 2);
    g.fillRect(gx - 8, y + 39, 3, 3);
    g.fillRect(gx + 5, y + 39, 3, 3);

    // Arms
    g.fillStyle(0xfff0e0);
    g.fillRect(gx - 22, y + 54, 9, 18);
    g.fillRect(gx + 13, y + 54, 9, 18);

    // --- BF ---
    const bx = cx + 45;

    // Body
    g.fillStyle(0x4a90d9); // blue shirt
    g.fillRoundedRect(bx - 16, y + 52, 32, 30, 4);
    g.fillStyle(0x1a1a2e);
    g.fillRect(bx - 14, y + 78, 28, 22);
    g.fillStyle(0xfff0e0);
    g.fillRect(bx - 12, y + 98, 10, 14);
    g.fillRect(bx + 2,  y + 98, 10, 14);
    g.fillStyle(0x333333);
    g.fillRoundedRect(bx - 13, y + 110, 12, 6, 2);
    g.fillRoundedRect(bx + 1,  y + 110, 12, 6, 2);

    // Big head
    g.fillStyle(0xffe8d6);
    g.fillCircle(bx, y + 26, 32);

    // Curly hair — dense black curls (chibi scale)
    g.fillStyle(0x111111);
    // Top cloud of curls
    g.fillCircle(bx,     y + 2,  16);
    g.fillCircle(bx - 14, y + 6, 14);
    g.fillCircle(bx + 14, y + 6, 14);
    g.fillCircle(bx - 22, y + 14, 12);
    g.fillCircle(bx + 22, y + 14, 12);
    g.fillCircle(bx - 10, y + 10, 13);
    g.fillCircle(bx + 10, y + 10, 13);
    g.fillRect(bx - 20, y + 2, 40, 10);
    // Re-draw face
    g.fillStyle(0xffe8d6);
    g.fillCircle(bx, y + 26, 30);

    // Big eyes (chibi)
    g.fillStyle(0xffffff);
    g.fillCircle(bx - 11, y + 27, 10);
    g.fillCircle(bx + 11, y + 27, 10);
    g.fillStyle(0x111100);
    g.fillCircle(bx - 11, y + 28, 7);
    g.fillCircle(bx + 11, y + 28, 7);
    g.fillStyle(0xffffff);
    g.fillCircle(bx - 8,  y + 24, 4);
    g.fillCircle(bx + 14, y + 24, 4);
    g.fillStyle(0x111);
    g.fillRect(bx - 21, y + 18, 14, 2);
    g.fillRect(bx + 7,  y + 18, 14, 2);

    g.fillStyle(0xffaaaa, 0.65);
    g.fillCircle(bx - 21, y + 35, 8);
    g.fillCircle(bx + 21, y + 35, 8);

    g.fillStyle(0xdd9988);
    g.fillCircle(bx, y + 36, 2);
    g.fillStyle(0xcc7766);
    g.fillRect(bx - 7, y + 41, 14, 3);
    g.fillRect(bx - 9, y + 39, 4, 4);
    g.fillRect(bx + 5, y + 39, 4, 4);
    g.fillStyle(0xffffff);
    g.fillRect(bx - 5, y + 41, 10, 2);

    g.fillStyle(0xfff0e0);
    g.fillRect(bx - 24, y + 55, 10, 20);
    g.fillRect(bx + 14, y + 55, 10, 20);
  }

  // ── B: Minimal Flat — geometric shapes, bold colors ───────────────────
  private drawMinimalCouple(cx: number, y: number): void {
    const g = this.add.graphics();

    // --- GF ---
    const gx = cx - 46;

    // Body: clean shapes
    g.fillStyle(0xe8dfd0); // beige top (flat)
    g.fillRect(gx - 14, y + 44, 28, 36);
    g.fillStyle(0x2c2c3e); // dark pants
    g.fillRect(gx - 12, y + 76, 24, 30);
    g.fillStyle(0x444455);
    g.fillRoundedRect(gx - 13, y + 104, 12, 8, 2);
    g.fillRoundedRect(gx + 1,  y + 104, 12, 8, 2);

    // Arms
    g.fillStyle(0xfff4ec);
    g.fillRect(gx - 24, y + 44, 11, 26);
    g.fillRect(gx + 13, y + 44, 11, 26);

    // Head: clean oval
    g.fillStyle(0xfff4ec);
    g.fillEllipse(gx, y + 20, 42, 46);

    // Hair: solid black shape (very clean)
    g.fillStyle(0x0f0f0f);
    // Clean hair shape - side part style
    g.fillEllipse(gx + 2, y + 2, 44, 18);
    g.fillRect(gx - 22, y + 2, 44, 16);
    g.fillRect(gx - 22, y + 4, 9, 20); // left side
    g.fillRect(gx + 13, y + 4, 9, 14); // right side (shorter)
    // Ponytail: simple pill shape
    g.fillRoundedRect(gx + 18, y + 10, 10, 22, 5);
    g.fillStyle(0x666666);
    g.fillRect(gx + 18, y + 16, 10, 4);

    // Eyes: flat geometric, no outline — just two flat shapes
    g.fillStyle(0x0f0f0f);
    g.fillEllipse(gx - 10, y + 22, 14, 7);
    g.fillEllipse(gx + 10, y + 22, 14, 7);
    // Cat-eye mark
    g.fillRect(gx - 18, y + 18, 5, 4);
    g.fillRect(gx + 13, y + 18, 5, 4);
    // Single white shine dot
    g.fillStyle(0xffffff);
    g.fillCircle(gx - 7, y + 20, 2.5);
    g.fillCircle(gx + 13, y + 20, 2.5);

    // Eyebrow: simple thick line
    g.fillStyle(0x0f0f0f);
    g.fillRect(gx - 15, y + 14, 11, 2);
    g.fillRect(gx + 4,  y + 14, 11, 2);

    // Minimal blush: small soft circle
    g.fillStyle(0xff9baa, 0.45);
    g.fillCircle(gx - 17, y + 28, 6);
    g.fillCircle(gx + 17, y + 28, 6);

    // Nose: just a tiny dot
    g.fillStyle(0xddaa99);
    g.fillRect(gx - 1, y + 31, 2, 2);

    // Mouth: simple line
    g.fillStyle(0xcc8877);
    g.fillRect(gx - 5, y + 36, 10, 2);

    // Neck
    g.fillStyle(0xfff4ec);
    g.fillRect(gx - 6, y + 38, 12, 10);

    // --- BF ---
    const bx = cx + 46;

    g.fillStyle(0x5ba0d8); // blue shirt flat
    g.fillRect(bx - 16, y + 44, 32, 36);
    g.fillStyle(0x1e2a40);
    g.fillRect(bx - 14, y + 76, 28, 30);
    g.fillStyle(0x2a2a3e);
    g.fillRoundedRect(bx - 14, y + 104, 13, 8, 2);
    g.fillRoundedRect(bx + 1,  y + 104, 13, 8, 2);

    g.fillStyle(0x5ba0d8);
    g.fillRect(bx - 26, y + 44, 11, 28);
    g.fillRect(bx + 15, y + 44, 11, 28);
    g.fillStyle(0xfff0e0);
    g.fillRect(bx - 27, y + 66, 11, 10);
    g.fillRect(bx + 16, y + 66, 11, 10);

    g.fillStyle(0xffe8d6);
    g.fillCircle(bx, y + 22, 28);
    g.fillRect(bx - 7, y + 40, 14, 10); // neck

    // Curly hair: flat black cloud shape (minimal)
    g.fillStyle(0x0f0f0f);
    // Clean silhouette of curly hair
    g.fillCircle(bx,      y + 3,  16);
    g.fillCircle(bx - 12, y + 7,  14);
    g.fillCircle(bx + 12, y + 7,  14);
    g.fillCircle(bx - 20, y + 14, 12);
    g.fillCircle(bx + 20, y + 14, 12);
    g.fillRect(bx - 18, y + 3, 36, 10);
    g.fillStyle(0xffe8d6);
    g.fillCircle(bx, y + 22, 26);

    g.fillStyle(0x0f0f0f);
    g.fillEllipse(bx - 9, y + 22, 14, 7);
    g.fillEllipse(bx + 9, y + 22, 14, 7);
    g.fillRect(bx - 15, y + 13, 12, 2);
    g.fillRect(bx + 3,  y + 13, 12, 2);
    g.fillStyle(0xffffff);
    g.fillCircle(bx - 6, y + 20, 2.5);
    g.fillCircle(bx + 12, y + 20, 2.5);

    g.fillStyle(0xff9baa, 0.4);
    g.fillCircle(bx - 18, y + 28, 5);
    g.fillCircle(bx + 18, y + 28, 5);

    g.fillStyle(0xddaa99);
    g.fillRect(bx - 1, y + 30, 2, 2);
    g.fillStyle(0xcc8877);
    g.fillRect(bx - 5, y + 35, 10, 2);
    g.fillRect(bx - 7, y + 33, 3, 3);
    g.fillRect(bx + 4, y + 33, 3, 3);
  }

  // ── C: Retro Pixel — hard-edged, blocky, 8-bit ────────────────────────
  private drawRetroCouple(cx: number, y: number): void {
    const g = this.add.graphics();
    const S = 5; // pixel size (each "pixel" is S×S)

    const px = (gfx: Phaser.GameObjects.Graphics, col: number, row: number,
                w = 1, h = 1, color = 0) => {
      gfx.fillStyle(color);
      gfx.fillRect(col * S, row * S, w * S, h * S);
    };

    // Helper: draw pixel-art character at offset
    const drawPixelGF = (ox: number, oy: number) => {
      g.fillStyle(0x111111); // hair
      // Hair row (top)
      [[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[2,1],[3,1],[7,1],[8,1],[9,1],[9,2],[9,3]].forEach(([c,r]) => {
        g.fillRect(ox + c*S, oy + r*S, S, S);
      });
      g.fillStyle(0xfff2e8); // skin
      [[4,1],[5,1],[6,1],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[3,3],[4,3],[5,3],[6,3],[7,3],[8,3],
       [3,4],[4,4],[5,4],[6,4],[7,4],[8,4],[4,5],[5,5],[6,5],[7,5]].forEach(([c,r]) => {
        g.fillRect(ox + c*S, oy + r*S, S, S);
      });
      // Pixel eyes (cat-like)
      g.fillStyle(0x111111);
      [[3,2],[4,2],[7,2],[8,2]].forEach(([c,r]) => g.fillRect(ox+c*S, oy+r*S, S, S)); // brows
      g.fillStyle(0x221100);
      [[3,3],[4,3],[5,3]].forEach(([c,r]) => g.fillRect(ox+c*S, oy+r*S, S, S)); // left eye
      [[6,3],[7,3],[8,3]].forEach(([c,r]) => g.fillRect(ox+c*S, oy+r*S, S, S)); // right eye
      g.fillStyle(0x111111);
      g.fillRect(ox+2*S, oy+3*S, S, S); // cat flick L
      g.fillRect(ox+9*S, oy+3*S, S, S); // cat flick R
      g.fillStyle(0xffffff);
      g.fillRect(ox+4*S, oy+3*S, S, S); // shine L
      g.fillRect(ox+7*S, oy+3*S, S, S); // shine R
      g.fillStyle(0xffaaaa); // blush
      g.fillRect(ox+2*S, oy+4*S, S, S);
      g.fillRect(ox+9*S, oy+4*S, S, S);
      g.fillStyle(0xdd9988); // nose
      g.fillRect(ox+5*S, oy+5*S, 2*S, S);
      g.fillStyle(0xcc7766); // mouth
      g.fillRect(ox+4*S, oy+6*S, 4*S, S);

      g.fillStyle(0xfff2e8); // neck
      g.fillRect(ox+5*S, oy+7*S, 2*S, S);
      g.fillStyle(0xd4c0a0); // top
      [[3,8],[4,8],[5,8],[6,8],[7,8],[8,8],
       [3,9],[4,9],[5,9],[6,9],[7,9],[8,9],
       [3,10],[4,10],[5,10],[6,10],[7,10],[8,10]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
      // arms
      g.fillStyle(0xfff2e8);
      [[2,8],[2,9],[2,10],[9,8],[9,9],[9,10]].forEach(([c,r]) => g.fillRect(ox+c*S, oy+r*S, S, S));
      // pants
      g.fillStyle(0x222233);
      [[3,11],[4,11],[5,11],[6,11],[7,11],[8,11],
       [3,12],[4,12],[5,12],[6,12],[7,12],[8,12],
       [3,13],[4,13],[6,13],[7,13],[8,13]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
      // legs
      g.fillStyle(0xfff2e8);
      [[3,14],[4,14],[6,14],[7,14],[3,15],[4,15],[6,15],[7,15]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
      // shoes
      g.fillStyle(0x333333);
      [[3,16],[4,16],[5,16],[6,16],[7,16],[8,16]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
    };

    const drawPixelBF = (ox: number, oy: number) => {
      // Curly hair (dense black)
      g.fillStyle(0x111111);
      [[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],
       [2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1],
       [2,2],[10,2],[1,2],[11,2],[2,3],[10,3]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
      // Face
      g.fillStyle(0xffe8d6);
      [[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2],
       [3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[9,3],
       [3,4],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],
       [3,5],[4,5],[5,5],[6,5],[7,5],[8,5],[9,5],
       [4,6],[5,6],[6,6],[7,6],[8,6]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
      // Eyebrows
      g.fillStyle(0x111111);
      [[3,2],[4,2],[8,2],[9,2]].forEach(([c,r]) => g.fillRect(ox+c*S, oy+r*S, S, S));
      // Eyes
      g.fillStyle(0x221100);
      [[3,3],[4,3],[5,3],[7,3],[8,3],[9,3]].forEach(([c,r]) => g.fillRect(ox+c*S, oy+r*S, S, S));
      g.fillStyle(0xffffff);
      g.fillRect(ox+4*S, oy+3*S, S, S);
      g.fillRect(ox+8*S, oy+3*S, S, S);
      // Blush
      g.fillStyle(0xffaaaa);
      g.fillRect(ox+2*S, oy+4*S, S, S);
      g.fillRect(ox+10*S, oy+4*S, S, S);
      // Nose
      g.fillStyle(0xdd9988);
      g.fillRect(ox+5*S, oy+5*S, 2*S, S);
      // Mouth
      g.fillStyle(0xcc7766);
      g.fillRect(ox+4*S, oy+6*S, 5*S, S);
      g.fillStyle(0xffffff);
      g.fillRect(ox+5*S, oy+6*S, 3*S, S);
      // Neck
      g.fillStyle(0xffe8d6);
      g.fillRect(ox+5*S, oy+7*S, 2*S, S);
      // Shirt
      g.fillStyle(0x4a90d9);
      [[3,8],[4,8],[5,8],[6,8],[7,8],[8,8],[9,8],[10,8],
       [2,9],[3,9],[4,9],[5,9],[6,9],[7,9],[8,9],[9,9],[10,9],[11,9],
       [2,10],[3,10],[4,10],[5,10],[6,10],[7,10],[8,10],[9,10],[10,10],[11,10]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
      // Hands
      g.fillStyle(0xffe8d6);
      [[1,9],[1,10],[12,9],[12,10]].forEach(([c,r]) => g.fillRect(ox+c*S, oy+r*S, S, S));
      // Pants
      g.fillStyle(0x1a2035);
      [[3,11],[4,11],[5,11],[6,11],[7,11],[8,11],[9,11],[10,11],
       [3,12],[4,12],[5,12],[6,12],[7,12],[8,12],[9,12],[10,12],
       [3,13],[4,13],[5,13],[7,13],[8,13],[9,13],[10,13]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
      // Legs
      g.fillStyle(0xffe8d6);
      [[3,14],[4,14],[5,14],[7,14],[8,14],[9,14],
       [3,15],[4,15],[5,15],[7,15],[8,15],[9,15]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
      // Shoes
      g.fillStyle(0x333333);
      [[3,16],[4,16],[5,16],[6,16],[7,16],[8,16],[9,16],[10,16]].forEach(([c,r]) => {
        g.fillRect(ox+c*S, oy+r*S, S, S);
      });
    };

    // Draw GF and BF for retro style
    const gfOx = cx - 120, bfOx = cx + 5;
    drawPixelGF(gfOx, y - 20);
    drawPixelBF(bfOx, y - 20);

    // couple label
    this.add.text(cx, y + 130, '내냠 & 남친', {
      fontFamily: FONT, fontSize: '14px', color: '#ccccee',
    }).setOrigin(0.5);
  }
}
