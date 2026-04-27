import Phaser from 'phaser';
import { createAllTextures } from '../utils/CharacterGraphics';

const FONT = '"Jua", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const MAX_HP = 5;
const MONKEYS_TO_DEFEAT = 5;
const SNOWBALL_INTERVAL = 2200;
const MONKEY_INTERVAL = 3000;

export default class Stage3Scene extends Phaser.Scene {
  private phase: 'playing' | 'win' | 'lose' = 'playing';
  private hp = MAX_HP;
  private monkeysDefeated = 0;
  private snowflakes: { x: number; y: number; speed: number; size: number }[] = [];

  private hpBar!: Phaser.GameObjects.Graphics;
  private monkeyCountText!: Phaser.GameObjects.Text;
  private messageText!: Phaser.GameObjects.Text;
  private instructText!: Phaser.GameObjects.Text;
  private bf!: Phaser.GameObjects.Image;
  private gfCaptive?: Phaser.GameObjects.Image;

  private monkeyGroup!: Phaser.GameObjects.Group;
  private snowballGroup!: Phaser.GameObjects.Group;

  private snowLayer!: Phaser.GameObjects.Graphics;
  private snowTime = 0;

  constructor() {
    super({ key: 'Stage3Scene' });
  }

  create(): void {
    createAllTextures(this);
    const W = this.scale.width;
    const H = this.scale.height;

    // ── Background: snowy mountain ────────────────────────────────────
    const sky = this.add.graphics();
    sky.fillGradientStyle(0xb0bec5, 0xb0bec5, 0xeceff1, 0xeceff1, 1);
    sky.fillRect(0, 0, W, H);

    // Mountain silhouettes
    const mountains = this.add.graphics();
    mountains.fillStyle(0xb0bec5);
    mountains.fillTriangle(0, H * 0.55, 200, H * 0.1, 400, H * 0.55);
    mountains.fillTriangle(200, H * 0.55, 450, H * 0.05, 700, H * 0.55);
    mountains.fillTriangle(450, H * 0.55, 680, H * 0.15, 900, H * 0.55);
    mountains.fillStyle(0xffffff);
    // Snow caps
    mountains.fillTriangle(200, H * 0.1, 160, H * 0.23, 240, H * 0.23);
    mountains.fillTriangle(450, H * 0.05, 400, H * 0.2, 500, H * 0.2);
    mountains.fillTriangle(680, H * 0.15, 640, H * 0.27, 720, H * 0.27);

    // Ground (snowy)
    const ground = this.add.graphics();
    ground.fillStyle(0xfafafa);
    ground.fillRect(0, H * 0.72, W, H * 0.28);
    ground.fillStyle(0xe0e0e0);
    ground.fillRect(0, H * 0.72, W, 8);
    // Snow bumps
    for (let x = 0; x < W; x += 80) {
      ground.fillStyle(0xffffff);
      ground.fillEllipse(x + 40, H * 0.72 - 4, 90, 20);
    }

    // Trees (pine)
    [60, 150, 640, 740].forEach((x) => {
      const g = this.add.graphics();
      g.fillStyle(0x546e7a);
      g.fillRect(x - 5, H * 0.62, 10, H * 0.1);
      g.fillStyle(0x37474f);
      g.fillTriangle(x, H * 0.42, x - 28, H * 0.64, x + 28, H * 0.64);
      g.fillStyle(0x546e7a);
      g.fillTriangle(x, H * 0.32, x - 22, H * 0.5, x + 22, H * 0.5);
      g.fillStyle(0x78909c);
      g.fillTriangle(x, H * 0.24, x - 16, H * 0.38, x + 16, H * 0.38);
      // Snow on branches
      g.fillStyle(0xffffff, 0.8);
      g.fillTriangle(x, H * 0.42 + 2, x - 20, H * 0.62, x + 20, H * 0.62);
    });

    // Onsen (hot spring) hint — cracked stone area
    const spa = this.add.graphics();
    spa.fillStyle(0x9e9e9e);
    spa.fillEllipse(W * 0.5, H * 0.78, 160, 50);
    spa.fillStyle(0x4fc3f7, 0.6);
    spa.fillEllipse(W * 0.5, H * 0.78, 140, 40);
    // Steam
    for (let i = 0; i < 4; i++) {
      const steamX = W * 0.44 + i * 20;
      const st = this.add.graphics();
      st.lineStyle(3, 0xffffff, 0.5);
      st.beginPath();
      st.moveTo(steamX, H * 0.75);
      st.lineTo(steamX + 5, H * 0.68);
      st.lineTo(steamX - 5, H * 0.62);
      st.strokePath();
      this.tweens.add({ targets: st, y: -20, alpha: 0, duration: 1800, delay: i * 400, repeat: -1 });
    }

    // ── Snowfall layer ───────────────────────────────────────────────
    this.snowLayer = this.add.graphics().setDepth(20);
    for (let i = 0; i < 60; i++) {
      this.snowflakes.push({
        x: Phaser.Math.Between(0, W),
        y: Phaser.Math.Between(0, H),
        speed: Phaser.Math.Between(50, 130),
        size: Math.random() * 3 + 1.5,
      });
    }

    // ── Stage title ──────────────────────────────────────────────────
    this.add.text(W / 2, 22, 'Stage 3 🏔️  설산 원숭이 납치 사건', {
      fontFamily: FONT, fontSize: '21px', color: '#fff9c4',
      stroke: '#263238', strokeThickness: 4,
    }).setOrigin(0.5).setDepth(25);

    // ── Boyfriend (player) ────────────────────────────────────────────
    this.bf = this.add.image(W / 2, H * 0.82, 'bf-run').setScale(1.8).setDepth(10);

    // ── HP bar ───────────────────────────────────────────────────────
    this.hpBar = this.add.graphics().setDepth(25);
    this.drawHP();

    // ── Monkey count ─────────────────────────────────────────────────
    this.monkeyCountText = this.add.text(W / 2, 52, '', {
      fontFamily: FONT, fontSize: '20px', color: '#fff9c4',
      stroke: '#000', strokeThickness: 3,
    }).setOrigin(0.5).setDepth(25);
    this.updateMonkeyCount();

    // ── Message / instruction text ───────────────────────────────────
    this.instructText = this.add.text(W / 2, H * 0.92, '🐒 원숭이를 클릭해서 물리쳐라!  |  ❄️ 눈덩이는 클릭해서 피해라!', {
      fontFamily: FONT, fontSize: '16px', color: '#eeeeee',
      stroke: '#000', strokeThickness: 2,
    }).setOrigin(0.5).setDepth(25);

    this.messageText = this.add.text(W / 2, H * 0.4, '', {
      fontFamily: FONT, fontSize: '32px', color: '#fff',
      stroke: '#000', strokeThickness: 5, align: 'center',
    }).setOrigin(0.5).setDepth(30);

    // ── Groups ────────────────────────────────────────────────────────
    this.monkeyGroup = this.add.group();
    this.snowballGroup = this.add.group();

    // Spawn first monkey immediately
    this.spawnMonkey();

    // ── Timers ────────────────────────────────────────────────────────
    this.time.addEvent({
      delay: MONKEY_INTERVAL,
      callback: () => { if (this.phase === 'playing') this.spawnMonkey(); },
      repeat: MONKEYS_TO_DEFEAT + 4,
    });

    this.time.addEvent({
      delay: SNOWBALL_INTERVAL,
      callback: () => { if (this.phase === 'playing') this.spawnSnowball(); },
      repeat: 30,
    });

    // Move BF on click (left half = left, right half = right)
    this.input.on('pointerdown', (_ptr: Phaser.Input.Pointer, objects: Phaser.GameObjects.GameObject[]) => {
      // Clicks on game objects are handled by the objects themselves
      // If no object was hit, move BF
      if (objects.length === 0) {
        this.moveBF(_ptr.x);
      }
    });
  }

