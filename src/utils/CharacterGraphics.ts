import Phaser from 'phaser';

export function createAllTextures(scene: Phaser.Scene): void {
  createGirlfriendTextures(scene);
  createBoyfriendTextures(scene);
  createItemTextures(scene);
  createMonkeyTexture(scene);
  createSnowballTexture(scene);
  createHeartTexture(scene);
}

// ── Girlfriend (내냠) ──────────────────────────────────────────────────
function createGirlfriendTextures(scene: Phaser.Scene): void {
  (['normal', 'sick', 'happy', 'scared'] as const).forEach((state) => {
    const key = `gf-${state}`;
    if (scene.textures.exists(key)) return;
    const g = scene.make.graphics({}, false);
    drawGirlfriend(g, state);
    g.generateTexture(key, 80, 120);
    g.destroy();
  });
}

function drawGirlfriend(g: Phaser.GameObjects.Graphics, state: string): void {
  const cx = 40;

  // Shoes
  g.fillStyle(0xff9baa);
  g.fillRoundedRect(cx - 20, 108, 17, 10, 4);
  g.fillRoundedRect(cx + 3, 108, 17, 10, 4);

  // Legs
  g.fillStyle(0xffe0c8);
  g.fillRect(cx - 18, 88, 13, 22);
  g.fillRect(cx + 5, 88, 13, 22);

  // Dress (flares out)
  g.fillStyle(0xffb6c1);
  g.fillTriangle(cx - 22, 94, cx + 22, 94, cx - 32, 56);
  g.fillTriangle(cx - 22, 94, cx + 22, 94, cx + 32, 56);
  g.fillRect(cx - 20, 52, 40, 44);

  // Arms
  g.fillStyle(0xffe0c8);
  if (state === 'happy') {
    g.fillRect(cx - 33, 36, 13, 22); // raised
    g.fillRect(cx + 20, 36, 13, 22);
  } else if (state === 'sick') {
    g.fillRect(cx - 33, 58, 13, 32); // drooping
    g.fillRect(cx + 20, 58, 13, 32);
  } else {
    g.fillRect(cx - 33, 52, 13, 30);
    g.fillRect(cx + 20, 52, 13, 30);
  }

  // Neck
  g.fillStyle(0xffe0c8);
  g.fillRect(cx - 8, 42, 16, 14);

  // Head (pale skin)
  g.fillStyle(0xffe8d6);
  g.fillCircle(cx, 26, 26);

  // Hair — 올백 (all back): forehead clear, hair swept back/up
  g.fillStyle(0x1a1a1a);
  g.fillEllipse(cx, 7, 52, 22);       // crown
  g.fillRect(cx - 27, 8, 11, 20);     // left side
  g.fillRect(cx + 16, 8, 11, 20);     // right side
  g.fillCircle(cx, 4, 10);            // bun/top

  // Eyes — 고양이상 (cat-like, almond-shaped)
  if (state === 'sick') {
    g.fillStyle(0x666666);
    g.fillRect(cx - 16, 23, 11, 4);   // half-closed left
    g.fillRect(cx + 5, 23, 11, 4);
    // tear
    g.fillStyle(0x99ccff);
    g.fillCircle(cx + 18, 31, 3);
  } else {
    g.fillStyle(0x1a1200);
    g.fillEllipse(cx - 11, 26, 16, 9);   // left eye
    g.fillEllipse(cx + 11, 26, 16, 9);   // right eye
    // shine
    g.fillStyle(0xffffff);
    g.fillCircle(cx - 8, 23, 3);
    g.fillCircle(cx + 14, 23, 3);
    g.fillCircle(cx - 6, 28, 1.5);
    g.fillCircle(cx + 16, 28, 1.5);
  }

  // Blush
  g.fillStyle(0xff9ba4, 0.65);
  g.fillCircle(cx - 19, 33, 7);
  g.fillCircle(cx + 19, 33, 7);

  // Nose
  g.fillStyle(0xe8a090);
  g.fillCircle(cx, 35, 2.5);

  // Mouth
  g.fillStyle(0xcc7766);
  if (state === 'happy') {
    g.fillRect(cx - 7, 40, 14, 3);
    g.fillRect(cx - 10, 38, 4, 4);
    g.fillRect(cx + 6, 38, 4, 4);
  } else if (state === 'sick') {
    g.fillRect(cx - 5, 41, 10, 2);
  } else {
    g.fillRect(cx - 5, 39, 10, 2);
    g.fillRect(cx - 7, 37, 3, 3);
    g.fillRect(cx + 4, 37, 3, 3);
  }

  // Sick extras: red nose + dizziness dots
  if (state === 'sick') {
    g.fillStyle(0xff4444);
    g.fillCircle(cx, 35, 5);
    g.fillStyle(0xaaaaff);
    g.fillCircle(cx + 28, 14, 4);
    g.fillCircle(cx + 33, 6, 3);
  }

  // Happy extras: hearts
  if (state === 'happy') {
    g.fillStyle(0xff6b9d);
    // left heart
    g.fillCircle(cx - 33, 22, 6);
    g.fillCircle(cx - 24, 22, 6);
    g.fillTriangle(cx - 38, 25, cx - 19, 25, cx - 28, 36);
    // right heart
    g.fillCircle(cx + 24, 22, 6);
    g.fillCircle(cx + 33, 22, 6);
    g.fillTriangle(cx + 19, 25, cx + 38, 25, cx + 28, 36);
  }

  // Scared: sweat drop
  if (state === 'scared') {
    g.fillStyle(0x88ccff);
    g.fillCircle(cx + 30, 18, 4);
    g.fillTriangle(cx + 28, 20, cx + 32, 20, cx + 30, 30);
  }
}

