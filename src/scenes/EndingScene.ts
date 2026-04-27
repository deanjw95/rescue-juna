import Phaser from 'phaser';
import { createAllTextures } from '../utils/CharacterGraphics';

const FONT = '"Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

// ─────────────────────────────────────────────────────────────────────────────
// 사진 슬라이드 설정
// public/photos/ 폴더에 photo1.jpg ~ photo5.jpg 를 넣으면 자동으로 표시됩니다.
// 파일이 없으면 예쁜 플레이스홀더로 대체합니다.
// ─────────────────────────────────────────────────────────────────────────────
const PHOTO_KEYS = ['photo1', 'photo2', 'photo3', 'photo4', 'photo5'];
const PHOTO_PATHS = PHOTO_KEYS.map((k) => `photos/${k}.jpg`);

export default class EndingScene extends Phaser.Scene {
  private particles: FireworkParticle[] = [];
  private photoIndex = 0;
  private photoImages: Phaser.GameObjects.Image[] = [];
  private photoContainer!: Phaser.GameObjects.Container;
  private photoTimer?: Phaser.Time.TimerEvent;
  private fireworkTimer?: Phaser.Time.TimerEvent;
  private stars: { x: number; y: number; phase: number }[] = [];

  constructor() {
    super({ key: 'EndingScene' });
  }

  preload(): void {
    // Silently try to load user's photos — failures are ignored
    PHOTO_PATHS.forEach((path, i) => {
      this.load.image(PHOTO_KEYS[i], path);
    });
  }

  create(): void {
    createAllTextures(this);
    const W = this.scale.width;
    const H = this.scale.height;

    // ── Background: dark festive ─────────────────────────────────────
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0d0020, 0x0d0020, 0x1a0040, 0x1a0040, 1);
    bg.fillRect(0, 0, W, H);

    // ── Twinkling stars ───────────────────────────────────────────────
    for (let i = 0; i < 80; i++) {
      this.stars.push({
        x: Phaser.Math.Between(0, W),
        y: Phaser.Math.Between(0, H),
        phase: Math.random() * Math.PI * 2,
      });
    }
    // star layer drawn in update

    // ── GAME CLEAR! banner ────────────────────────────────────────────
    const clearBg = this.add.graphics().setDepth(5);
    clearBg.fillStyle(0xffd700, 0.15);
    clearBg.fillRoundedRect(W / 2 - 200, 18, 400, 70, 16);
    clearBg.lineStyle(3, 0xffd700, 0.8);
    clearBg.strokeRoundedRect(W / 2 - 200, 18, 400, 70, 16);

    const clearText = this.add.text(W / 2, 53, '🎉 GAME CLEAR! 🎉', {
      fontFamily: FONT,
      fontSize: '44px',
      color: '#FFD700',
      stroke: '#7b3f00',
      strokeThickness: 6,
      shadow: { offsetX: 2, offsetY: 2, color: '#000', blur: 8, fill: true },
    }).setOrigin(0.5).setDepth(6);