  private moveBF(clickX: number): void {
    if (this.phase !== 'playing') return;
    const W = this.scale.width;
    const targetX = Phaser.Math.Clamp(clickX, 50, W - 50);
    this.tweens.add({
      targets: this.bf,
      x: targetX,
      duration: 280,
      ease: 'Power2',
    });
  }

  private spawnMonkey(): void {
    if (this.monkeysDefeated >= MONKEYS_TO_DEFEAT) return;
    const W = this.scale.width;
    const H = this.scale.height;

    const isCarrying = this.monkeysDefeated === MONKEYS_TO_DEFEAT - 1;
    const y = Phaser.Math.Between(H * 0.35, H * 0.68);

    const monkey = this.add.image(W + 60, y, 'monkey')
      .setScale(1.5)
      .setInteractive()
      .setDepth(8);

    (monkey as Phaser.GameObjects.Image & { hp: number; isCarrying: boolean }).hp = 2;
    (monkey as Phaser.GameObjects.Image & { isCarrying: boolean }).isCarrying = isCarrying;

    // Emoji to show which monkey has the girlfriend
    if (isCarrying) {
      this.gfCaptive = this.add.image(W + 60, y - 70, 'gf-scared')
        .setScale(0.9)
        .setDepth(9);

      // Keep GF over monkey
      this.time.addEvent({
        delay: 50,
        loop: true,
        callback: () => {
          if (this.gfCaptive && monkey.active) {
            this.gfCaptive.setPosition(monkey.x - 10, monkey.y - 65);
          }
        },
      });
    }

    // Run from right to left
    this.tweens.add({
      targets: monkey,
      x: -80,
      duration: Phaser.Math.Between(4500, 6500),
      onComplete: () => monkey.active && monkey.destroy(),
    });

    monkey.on('pointerover', () => monkey.setScale(1.7));
    monkey.on('pointerout', () => monkey.setScale(1.5));
    monkey.on('pointerdown', () => this.hitMonkey(monkey));

    this.monkeyGroup.add(monkey);
  }