// ── Boyfriend ─────────────────────────────────────────────────────────
function createBoyfriendTextures(scene: Phaser.Scene): void {
  (['normal', 'swim', 'carry', 'happy', 'run'] as const).forEach((state) => {
    const key = `bf-${state}`;
    if (scene.textures.exists(key)) return;
    const g = scene.make.graphics({}, false);
    drawBoyfriend(g, state);
    g.generateTexture(key, 80, 120);
    g.destroy();
  });
}

function drawBoyfriend(g: Phaser.GameObjects.Graphics, state: string): void {
  const cx = 40;

  // Shoes
  g.fillStyle(0x333333);
  g.fillRoundedRect(cx - 20, 110, 17, 8, 3);
  g.fillRoundedRect(cx + 3, 110, 17, 8, 3);

  // Legs (jeans)
  g.fillStyle(0x3a5a8a);
  g.fillRect(cx - 18, 86, 13, 26);
  g.fillRect(cx + 5, 86, 13, 26);

  // Body (blue shirt)
  g.fillStyle(0x4a90d9);
  g.fillRect(cx - 20, 50, 40, 38);

  // Shirt collar
  g.fillStyle(0xffffff);
  g.fillTriangle(cx - 7, 50, cx + 7, 50, cx, 62);

  // Arms
  g.fillStyle(0x4a90d9);
  if (state === 'swim') {
    // Outstretched for swimming
    g.fillRect(cx - 38, 46, 18, 10);
    g.fillRect(cx + 20, 46, 18, 10);
    g.fillStyle(0xffe0c8);
    g.fillRect(cx - 42, 44, 12, 14);
    g.fillRect(cx + 30, 44, 12, 14);
  } else if (state === 'carry') {
    g.fillRect(cx - 38, 52, 18, 10);
    g.fillRect(cx + 20, 52, 18, 10);
    g.fillStyle(0xffe0c8);
    g.fillRect(cx - 42, 50, 12, 14);
    g.fillRect(cx + 30, 50, 12, 14);
  } else if (state === 'happy') {
    g.fillRect(cx - 36, 32, 16, 22);
    g.fillRect(cx + 20, 32, 16, 22);
    g.fillStyle(0xffe0c8);
    g.fillRect(cx - 38, 22, 12, 14);
    g.fillRect(cx + 26, 22, 12, 14);
  } else {
    g.fillRect(cx - 36, 50, 16, 30);
    g.fillRect(cx + 20, 50, 16, 30);
    g.fillStyle(0xffe0c8);
    g.fillRect(cx - 38, 72, 12, 14);
    g.fillRect(cx + 26, 72, 12, 14);
  }

  // Neck
  g.fillStyle(0xffe0c8);
  g.fillRect(cx - 8, 40, 16, 14);

  // Head (pale skin)
  g.fillStyle(0xffe8d6);
  g.fillCircle(cx, 25, 25);

  // Curly hair — 뽀글머리
  g.fillStyle(0x6b3f2a);
  const curls = [
    [cx - 18, 14, 10], [cx - 9, 7, 10], [cx, 5, 10],
    [cx + 9, 7, 10],   [cx + 18, 14, 10],
    [cx - 22, 20, 9],  [cx - 11, 17, 9], [cx, 16, 8],
    [cx + 11, 17, 9],  [cx + 22, 20, 9],
  ];
  curls.forEach(([x, y, r]) => g.fillCircle(x, y, r));
  // Re-draw face over overlapping hair
  g.fillStyle(0xffe8d6);
  g.fillCircle(cx, 25, 24);

  // Eyes
  g.fillStyle(0x1a1200);
  g.fillEllipse(cx - 10, 24, 13, 8);
  g.fillEllipse(cx + 10, 24, 13, 8);
  g.fillStyle(0xffffff);
  g.fillCircle(cx - 7, 22, 2.5);
  g.fillCircle(cx + 13, 22, 2.5);

  // Blush
  g.fillStyle(0xff9ba4, 0.6);
  g.fillCircle(cx - 18, 30, 6);
  g.fillCircle(cx + 18, 30, 6);

  // Nose
  g.fillStyle(0xe8a090);
  g.fillCircle(cx, 32, 2);

  // Mouth
  g.fillStyle(0xcc7766);
  if (state === 'happy') {
    g.fillRect(cx - 7, 37, 14, 3);
    g.fillRect(cx - 9, 35, 4, 4);
    g.fillRect(cx + 5, 35, 4, 4);
  } else {
    g.fillRect(cx - 5, 36, 10, 2);
    g.fillRect(cx - 7, 34, 3, 3);
    g.fillRect(cx + 4, 34, 3, 3);
  }
}