    this.tweens.add({
      targets: clearText,
      scaleX: 1.05, scaleY: 1.05,
      duration: 700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // ── Characters (happy reunion) ────────────────────────────────────
    const gf = this.add.image(W * 0.36, H * 0.52, 'gf-happy').setScale(2.2).setDepth(8);
    const bf = this.add.image(W * 0.64, H * 0.52, 'bf-happy').setScale(2.2).setDepth(8);
    const bigHeart = this.add.image(W * 0.5, H * 0.46, 'heart').setScale(2).setDepth(7);

    this.tweens.add({ targets: gf, y: H * 0.52 - 8, duration: 1100, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.tweens.add({ targets: bf, y: H * 0.52 + 8, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.tweens.add({ targets: bigHeart, scaleX: 2.4, scaleY: 2.4, duration: 800, yoyo: true, repeat: -1 });

    // ── Quote ─────────────────────────────────────────────────────────
    const quote = this.add.text(W / 2, H * 0.68, '드디어 찾았다, 너의 가장 소중한 날!', {
      fontFamily: FONT,
      fontSize: '24px',
      color: '#ffe0f0',
      stroke: '#4a1040',
      strokeThickness: 4,
    }).setOrigin(0.5).setDepth(8).setAlpha(0);

    this.tweens.add({ targets: quote, alpha: 1, duration: 1500, delay: 1000 });

    // ── Cake & HBD ────────────────────────────────────────────────────
    const cakeArea = this.add.graphics().setDepth(7);
    // Cake base
    cakeArea.fillStyle(0xff80ab);
    cakeArea.fillRoundedRect(W / 2 - 50, H * 0.74, 100, 50, 8);
    cakeArea.fillStyle(0xfff9c4);
    cakeArea.fillRoundedRect(W / 2 - 50, H * 0.72, 100, 16, 4);
    // Candles
    [[W / 2 - 20, H * 0.68], [W / 2, H * 0.66], [W / 2 + 20, H * 0.68]].forEach(([cx, cy]) => {
      cakeArea.fillStyle(0xfff176);
      cakeArea.fillRect(cx - 3, cy, 6, 14);
      cakeArea.fillStyle(0xff9800);
      cakeArea.fillCircle(cx, cy - 2, 5);
    });

    const hbd = this.add.text(W / 2, H * 0.87, '🎂 HAPPY BIRTHDAY 내냠! 🎂', {
      fontFamily: FONT,
      fontSize: '28px',
      color: '#FFD700',
      stroke: '#7b3f00',
      strokeThickness: 5,
    }).setOrigin(0.5).setDepth(8).setAlpha(0);

    this.tweens.add({ targets: hbd, alpha: 1, duration: 1500, delay: 1800 });

    // ── Photo slideshow area ──────────────────────────────────────────
    this.buildPhotoSlideshow(W, H);

    // ── Final reward text ─────────────────────────────────────────────
    this.time.delayedCall(3500, () => {
      const reward = this.add.text(W / 2, H * 0.94, '🎁 게임 클리어! 현실의 보상을 확인하세요! 🎁', {
        fontFamily: FONT,
        fontSize: '18px',
        color: '#ffffff',
        stroke: '#000',
        strokeThickness: 3,
      }).setOrigin(0.5).setDepth(10);

      this.tweens.add({ targets: reward, alpha: 0.3, duration: 600, yoyo: true, repeat: -1 });
    });

    // ── Fireworks ─────────────────────────────────────────────────────
    this.fireworkTimer = this.time.addEvent({
      delay: 900,
      callback: () => this.launchFirework(),
      repeat: -1,
    });
    // Immediate first
    this.time.delayedCall(300, () => this.launchFirework());
    this.time.delayedCall(600, () => this.launchFirework());
  }

  private buildPhotoSlideshow(W: number, H: number): void {
    // Panel (top-right corner)
    const panelX = W * 0.76;
    const panelY = H * 0.10;
    const panelW = 150;
    const panelH = 200;

    const panel = this.add.graphics().setDepth(7);
    panel.fillStyle(0x000000, 0.5);
    panel.fillRoundedRect(panelX - 4, panelY - 4, panelW + 8, panelH + 8, 8);
    panel.lineStyle(2, 0xffd700, 0.6);
    panel.strokeRoundedRect(panelX - 4, panelY - 4, panelW + 8, panelH + 8, 8);

    this.photoContainer = this.add.container(panelX, panelY).setDepth(8);

    // Create placeholder frames
    PHOTO_KEYS.forEach((key, i) => {
      let img: Phaser.GameObjects.Image;

      if (this.textures.exists(key)) {
        img = this.add.image(panelW / 2, panelH / 2, key)
          .setDisplaySize(panelW, panelH);
      } else {
        // Placeholder with gradient
        const colors = [0xff80ab, 0x80deea, 0xffe082, 0xb39ddb, 0xa5d6a7];
        const ph = this.add.graphics();
        ph.fillStyle(colors[i % colors.length], 0.8);
        ph.fillRoundedRect(0, 0, panelW, panelH, 6);
        // Heart center
        ph.fillStyle(0xff1493, 0.7);
        ph.fillCircle(panelW / 2 - 14, panelH / 2 - 5, 16);
        ph.fillCircle(panelW / 2 + 14, panelH / 2 - 5, 16);
        ph.fillTriangle(panelW / 2 - 28, panelH / 2 + 4, panelW / 2 + 28, panelH / 2 + 4, panelW / 2, panelH / 2 + 26);

        const label = this.add.text(panelW / 2, panelH - 16, `📸 사진 ${i + 1}`, {
          fontFamily: FONT, fontSize: '14px', color: '#ffffff',
          stroke: '#000', strokeThickness: 2,
        }).setOrigin(0.5);

        img = this.add.image(0, 0, '__DEFAULT').setVisible(false); // dummy
        this.photoContainer.add([ph, label]);
        (ph as unknown as { slideIndex: number }).slideIndex = i;
        (label as unknown as { slideIndex: number }).slideIndex = i;
        this.photoImages.push(img);
        return;
      }

      this.photoImages.push(img);
      img.setAlpha(0);
      this.photoContainer.add(img);
    });

    // Show first
    this.showPhoto(0);

    // Cycle every 3 seconds
    this.photoTimer = this.time.addEvent({
      delay: 3000,
      callback: () => {
        this.photoIndex = (this.photoIndex + 1) % PHOTO_KEYS.length;
        this.showPhoto(this.photoIndex);
      },
      repeat: -1,
    });

    // Label
    this.add.text(panelX + panelW / 2, panelY - 16, '🖼 우리의 추억', {
      fontFamily: FONT, fontSize: '15px', color: '#ffe082',
    }).setOrigin(0.5).setDepth(9);
  }

  private showPhoto(index: number): void {
    // Fade out all, fade in target
    this.photoContainer.each((child: Phaser.GameObjects.GameObject) => {
      const c = child as Phaser.GameObjects.Image;
      const si = (c as unknown as { slideIndex?: number }).slideIndex;
      const matches = si !== undefined ? si === index : false;
      this.tweens.add({
        targets: c,
        alpha: matches ? 1 : 0,
        duration: 600,
      });
    });

    if (this.photoImages[index]?.active) {
      this.tweens.add({ targets: this.photoImages[index], alpha: 1, duration: 600 });
    }
  }

  private launchFirework(): void {
    const W = this.scale.width;
    const H = this.scale.height;

    const x = Phaser.Math.Between(W * 0.1, W * 0.9);
    const y = Phaser.Math.Between(H * 0.08, H * 0.5);
    const color = Phaser.Math.RND.pick([
      0xff1744, 0xff6d00, 0xffd600, 0x00e676, 0x40c4ff, 0xd500f9, 0xff4081,
    ]);
    const particleCount = Phaser.Math.Between(12, 22);

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const speed = Phaser.Math.Between(60, 160);
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        alpha: 1,
        size: Phaser.Math.Between(3, 7),
        life: 1.0,
        decay: Math.random() * 0.5 + 0.7,
      });
    }

    // Flash ring
    const ring = this.add.graphics().setDepth(15);
    ring.lineStyle(3, color, 0.8);
    ring.strokeCircle(x, y, 5);
    this.tweens.add({
      targets: ring,
      scaleX: 5, scaleY: 5, alpha: 0,
      duration: 400,
      onComplete: () => ring.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    // Draw particles
    let canvas = this.children.getByName('fw-gfx') as Phaser.GameObjects.Graphics | null;
    if (!canvas) {
      canvas = this.add.graphics().setName('fw-gfx').setDepth(14);
    }

    canvas.clear();
    const dt = delta / 1000;

    this.particles = this.particles.filter((p) => p.life > 0);
    this.particles.forEach((p) => {
      p.x  += p.vx * dt;
      p.y  += p.vy * dt;
      p.vy += 120 * dt; // gravity
      p.life -= p.decay * dt;
      p.alpha = Math.max(0, p.life);

      canvas.fillStyle(p.color, p.alpha);
      canvas.fillCircle(p.x, p.y, p.size * p.life);
    });

    // Twinkle stars
    if (this.stars.length > 0) {
      // reuse canvas for performance — draw stars on a separate layer if needed
    }
  }
}

interface FireworkParticle {
  x: number; y: number;
  vx: number; vy: number;
  color: number;
  alpha: number;
  size: number;
  life: number;
  decay: number;
}