  private hitMonkey(monkey: Phaser.GameObjects.Image & { hp?: number; isCarrying?: boolean }): void {
    if (this.phase !== 'playing') return;

    monkey.hp = (monkey.hp ?? 2) - 1;

    // Flash white
    this.tweens.add({ targets: monkey, alpha: 0.3, duration: 80, yoyo: true, repeat: 1 });
    this.cameras.main.shake(100, 0.006);

    if (monkey.hp <= 0) {
      this.defeatMonkey(monkey);
    } else {
      // Hit effect
      const hit = this.add.text(monkey.x, monkey.y - 30, '⭐', {
        fontSize: '26px',
      }).setDepth(15);
      this.tweens.add({ targets: hit, y: hit.y - 30, alpha: 0, duration: 600, onComplete: () => hit.destroy() });
    }
  }

  private defeatMonkey(monkey: Phaser.GameObjects.Image & { isCarrying?: boolean }): void {
    this.monkeysDefeated++;
    this.updateMonkeyCount();

    const isLast = monkey.isCarrying;

    // Star burst
    for (let i = 0; i < 5; i++) {
      const star = this.add.text(
        monkey.x + Phaser.Math.Between(-30, 30),
        monkey.y + Phaser.Math.Between(-30, 30),
        '⭐', { fontSize: '24px' }
      ).setDepth(15);
      this.tweens.add({ targets: star, y: star.y - 50, alpha: 0, duration: 700, delay: i * 80, onComplete: () => star.destroy() });
    }

    if (isLast && this.gfCaptive) {
      this.gfCaptive.destroy();
    }

    monkey.destroy();

    if (this.monkeysDefeated >= MONKEYS_TO_DEFEAT) {
      this.triggerWin();
    } else {
      const remaining = MONKEYS_TO_DEFEAT - this.monkeysDefeated;
      const t = this.add.text(this.scale.width / 2, this.scale.height * 0.32, `원숭이 ${remaining}마리 남았다! 💪`, {
        fontFamily: FONT, fontSize: '24px', color: '#fff176',
        stroke: '#000', strokeThickness: 3,
      }).setOrigin(0.5).setDepth(15);
      this.tweens.add({ targets: t, alpha: 0, duration: 1500, delay: 500, onComplete: () => t.destroy() });
    }
  }

  private spawnSnowball(): void {
    const W = this.scale.width;
    const x = Phaser.Math.Between(60, W - 60);

    // Warning indicator first
    const warn = this.add.text(x, this.scale.height * 0.3, '⚠️', {
      fontSize: '24px',
    }).setOrigin(0.5).setDepth(12);

    this.time.delayedCall(500, () => {
      warn.destroy();
      const ball = this.add.image(x, -20, 'snowball')
        .setScale(1.2)
        .setInteractive()
        .setDepth(11);

      // Deflect on click
      ball.on('pointerdown', () => {
        const boom = this.add.text(ball.x, ball.y, '💨', { fontSize: '30px' }).setDepth(14);
        this.tweens.add({ targets: boom, y: boom.y - 40, alpha: 0, duration: 600, onComplete: () => boom.destroy() });
        ball.destroy();
      });

      this.tweens.add({
        targets: ball,
        y: this.scale.height + 30,
        duration: Phaser.Math.Between(2000, 3200),
        onUpdate: () => {
          if (!ball.active || this.phase !== 'playing') return;
          // Check overlap with BF
          const dist = Phaser.Math.Distance.Between(ball.x, ball.y, this.bf.x, this.bf.y);
          if (dist < 55) {
            ball.destroy();
            this.takeDamage();
          }
        },
        onComplete: () => ball.active && ball.destroy(),
      });

      this.snowballGroup.add(ball);
    });
  }

