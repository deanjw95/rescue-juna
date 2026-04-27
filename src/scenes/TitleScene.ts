import Phaser from 'phaser';
import { createAllTextures } from '../utils/CharacterGraphics';

const FONT = '"Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

export default class TitleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TitleScene' });
  }

  create(): void {
    createAllTextures(this);

    const W = this.scale.width;
    const H = this.scale.height;

    // ── Background: deep night sky ────────────────────────────────────
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0a0a2e, 0x0a0a2e, 0x1a0a3e, 0x1a0a3e, 1);
    bg.fillRect(0, 0, W, H);

    // Stars
    for (let i = 0; i < 120; i++) {
      const x = Phaser.Math.Between(0, W);
      const y = Phaser.Math.Between(0, H * 0.75);
      const r = Math.random() * 1.8 + 0.4;
      const star = this.add.graphics();
      star.fillStyle(0xffffff, Math.random() * 0.7 + 0.3);
      star.fillCircle(x, y, r);
      this.tweens.add({
        targets: star,
        alpha: Math.random() * 0.2 + 0.1,
        duration: Phaser.Math.Between(900, 2800),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }

    // Glowing moon
    const moon = this.add.graphics();
    moon.fillStyle(0xfffde7);
    moon.fillCircle(W - 100, 70, 45);
    moon.fillStyle(0x1a0a3e);
    moon.fillCircle(W - 86, 60, 38);

    // ── Stage icons at bottom ────────────────────────────────────────
    const stageData = [
      { label: 'Stage 1', icon: '🌿', sub: '숲속 알레르기 소동', x: W * 0.2 },
      { label: 'Stage 2', icon: '🌊', sub: '바다의 조난 사건', x: W * 0.5 },
      { label: 'Stage 3', icon: '🏔️', sub: '설산 원숭이 납치', x: W * 0.8 },
    ];
    stageData.forEach(({ label, icon, sub, x }) => {
      const panel = this.add.graphics();
      panel.fillStyle(0xffffff, 0.08);
      panel.fillRoundedRect(x - 90, H - 130, 180, 95, 12);

      this.add.text(x, H - 115, icon, { fontSize: '32px' }).setOrigin(0.5);
      this.add.text(x, H - 78, label, {
        fontFamily: FONT, fontSize: '18px', color: '#FFD700',
      }).setOrigin(0.5);
      this.add.text(x, H - 55, sub, {
        fontFamily: FONT, fontSize: '13px', color: '#aaccff',
      }).setOrigin(0.5);
    });

    // Arrow connectors
    for (let i = 0; i < 2; i++) {
      this.add.text(W * 0.35 + i * W * 0.3, H - 82, '→', {
        fontFamily: FONT, fontSize: '24px', color: '#ffffff',
      }).setOrigin(0.5);
    }

    // ── Characters ───────────────────────────────────────────────────
    const gf = this.add.image(W * 0.38, H * 0.62, 'gf-normal').setScale(1.6);
    const bf = this.add.image(W * 0.62, H * 0.62, 'bf-happy').setScale(1.6);

    this.tweens.add({ targets: gf, y: H * 0.62 - 6, duration: 1200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.tweens.add({ targets: bf, y: H * 0.62 + 6, duration: 1400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    // Heart between characters
    const heartImg = this.add.image(W * 0.5, H * 0.58, 'heart').setScale(1.2);
    this.tweens.add({ targets: heartImg, scaleX: 1.5, scaleY: 1.5, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    // ── Title text ───────────────────────────────────────────────────
    const title = this.add.text(W / 2, 70, '내냠 구출 대작전!', {
      fontFamily: FONT,
      fontSize: '52px',
      color: '#FFD700',
      stroke: '#7b3f00',
      strokeThickness: 7,
      shadow: { offsetX: 3, offsetY: 3, color: '#000', blur: 6, fill: true },
    }).setOrigin(0.5);

    this.tweens.add({
      targets: title,
      y: 76,
      duration: 1100,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Subtitle
    this.add.text(W / 2, 130, '여자친구를 위한 특별한 구출 작전 🎮', {
      fontFamily: FONT,
      fontSize: '20px',
      color: '#ffccee',
    }).setOrigin(0.5);

    // ── Tap to start ─────────────────────────────────────────────────
    const startText = this.add.text(W / 2, H * 0.62 + 70, '💖 화면을 터치하여 시작! 💖', {
      fontFamily: FONT,
      fontSize: '26px',
      color: '#ffffff',
      stroke: '#333',
      strokeThickness: 3,
    }).setOrigin(0.5);

    this.tweens.add({ targets: startText, alpha: 0.25, duration: 700, yoyo: true, repeat: -1 });

    // ── Start input ──────────────────────────────────────────────────
    this.input.once('pointerdown', () => {
      this.cameras.main.fadeOut(500, 0, 0, 0);
      this.time.delayedCall(520, () => this.scene.start('Stage1Scene'));
    });
  }
}
