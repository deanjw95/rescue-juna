import Phaser from 'phaser';
import { createAllTextures } from '../utils/CharacterGraphics';

const FONT = '"Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const TOTAL_SWIMS = 3;

export default class Stage2Scene extends Phaser.Scene {
  private swimsDone = 0;
  private phase: 'intro' | 'playing' | 'win' = 'intro';

  // Power meter
  private meterValue = 0;      // 0–100
  private meterDir = 1;
  private meterSpeed = 90;     // units/sec
  private meterRunning = false;

  private meterBarFill!: Phaser.GameObjects.Graphics;
  private meterNeedle!: Phaser.GameObjects.Graphics;
  private meterContainer!: Phaser.GameObjects.Container;
  private swimCountText!: Phaser.GameObjects.Text;
  private instructText!: Phaser.GameObjects.Text;
  private messageText!: Phaser.GameObjects.Text;
  private gfSprite!: Phaser.GameObjects.Image;
  private bfSprite!: Phaser.GameObjects.Image;

  private waves: Phaser.GameObjects.Graphics[] = [];
  private waveOffset = 0;

  constructor() {
    super({ key: 'Stage2Scene' });
  }

  create(): void {
    createAllTextures(this);
    const W = this.scale.width;
    const H = this.scale.height;

    // ── Ocean background ──────────────────────────────────────────────
    const sky = this.add.graphics();
    sky.fillGradientStyle(0x1565c0, 0x1565c0, 0x29b6f6, 0x29b6f6, 1);
    sky.fillRect(0, 0, W, H * 0.42);

    const sea = this.add.graphics();
    sea.fillGradientStyle(0x01579b, 0x01579b, 0x0288d1, 0x0288d1, 1);
    sea.fillRect(0, H * 0.42, W, H * 0.58);

    // Deep darker water at bottom
    const deep = this.add.graphics();
    deep.fillGradientStyle(0x01579b, 0x01579b, 0x003060, 0x003060, 1);
    deep.fillRect(0, H * 0.65, W, H * 0.35);

    // Waves (animated in update)
    for (let i = 0; i < 3; i++) {
      const w = this.add.graphics();
      this.waves.push(w);
    }

    // Sun
    const sun = this.add.graphics();
    sun.fillStyle(0xfff176);
    sun.fillCircle(90, 70, 42);
    sun.fillStyle(0xffeb3b, 0.3);
    sun.fillCircle(90, 70, 55);

    // Clouds
    [[200, 60], [480, 40], [680, 75]].forEach(([cx, cy]) => {
      const c = this.add.graphics();
      c.fillStyle(0xffffff, 0.85);
      c.fillCircle(cx, cy, 30);
      c.fillCircle(cx + 28, cy + 8, 24);
      c.fillCircle(cx - 28, cy + 8, 24);
      c.fillCircle(cx, cy + 16, 22);
    });

    // Beach strip at very bottom
    const beach = this.add.graphics();
    beach.fillStyle(0xf9d976);
    beach.fillRect(0, H - 55, W, 55);
    beach.fillStyle(0xf0c040);
    beach.fillRect(0, H - 55, W, 10);

    // ── Stage title ──────────────────────────────────────────────────
    this.add.text(W / 2, 22, 'Stage 2 🌊  바다에서의 조난', {
      fontFamily: FONT, fontSize: '22px', color: '#fff9c4',
      stroke: '#01579b', strokeThickness: 4,
    }).setOrigin(0.5);

    // ── Girlfriend drowning ───────────────────────────────────────────
    this.gfSprite = this.add.image(W * 0.5, H * 0.55, 'gf-scared').setScale(1.8).setDepth(4);

    // Speech bubble "살려줘!"
    const bubble = this.add.graphics().setDepth(5);
    bubble.fillStyle(0xffffff);
    bubble.fillRoundedRect(W * 0.53, H * 0.35, 130, 45, 10);
    bubble.fillTriangle(W * 0.56, H * 0.35 + 42, W * 0.56 + 16, H * 0.35 + 42, W * 0.55, H * 0.35 + 58);

    this.add.text(W * 0.595, H * 0.35 + 22, '살려줘! 😱', {
      fontFamily: FONT, fontSize: '19px', color: '#d32f2f',
    }).setOrigin(0.5).setDepth(6);

    // Bobbing animation
    this.tweens.add({
      targets: [this.gfSprite, bubble],
      y: `+=18`,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Boyfriend (off screen left)
    this.bfSprite = this.add.image(-80, H * 0.55, 'bf-swim').setScale(1.8).setDepth(4).setFlipX(false);

    // ── Swim counter ─────────────────────────────────────────────────
    this.swimCountText = this.add.text(W / 2, 56, '', {
      fontFamily: FONT, fontSize: '20px', color: '#fff9c4',
      stroke: '#000', strokeThickness: 3,
    }).setOrigin(0.5);
    this.updateSwimCount();

    // ── Instruction text ─────────────────────────────────────────────
    this.instructText = this.add.text(W / 2, H * 0.88, '초록 구간에서 클릭! 💪', {
      fontFamily: FONT, fontSize: '22px', color: '#ffffff',
      stroke: '#000', strokeThickness: 3,
    }).setOrigin(0.5).setDepth(10);

    // ── Message overlay ──────────────────────────────────────────────
    this.messageText = this.add.text(W / 2, H * 0.22, '', {
      fontFamily: FONT, fontSize: '30px', color: '#ffffff',
      stroke: '#000', strokeThickness: 5, align: 'center',
    }).setOrigin(0.5).setDepth(15);

    // ── Power meter ───────────────────────────────────────────────────
    this.buildMeter(W, H);

    // ── Intro sequence ───────────────────────────────────────────────
    this.time.delayedCall(600, () => this.beginIntro());
  }

  private buildMeter(W: number, H: number): void {
    const mW = 320, mH = 40;
    const mX = W / 2 - mW / 2;
    const mY = H * 0.82;

    const bg = this.add.graphics().setDepth(9);
    bg.fillStyle(0x000000, 0.5);
    bg.fillRoundedRect(mX - 4, mY - 4, mW + 8, mH + 8, 10);

    // Colored zones (red | yellow | green | yellow | red)
    const zoneBg = this.add.graphics().setDepth(9);
    zoneBg.fillStyle(0xff3d00); zoneBg.fillRect(mX, mY, mW * 0.25, mH);
    zoneBg.fillStyle(0xffc107); zoneBg.fillRect(mX + mW * 0.25, mY, mW * 0.15, mH);
    zoneBg.fillStyle(0x4caf50); zoneBg.fillRect(mX + mW * 0.40, mY, mW * 0.20, mH);
    zoneBg.fillStyle(0xffc107); zoneBg.fillRect(mX + mW * 0.60, mY, mW * 0.15, mH);
    zoneBg.fillStyle(0xff3d00); zoneBg.fillRect(mX + mW * 0.75, mY, mW * 0.25, mH);

    // Perfect zone label
    this.add.text(mX + mW * 0.5, mY + mH / 2, 'PERFECT!', {
      fontFamily: FONT, fontSize: '14px', color: '#ffffff',
      stroke: '#000', strokeThickness: 2,
    }).setOrigin(0.5).setDepth(10);

    // Needle
    this.meterNeedle = this.add.graphics().setDepth(11);

    this.input.on('pointerdown', () => this.onMeterClick(mX, mY, mW, mH));

    // Store for update loop
    this.data.set('meterX', mX);
    this.data.set('meterY', mY);
    this.data.set('meterW', mW);
    this.data.set('meterH', mH);
  }

  private beginIntro(): void {
    this.messageText.setText('').setVisible(true);
    this.phase = 'playing';
    this.meterRunning = true;
    this.meterValue = 0;
  }

  private onMeterClick(mX: number, mY: number, mW: number, mH: number): void {
    if (this.phase !== 'playing' || !this.meterRunning) return;

    const position = this.meterValue / 100; // 0–1
    const isPerfect = position >= 0.40 && position <= 0.60;
    const isGood    = position >= 0.25 && position <= 0.75;

    if (isPerfect) {
      this.onSuccessSwim('PERFECT! 💪', '#69f0ae');
    } else if (isGood) {
      this.onSuccessSwim('GOOD! 👍', '#fff176');
    } else {
      // Miss
      this.cameras.main.shake(200, 0.007);
      this.showFeedback('MISS! 😓', '#ff5252', mX + mW / 2, mY - 30);
    }
  }

  private onSuccessSwim(label: string, color: string): void {
    const W = this.scale.width;
    const H = this.scale.height;

    this.swimsDone++;
    this.meterRunning = false;
    this.updateSwimCount();
    this.showFeedback(label, color, W / 2, H * 0.7);

    // Boyfriend swims forward
    const targetX = W * 0.35 + this.swimsDone * (W * 0.08);
    this.tweens.add({
      targets: this.bfSprite,
      x: targetX,
      y: H * 0.55 + Phaser.Math.Between(-20, 20),
      duration: 900,
      ease: 'Power2',
      onComplete: () => {
        if (this.swimsDone >= TOTAL_SWIMS) {
          this.triggerWin();
        } else {
          // Next swim round
          this.time.delayedCall(600, () => {
            this.meterRunning = true;
            this.meterValue = 0;
          });
        }
      },
    });
  }

  private triggerWin(): void {
    this.phase = 'win';
    const W = this.scale.width;
    const H = this.scale.height;

    this.instructText.setVisible(false);

    // BF reaches GF
    this.tweens.add({
      targets: this.bfSprite,
      x: W * 0.5,
      duration: 700,
      onComplete: () => {
        this.bfSprite.setTexture('bf-carry');
        this.gfSprite.setVisible(false);

        // Carry GF to beach
        this.tweens.add({
          targets: this.bfSprite,
          x: W * 0.35,
          y: H - 100,
          duration: 1200,
          ease: 'Power2',
          onComplete: () => {
            this.messageText.setText('어떤 험난한 파도가 와도\n내가 널 붙잡아 줄게. 💙').setColor('#fff9c4').setDepth(15);

            // Hearts
            for (let i = 0; i < 6; i++) {
              const hx = W * 0.3 + i * 30;
              const hy = H - 180;
              const h = this.add.image(hx, hy, 'heart').setScale(0.5).setDepth(12);
              this.tweens.add({ targets: h, y: hy - 50, alpha: 0, duration: 1000, delay: i * 150 });
            }

            this.time.delayedCall(2800, () => {
              this.cameras.main.fadeOut(600, 0, 0, 0);
              this.time.delayedCall(620, () => this.scene.start('Stage3Scene'));
            });
          },
        });
      },
    });
  }

  private showFeedback(text: string, color: string, x: number, y: number): void {
    const t = this.add.text(x, y, text, {
      fontFamily: FONT, fontSize: '28px', color,
      stroke: '#000', strokeThickness: 4,
    }).setOrigin(0.5).setDepth(12);
    this.tweens.add({ targets: t, y: y - 40, alpha: 0, duration: 900, onComplete: () => t.destroy() });
  }

  private updateSwimCount(): void {
    const filled = '💧'.repeat(this.swimsDone);
    const empty  = '○'.repeat(TOTAL_SWIMS - this.swimsDone);
    this.swimCountText.setText(`수영 게이지: ${filled}${empty}  (${this.swimsDone}/${TOTAL_SWIMS})`);
  }

  update(_time: number, delta: number): void {
    const W = this.scale.width;
    const H = this.scale.height;

    // Animated waves
    this.waveOffset += delta * 0.0006;
    this.waves.forEach((w, i) => {
      w.clear();
      w.fillStyle(0x039be5, 0.25 + i * 0.12);
      w.beginPath();
      const waveY = H * 0.42 + i * 20;
      w.moveTo(0, waveY);
      for (let x = 0; x <= W; x += 10) {
        const y = waveY + Math.sin(x * 0.015 + this.waveOffset + i * 1.2) * (10 + i * 6);
        w.lineTo(x, y);
      }
      w.lineTo(W, H);
      w.lineTo(0, H);
      w.closePath();
      w.fillPath();
    });

    // Power meter needle
    if (this.meterRunning && this.phase === 'playing') {
      this.meterValue += this.meterDir * this.meterSpeed * (delta / 1000);
      if (this.meterValue >= 100) { this.meterValue = 100; this.meterDir = -1; }
      if (this.meterValue <= 0)   { this.meterValue = 0;   this.meterDir = 1;  }

      const mX = this.data.get('meterX') as number;
      const mY = this.data.get('meterY') as number;
      const mW = this.data.get('meterW') as number;
      const mH = this.data.get('meterH') as number;
      const nx = mX + (this.meterValue / 100) * mW;

      this.meterNeedle.clear();
      this.meterNeedle.fillStyle(0xffffff);
      this.meterNeedle.fillRect(nx - 3, mY - 8, 6, mH + 16);
      this.meterNeedle.fillStyle(0x000000, 0.4);
      this.meterNeedle.fillRect(nx - 1, mY - 8, 2, mH + 16);
    }
  }
}