// ── Stage-1 Items ──────────────────────────────────────────────────────
function createItemTextures(scene: Phaser.Scene): void {
  // Chocolate — wrong answer
  if (!scene.textures.exists('item-chocolate')) {
    const g = scene.make.graphics({}, false);
    g.fillStyle(0x5c3317);
    g.fillRoundedRect(2, 8, 66, 44, 6);
    g.fillStyle(0x7a4a28);
    for (let col = 0; col < 3; col++) {
      for (let row = 0; row < 2; row++) {
        g.fillRoundedRect(6 + col * 22, 12 + row * 18, 18, 14, 3);
      }
    }
    // Silver wrapper strip
    g.fillStyle(0xcccccc);
    g.fillRect(2, 24, 66, 4);
    // Label
    g.fillStyle(0xfff3d0);
    g.fillRoundedRect(16, 10, 38, 12, 3);
    g.generateTexture('item-chocolate', 70, 60);
    g.destroy();
  }

  // Flower bouquet — wrong answer
  if (!scene.textures.exists('item-flower')) {
    const g = scene.make.graphics({}, false);
    // Stems
    g.fillStyle(0x4caf50);
    g.fillRect(30, 50, 5, 40);
    g.fillRect(22, 55, 4, 30);
    g.fillRect(38, 55, 4, 30);
    // Leaves
    g.fillStyle(0x66bb6a);
    g.fillEllipse(20, 62, 16, 8);
    g.fillEllipse(50, 62, 16, 8);
    // Petals (pink)
    g.fillStyle(0xff80ab);
    const flowers = [[35, 22], [20, 30], [50, 30], [28, 40], [42, 40]];
    flowers.forEach(([x, y]) => {
      g.fillCircle(x - 6, y, 8);
      g.fillCircle(x + 6, y, 8);
      g.fillCircle(x, y - 6, 8);
      g.fillCircle(x, y + 6, 8);
      g.fillStyle(0xffeb3b);
      g.fillCircle(x, y, 7);
      g.fillStyle(0xff80ab);
    });
    // Ribbon
    g.fillStyle(0xff1493);
    g.fillRect(25, 52, 20, 5);
    g.generateTexture('item-flower', 70, 90);
    g.destroy();
  }

  // Medicine bottle — CORRECT answer
  if (!scene.textures.exists('item-medicine')) {
    const g = scene.make.graphics({}, false);
    // Cap
    g.fillStyle(0xff5252);
    g.fillRoundedRect(14, 2, 32, 16, 4);
    // Bottle body (white/light blue)
    g.fillStyle(0xe8f4f8);
    g.fillRoundedRect(8, 16, 44, 62, 8);
    // Label
    g.fillStyle(0xffffff);
    g.fillRoundedRect(12, 24, 36, 32, 4);
    // Red cross
    g.fillStyle(0xff1744);
    g.fillRect(27, 28, 6, 24); // vertical
    g.fillRect(19, 36, 22, 8);  // horizontal
    // Shine on bottle
    g.fillStyle(0xffffff, 0.5);
    g.fillRoundedRect(12, 18, 10, 30, 5);
    g.generateTexture('item-medicine', 60, 82);
    g.destroy();
  }
}

