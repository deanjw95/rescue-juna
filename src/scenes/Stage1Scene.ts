import Phaser from 'phaser';
import { createAllTextures } from '../utils/CharacterGraphics';

const FONT = '"Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const TIME_LIMIT = 25;

type ItemKey = 'item-chocolate' | 'item-flower' | 'item-medicine';

interface ItemData {
  key: ItemKey;
  isAnswer: boolean;
  label: string;
}

export default class Stage1Scene extends Phaser.Scene {
  private timeLeft = TIME_LIMIT;
  private timerText!: Phaser.GameObjects.Text;
  private timerEvent?: Phaser.Time.TimerEvent;
  private items: Phaser.Physics.Arcade.Image[] = [];
  private gf!: Phaser.GameObjects.Image;
  private messageText!: Phaser.GameObjects.Text;
  private phase: 'intro' | 'playing' | 'win' | 'lose' = 'intro';

  constructor() {
    super({ key: 'Stage1Scene' });
  }

  create(): void {
    createAllTextures(this);
    const W = this.scale.width;
    const H = this.scale.height;

    // ── Background: green forest ─────────────────────────────────────
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x2e7d32, 0x2e7d32, 0x81c784, 0x81c784, 1);
    bg.fillRect(0, 0, W, H);

    // Ground
    bg.fillStyle(0x5d4037);
    bg.fillRect(0, H - 60, W, 60);
    bg.fillStyle(0x388e3c);
    bg.fillRect(0, H - 65, W, 12);

    // Trees (background)
    [80, 200, 380, 540, 680, 760].forEach((x) => {
      const h = Phaser.Math.Between(100, 180);
      // trunk
      bg.fillStyle(0x5d4037);
      bg.fillRect(x - 8, H - 60 - h * 0.4, 16, h * 0.4);
      // foliage (multiple layered triangles)
      bg.fillStyle(0x1b5e20);
      bg.fillTriangle(x, H - 60 - h, x - 45, H - 60 - h * 0.55, x + 45, H - 60 - h * 0.55);
      bg.fillStyle(0x2e7d32);
      bg.fillTriangle(x, H - 60 - h * 0.85, x - 38, H - 60 - h * 0.5, x + 38, H - 60 - h * 0.5);
      bg.fillStyle(0x388e3c);
      bg.fillTriangle(x, H - 60 - h * 0.7, x - 30, H - 60 - h * 0.45, x + 30, H - 60 - h * 0.45);
    });

    // Floating flowers / pollen dots
    for (let i = 0; i < 15; i++) {
      const dot = this.add.graphics();
      dot.fillStyle(0xffeb3b, 0.7);
      dot.fillCircle(Phaser.Math.Between(50, W - 50), Phaser.Math.Between(80, H - 120), 4);
      this.tweens.add({
        targets: dot,
        y: `-=${Phaser.Math.Between(40, 80)}`,
        alpha: 0,
        duration: Phaser.Math.Between(2000, 4000),
        repeat: -1,
        delay: Phaser.Math.Between(0, 3000),
      });
    }

    // ── Stage title ──────────────────────────────────────────────────
    this.add.text(W / 2, 22, 'Stage 1 🌿  숲속의 알레르기 소동', {
      fontFamily: FONT, fontSize: '22px', color: '#fff9c4',
      stroke: '#1b5e20', strokeThickness: 4,
    }).setOrigin(0.5);

    // ── Girlfriend character ──────────────────────────────────────────
    this.gf = this.add.image(-80, H - 130, 'gf-normal').setScale(1.8);

    // Timer bar background
    const timerBarBg = this.add.graphics();
    timerBarBg.fillStyle(0x000000, 0.4);
    timerBarBg.fillRoundedRect(W / 2 - 150, 50, 300, 22, 8).setVisible(false);

    // Timer text
    this.timerText = this.add.text(W - 30, 22, '', {
      fontFamily: FONT, fontSize: '24px', color: '#fff9c4',
    }).setOrigin(1, 0).setVisible(false);