  private takeDamage(): void {
    if (this.phase !== 'playing') return;
    this.hp = Math.max(0, this.hp - 1);
    this.drawHP();
    this.cameras.main.shake(250, 0.012);

    const hit = this.add.text(this.bf.x, this.bf.y - 60, '❄️ 맞았다!', {
      fontFamily: FONT, fontSize: '22px', color: '#88ccff',
      stroke: '#000', strokeThickness: 3,
    }).setOrigin(0.5).setDepth(15);
    this.tweens.add({ targets: hit, y: hit.y - 30, alpha: 0, duration: 900, onComplete: () => hit.destroy() });

    if (this.hp <= 0) {
      this.triggerLose();
    }
  }

  private triggerWin(): void {
    if (this.phase !== 'playing') return;
    this.phase = 'win';
    const W = this.scale.width;
    const H = this.scale.height;

    // Clear all projectiles
    this.snowballGroup.clear(true, true);

    // Boyfriend puts coat on girlfriend
    const gfFree = this.add.image(this.bf.x + 30, H * 0.78, 'gf-happy').setScale(1.8).setDepth(12);
    this.bf.setTexture('bf-happy').setDepth(12);

    // Coat
    const coat = this.add.graphics().setDepth(13);
    coat.fillStyle(0x4a90d9, 0.8);
    coat.fillRect(gfFree.x - 20, gfFree.y - 30, 40, 50);

    for (let i = 0; i < 8; i++) {
      const hx = Phaser.Math.Between(W * 0.25, W * 0.75);
      const hy = Phaser.Math.Between(H * 0.4, H * 0.65);
      const h = this.add.image(hx, hy, 'heart').setScale(0.5).setDepth(14);
      this.tweens.add({ targets: h, y: hy - 60, alpha: 0, duration: 1000, delay: i * 150 });
    }

    this.messageText.setText('어디에 있든, 얼마나 춥든\n내가 널 꼭 찾아낼게. ❤️').setAlpha(1);

    this.time.delayedCall(3000, () => {
      this.cameras.main.fadeOut(600, 0, 0, 0);
      this.time.delayedCall(620, () => this.scene.start('EndingScene'));
    });
  }

  private triggerLose(): void {
    if (this.phase !== 'playing') return;
    this.phase = 'lose';
    this.messageText.setText('눈덩이에 쓰러졌다... 😰\n다시 도전!').setAlpha(1);

    this.time.delayedCall(2200, () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(420, () => this.scene.restart());
    });
  }

  private drawHP(): void {
    this.hpBar.clear();
    this.add.text(20, 22, '❤️ HP:', {
      fontFamily: FONT, fontSize: '18px', color: '#fff9c4',
    }).setDepth(25);

    for (let i = 0; i < MAX_HP; i++) {
      const x = 100 + i * 32;
      if (i < this.hp) {
        this.hpBar.fillStyle(0xff1744);
        this.hpBar.fillCircle(x, 32, 11);
      } else {
        this.hpBar.fillStyle(0x555555);
        this.hpBar.fillCircle(x, 32, 11);
      }
    }
  }

  private updateMonkeyCount(): void {
    const filled = '🐒'.repeat(this.monkeysDefeated);
    const empty  = '○'.repeat(MONKEYS_TO_DEFEAT - this.monkeysDefeated);
    this.monkeyCountText.setText(`원숭이: ${filled}${empty}  (${this.monkeysDefeated}/${MONKEYS_TO_DEFEAT})`);
  }

  update(_time: number, delta: number): void {
    if (!this.snowLayer) return;

    // Falling snowflakes
    this.snowTime += delta;
    this.snowLayer.clear();
    this.snowLayer.fillStyle(0xffffff, 0.75);

    const H = this.scale.height;
    const W = this.scale.width;

    this.snowflakes.forEach((flake) => {
      flake.y += flake.speed * (delta / 1000);
      flake.x += Math.sin(this.snowTime * 0.001 + flake.y * 0.05) * 0.8;
      if (flake.y > H + 10) {
        flake.y = -10;
        flake.x = Phaser.Math.Between(0, W);
      }
      this.snowLayer.fillCircle(flake.x, flake.y, flake.size);
    });
  }
}