// ── Monkey ────────────────────────────────────────────────────────────
function createMonkeyTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('monkey')) return;
  const g = scene.make.graphics({}, false);
  const cx = 35;
  // Body
  g.fillStyle(0x8b5e3c);
  g.fillRoundedRect(cx - 18, 38, 36, 36, 6);
  // Legs
  g.fillStyle(0x7a5230);
  g.fillRect(cx - 16, 70, 12, 18);
  g.fillRect(cx + 4, 70, 12, 18);
  // Arms
  g.fillRect(cx - 28, 40, 12, 22);
  g.fillRect(cx + 16, 40, 12, 22);
  // Ears
  g.fillStyle(0x8b5e3c);
  g.fillCircle(cx - 20, 20, 10);
  g.fillCircle(cx + 20, 20, 10);
  g.fillStyle(0xffb3a7);
  g.fillCircle(cx - 20, 20, 6);
  g.fillCircle(cx + 20, 20, 6);
  // Head
  g.fillStyle(0x8b5e3c);
  g.fillCircle(cx, 22, 22);
  // Face
  g.fillStyle(0xffd5b5);
  g.fillEllipse(cx, 26, 28, 22);
  // Eyes
  g.fillStyle(0x1a1200);
  g.fillCircle(cx - 8, 19, 5);
  g.fillCircle(cx + 8, 19, 5);
  g.fillStyle(0xffffff);
  g.fillCircle(cx - 6, 17, 2);
  g.fillCircle(cx + 10, 17, 2);
  // Nostrils
  g.fillStyle(0x7a5230);
  g.fillCircle(cx - 3, 27, 2);
  g.fillCircle(cx + 3, 27, 2);
  // Grin
  g.fillStyle(0xff5722);
  g.fillRect(cx - 7, 30, 14, 4);
  // Teeth
  g.fillStyle(0xffffff);
  g.fillRect(cx - 6, 30, 5, 3);
  g.fillRect(cx + 1, 30, 5, 3);
  // Tail
  g.lineStyle(5, 0x7a5230);
  g.beginPath();
  g.arc(cx + 18, 55, 12, -0.4, Math.PI * 0.9, false);
  g.strokePath();
  g.generateTexture('monkey', 70, 90);
  g.destroy();
}

// ── Snowball ──────────────────────────────────────────────────────────
function createSnowballTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('snowball')) return;
  const g = scene.make.graphics({}, false);
  g.fillStyle(0xddeeff);
  g.fillCircle(18, 18, 17);
  g.fillStyle(0xffffff, 0.7);
  g.fillCircle(12, 12, 7);
  g.fillStyle(0xffffff, 0.4);
  g.fillCircle(22, 10, 4);
  g.generateTexture('snowball', 36, 36);
  g.destroy();
}

// ── Heart particle ────────────────────────────────────────────────────
function createHeartTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('heart')) return;
  const g = scene.make.graphics({}, false);
  g.fillStyle(0xff6b9d);
  g.fillCircle(9, 9, 9);
  g.fillCircle(21, 9, 9);
  g.fillTriangle(1, 13, 29, 13, 15, 28);
  g.generateTexture('heart', 30, 30);
  g.destroy();
}