    // Message overlay
    this.messageText = this.add.text(W / 2, H / 2 - 30, '', {
      fontFamily: FONT, fontSize: '32px', color: '#ffffff',
      stroke: '#000', strokeThickness: 5,
      align: 'center',
    }).setOrigin(0.5).setDepth(10);

    // ── Intro sequence ───────────────────────────────────────────────
    this.time.delayedCall(300, () => {
      // GF walks in
      this.tweens.add({
        targets: this.gf,
        x: W * 0.5,
        duration: 1400,
        ease: 'Power1',
        onComplete: () => this.startSneezeAnimation(timerBarBg),
      });
    });
  }

  private startSneezeAnimation(timerBarBg: Phaser.GameObjects.Graphics): void {
    const W = this.scale.width;
    const H = this.scale.height;

    // Sneezing
    this.showMessage('에취! 🤧', '#fff176');
    this.time.delayedCall(800, () => {
      this.gf.setTexture('gf-sick');
      this.cameras.main.shake(300, 0.008);
    });

    // Screen fades slightly (pollen attack)
    this.time.delayedCall(1400, () => {
      this.messageText.setText('');
      // GF falls over
      this.tweens.add({
        targets: this.gf,
        angle: 90,
        y: H - 90,
        duration: 600,
        ease: 'Power2',
        onComplete: () => {
          this.showMessage('내냠이가 쓰러졌다! 😱\n알레르기 약을 찾아라!', '#ffe082');
          this.time.delayedCall(1500, () => {
            this.messageText.setText('');
            this.timerText.setVisible(true);
            (timerBarBg as Phaser.GameObjects.Graphics & { setVisible: (v: boolean) => void }).setVisible(true);
            this.startPlayPhase();
          });
        },
      });
    });
  }

  private startPlayPhase(): void {
    this.phase = 'playing';
    const W = this.scale.width;
    const H = this.scale.height;

    this.timeLeft = TIME_LIMIT;
    this.updateTimerDisplay();

    this.timerEvent = this.time.addEvent({
      delay: 1000,
      callback: () => {
        this.timeLeft--;
        this.updateTimerDisplay();
        if (this.timeLeft <= 0) this.triggerLose();
      },
      repeat: TIME_LIMIT - 1,
    });

    // ── Spawn items ──────────────────────────────────────────────────
    const itemDefs: ItemData[] = [
      { key: 'item-chocolate', isAnswer: false, label: '초콜릿 🍫' },
      { key: 'item-flower',    isAnswer: false, label: '꽃다발 💐' },
      { key: 'item-medicine',  isAnswer: true,  label: '알레르기 약 💊' },
    ];

    // Shuffle so medicine position is random
    Phaser.Utils.Array.Shuffle(itemDefs);

    itemDefs.forEach((def, i) => {
      const x = W * 0.22 + i * W * 0.28;
      const img = this.physics.add.image(x, H - 200, def.key).setScale(1.3).setInteractive();

      const body = img.body as Phaser.Physics.Arcade.Body;
      body.setBounceX(1);
      body.setBounceY(0.5);
      body.setCollideWorldBounds(true);
      body.setVelocity(
        Phaser.Math.Between(-120, 120),
        Phaser.Math.Between(-80, -30),
      );

      // Item label
      const label = this.add.text(x, H - 200 + 56, def.label, {
        fontFamily: FONT, fontSize: '14px', color: '#fff9c4',
        stroke: '#000', strokeThickness: 3,
      }).setOrigin(0.5).setDepth(5);

      // Keep label under item
      this.time.addEvent({
        delay: 50,
        loop: true,
        callback: () => {
          label.setPosition(img.x, img.y + 56);
        },
      });

      img.on('pointerdown', () => {
        if (this.phase !== 'playing') return;
        if (def.isAnswer) {
          this.triggerWin();
        } else {
          this.wrongItemClicked(img, def.label);
        }
      });

      img.on('pointerover', () => img.setScale(1.5));
      img.on('pointerout', () => img.setScale(1.3));

      this.items.push(img);
    });

    // Hint arrow pointing at medicine after 10 seconds
    this.time.delayedCall(10000, () => {
      if (this.phase !== 'playing') return;
      const med = this.items[itemDefs.findIndex((d) => d.isAnswer)];
      const hint = this.add.text(med.x, med.y - 70, '👇 이거야!', {
        fontFamily: FONT, fontSize: '16px', color: '#ffeb3b',
        stroke: '#000', strokeThickness: 3,
      }).setOrigin(0.5).setDepth(10);

      this.tweens.add({ targets: hint, y: hint.y - 10, duration: 500, yoyo: true, repeat: 3 });
      this.time.delayedCall(3000, () => hint.destroy());
    });
  }

  private wrongItemClicked(item: Phaser.Physics.Arcade.Image, label: string): void {
    this.cameras.main.shake(200, 0.01);

    const wrongText = this.add.text(item.x, item.y - 40, '❌ 이건 아니야!', {
      fontFamily: FONT, fontSize: '20px', color: '#ff5252',
      stroke: '#000', strokeThickness: 3,
    }).setOrigin(0.5).setDepth(10);

    this.tweens.add({ targets: wrongText, y: wrongText.y - 30, alpha: 0, duration: 1000, onComplete: () => wrongText.destroy() });

    this.timeLeft = Math.max(0, this.timeLeft - 4);
    this.updateTimerDisplay();
  }

  private triggerWin(): void {
    if (this.phase !== 'playing') return;
    this.phase = 'win';
    this.timerEvent?.remove();
    this.items.forEach((i) => i.destroy());

    const W = this.scale.width;
    const H = this.scale.height;

    // Boyfriend appears
    const bf = this.add.image(W + 80, H - 130, 'bf-normal').setScale(1.8);
    this.tweens.add({
      targets: bf,
      x: W * 0.7,
      duration: 800,
      ease: 'Power2',
      onComplete: () => {
        // Girlfriend recovers
        this.gf.setTexture('gf-happy');
        this.tweens.add({ targets: this.gf, angle: 0, y: H - 130, duration: 500, ease: 'Back.Out' });

        // Hearts burst
        for (let i = 0; i < 8; i++) {
          const hx = Phaser.Math.Between(W * 0.3, W * 0.8);
          const hy = Phaser.Math.Between(H * 0.3, H * 0.6);
          const h = this.add.image(hx, hy, 'heart').setScale(0.5).setDepth(8);
          this.tweens.add({
            targets: h,
            y: hy - 60,
            scaleX: 1.2,
            scaleY: 1.2,
            alpha: 0,
            duration: 1000,
            delay: i * 120,
          });
        }

        this.showMessage('💊 걱정 마, 네 건강은\n내가 항상 챙길게! 💕', '#fff9c4');

        this.time.delayedCall(2600, () => this.nextStage('Stage2Scene'));
      },
    });
  }

  private triggerLose(): void {
    if (this.phase !== 'playing') return;
    this.phase = 'lose';
    this.items.forEach((i) => i.destroy());
    this.showMessage('시간이 다 됐어... 😢\n다시 도전해보자!', '#ff8a80');

    this.time.delayedCall(2000, () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(420, () => this.scene.restart());
    });
  }

  private nextStage(key: string): void {
    this.cameras.main.fadeOut(600, 0, 0, 0);
    this.time.delayedCall(620, () => this.scene.start(key));
  }

  private showMessage(text: string, color: string): void {
    this.messageText.setText(text).setColor(color).setAlpha(1);
  }

  private updateTimerDisplay(): void {
    this.timerText.setText(`⏱ ${this.timeLeft}s`);
    if (this.timeLeft <= 8) this.timerText.setColor('#ff5252');
    else if (this.timeLeft <= 15) this.timerText.setColor('#ffca28');
    else this.timerText.setColor('#fff9c4');
  }
}
