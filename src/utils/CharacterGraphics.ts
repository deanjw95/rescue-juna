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

  // ── 신발 ─────────────────────────────────
  g.fillStyle(0x333333); // 더 어두운 색으로
  g.fillRoundedRect(cx - 19, 109, 16, 9, 3);
  g.fillRoundedRect(cx + 3, 109, 16, 9, 3);

  // ── 다리 ──────────────────────────────────
  g.fillStyle(0xfff2ea); // 더 하얀 피부색
  g.fillRect(cx - 17, 90, 12, 21);
  g.fillRect(cx + 5, 90, 12, 21);

  // ── 검은색 와이드 팬츠 ────────────────────────────
  // 원본 이미지의 와이드 핏을 표현하기 위해 바지폭을 넓힙니다.
  g.fillStyle(0x111111); // 완전 검은색에 가깝게
  g.fillRect(cx - 24, 70, 48, 24); // 폭을 38에서 48로 늘림
  g.fillRect(cx - 2, 74, 4, 20); // 바지 봉제선

  // ── 카키색 민소매 탑 ───────────────────────
  // 원본 이미지의 색상을 더 정확히 반영합니다.
  g.fillStyle(0x8f9b88); // 카키색으로 수정
  g.fillRect(cx - 16, 48, 32, 26);
  // 넥라인 디테일
  g.fillStyle(0x7a8674); // 더 어두운 카키색
  g.fillRect(cx - 10, 48, 20, 6);

  // ── 팔 (맨팔, 매우 하얀 피부) ───────────────────────────────
  g.fillStyle(0xfff2ea);
  if (state === 'happy') {
    g.fillRect(cx - 30, 34, 11, 20);
    g.fillRect(cx + 19, 34, 11, 20);
  } else if (state === 'sick') {
    g.fillRect(cx - 30, 52, 11, 32);
    g.fillRect(cx + 19, 52, 11, 32);
  } else {
    g.fillRect(cx - 30, 48, 11, 28);
    g.fillRect(cx + 19, 48, 11, 28);
  }

  // ── 목 ─────────────────────────────────────────────────
  g.fillStyle(0xfff2ea);
  g.fillRect(cx - 7, 38, 14, 14);

  // ── 머리 (갸름한 타원형 얼굴) ─────────────────────
  g.fillStyle(0xfff2ea);
  g.fillEllipse(cx, 24, 44, 50);

  // ── 머리카락: 자연스러운 포니테일 (검은 루즈 포니테일) ────────
  g.fillStyle(0x111111); // 완전 검은색에 가깝게

  // 정수리 머리, 살짝 오른쪽으로 쓸어 넘긴 느낌
  g.fillEllipse(cx + 2, 5, 46, 20);
  g.fillRect(cx - 21, 6, 44, 18);

  // 왼쪽 애교 머리 (원본 이미지의 흩날리는 느낌 표현)
  g.fillRect(cx - 22, 8, 9, 26);   // 주 왼쪽 머리
  g.fillRect(cx - 20, 30, 5, 10);  // 뺨 쪽 머리
  g.fillRect(cx - 18, 38, 3, 6);   // 흩날리는 가닥

  // 오른쪽 머리 (뒤로 쓸어 넘긴 느낌)
  g.fillRect(cx + 13, 8, 9, 18);   // 오른쪽 머리 (더 짧고 뒤로 향하게)
  g.fillRect(cx + 14, 24, 6, 6);   // 살짝 흩날리는 가닥

  // 아래로 묶은 포니테일 (오른쪽 뒤에 보임)
  g.fillEllipse(cx + 22, 22, 11, 18); // 포니테일 몸통
  g.fillEllipse(cx + 22, 34, 8, 12);  // 꼬리 끝
  // 머리 끈
  g.fillStyle(0x444444);
  g.fillRect(cx + 18, 19, 8, 5);

  // ── 눈썹 (정돈되고 살짝 아치형) ──────────────────
  g.fillStyle(0x111111);
  // 왼쪽 눈썹
  g.fillRect(cx - 16, 14, 13, 2);
  g.fillRect(cx - 15, 13, 4, 1); // 아치
  // 오른쪽 눈썹
  g.fillRect(cx + 3, 14, 13, 2);
  g.fillRect(cx + 9, 13, 4, 1);

  // ── 눈 — 고양이상 (눈꼬리가 위로 올라간 모양) ───────
  if (state === 'sick') {
    g.fillStyle(0x555555);
    g.fillRect(cx - 15, 22, 12, 3);
    g.fillRect(cx + 3, 22, 12, 3);
    g.fillStyle(0x99ccff);
    g.fillCircle(cx + 18, 30, 3);
  } else {
    // 눈 흰자
    g.fillStyle(0xffffff);
    g.fillEllipse(cx - 10, 24, 17, 10);
    g.fillEllipse(cx + 10, 24, 17, 10);

    // 눈동자 (매우 어두운 색)
    g.fillStyle(0x120c00);
    g.fillEllipse(cx - 10, 24, 11, 9);
    g.fillEllipse(cx + 10, 24, 11, 9);

    // 고양이 눈매: 눈꼬리를 위로 길게 그립니다.
    g.fillStyle(0x111111);
    g.fillRect(cx - 20, 19, 6, 3); // 왼쪽 눈꼬리 (더 높고 길게)
    g.fillRect(cx + 14, 19, 6, 3); // 오른쪽 눈꼬리
    // 윗 눈꺼풀 라인
    g.fillRect(cx - 19, 20, 18, 2);
    g.fillRect(cx + 1, 20, 18, 2);

    // 눈부심
    g.fillStyle(0xffffff);
    g.fillCircle(cx - 7, 22, 2.5);
    g.fillCircle(cx + 13, 22, 2.5);
    g.fillCircle(cx - 5, 26, 1);
    g.fillCircle(cx + 15, 26, 1);
  }

  // ── 볼터치 (은은하게) ────────────────────────────────────────
  g.fillStyle(0xffb3ba, 0.5);
  g.fillCircle(cx - 18, 32, 7);
  g.fillCircle(cx + 18, 32, 7);

  // ── 코 (작고 섬세하게) ────────────────────────────────
  g.fillStyle(0xe0988a);
  g.fillCircle(cx, 34, 2);

  // ── 입 ─────────────────────────────────────────────────
  g.fillStyle(0xd08070);
  if (state === 'happy') {
    g.fillRect(cx - 7, 39, 14, 3);
    g.fillRect(cx - 9, 37, 4, 4);
    g.fillRect(cx + 5, 37, 4, 4);
  } else if (state === 'sick') {
    g.fillRect(cx - 4, 40, 8, 2);
  } else {
    // 차분하고 자연스러운 표정 (원본 이미지 참고)
    g.fillRect(cx - 5, 39, 10, 2);
  }

  // ── 상태별 추가 효과 ─────────────────────────────────────────
  if (state === 'sick') {
    g.fillStyle(0xff4444);
    g.fillCircle(cx, 34, 4);
    g.fillStyle(0xaaaaff);
    g.fillCircle(cx + 28, 12, 4);
    g.fillCircle(cx + 33, 5, 3);
  }
  if (state === 'happy') {
    g.fillStyle(0xff6b9d);
    g.fillCircle(cx - 33, 20, 6);
    g.fillCircle(cx - 25, 20, 6);
    g.fillTriangle(cx - 38, 23, cx - 20, 23, cx - 29, 34);
    g.fillCircle(cx + 25, 20, 6);
    g.fillCircle(cx + 33, 20, 6);
    g.fillTriangle(cx + 20, 23, cx + 38, 23, cx + 29, 34);
  }
  if (state === 'scared') {
    g.fillStyle(0x88ccff);
    g.fillCircle(cx + 30, 16, 4);
    g.fillTriangle(cx + 28, 18, cx + 32, 18, cx + 30, 28);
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

  // 신발
  g.fillStyle(0x333333); // 더 어두운 색으로
  g.fillRoundedRect(cx - 20, 110, 17, 8, 3);
  g.fillRoundedRect(cx + 3, 110, 17, 8, 3);

  // 다리 (바지)
  g.fillStyle(0x111111); // 완전 검은색에 가깝게
  g.fillRect(cx - 18, 86, 13, 26);
  g.fillRect(cx + 5, 86, 13, 26);

  // 몸통 (카키색 셔츠)
  // 원본 이미지의 오버사이즈 핏을 표현하기 위해 셔츠폭을 넓힙니다.
  g.fillStyle(0x8f9b88); // 카키색으로 수정
  g.fillRect(cx - 24, 50, 48, 38); // 폭을 40에서 48로 늘림

  // 셔츠 카라 디테일
  g.fillStyle(0xffffff);
  g.fillTriangle(cx - 7, 50, cx + 7, 50, cx, 62);

  // 팔 (셔츠 소매)
  g.fillStyle(0x8f9b88); // 카키색으로 수정
  if (state === 'swim') {
    // 수영하는 팔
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

  // 목
  g.fillStyle(0xffe0c8);
  g.fillRect(cx - 8, 40, 16, 14);

  // ── 머리 (둥근 얼굴) ───────────────────────────────
  g.fillStyle(0xffe8d6);
  g.fillCircle(cx, 25, 26);

  // ── 뽀글머리 (검은색, 매우 풍성하고 볼륨감 있음) ─
  // 가장 특징적인 부분입니다! 여러 작은 원을 불규칙하게 배치하여 폭탄머리 효과를 냅니다.
  g.fillStyle(0x111111); // 완전 검은색에 가깝게

  // 풍성한 머리 모양 (더 많은 원으로 볼륨감 극대화)
  // 아랫층 (가장 넓게)
  g.fillCircle(cx - 28, 22, 10);
  g.fillCircle(cx - 18, 18, 11);
  g.fillCircle(cx - 8,  16, 11);
  g.fillCircle(cx + 2,  16, 11);
  g.fillCircle(cx + 12, 18, 11);
  g.fillCircle(cx + 22, 22, 10);

  // 중간층
  g.fillCircle(cx - 24, 13, 10);
  g.fillCircle(cx - 14,  8, 11);
  g.fillCircle(cx - 4,       6, 11);
  g.fillCircle(cx + 6,  8, 11);
  g.fillCircle(cx + 16, 13, 10);

  // 윗층 (머리 꼭대기)
  g.fillCircle(cx - 16,  4, 9);
  g.fillCircle(cx - 4,       2, 10);
  g.fillCircle(cx + 8,  4, 9);

  // 머리 꼭대기 채우기
  g.fillRect(cx - 24, 2, 48, 12);

  // 얼굴 원을 다시 그려서 머리카락이 자연스럽게 겹치도록 합니다.
  g.fillStyle(0xffe8d6);
  g.fillCircle(cx, 25, 25);

  // ── 눈썹 (자연스럽게) ────────────────────────────────────
  g.fillStyle(0x111111);
  g.fillRect(cx - 14, 14, 12, 2);
  g.fillRect(cx + 2,  14, 12, 2);

  // ── 눈 (둥글고 다정한 느낌) ────────────────────────────────
  if (state === 'happy') {
    // ^_^ 웃는 눈
    g.fillStyle(0x111111);
    g.fillRect(cx - 14, 21, 12, 3);
    g.fillRect(cx + 2,  21, 12, 3);
    g.fillRect(cx - 15, 23, 4, 2);
    g.fillRect(cx + 11, 23, 4, 2);
  } else {
    // 둥근 눈 흰자
    g.fillStyle(0xffffff);
    g.fillEllipse(cx - 10, 23, 14, 9);
    g.fillEllipse(cx + 10, 23, 14, 9);
    // 검은 눈동자
    g.fillStyle(0x120c00);
    g.fillCircle(cx - 10, 23, 4);
    g.fillCircle(cx + 10, 23, 4);
    // 윗 속눈썹
    g.fillStyle(0x111111);
    g.fillRect(cx - 17, 19, 14, 2);
    g.fillRect(cx + 3,  19, 14, 2);
    // 눈부심
    g.fillStyle(0xffffff);
    g.fillCircle(cx - 8, 21, 2);
    g.fillCircle(cx + 12, 21, 2);
  }

  // ── 볼터치 ────────────────────────────────────────────────
  g.fillStyle(0xff9ba4, 0.55);
  g.fillCircle(cx - 18, 30, 6);
  g.fillCircle(cx + 18, 30, 6);

  // ── 코 ─────────────────────────────────────────────────
  g.fillStyle(0xe8a090);
  g.fillCircle(cx, 32, 2);

  // ── 입 ────────────────────────────────────────────────
  g.fillStyle(0xcc7766);
  if (state === 'happy') {
    // 활짝 웃는 입
    g.fillRect(cx - 8, 37, 16, 3);
    g.fillRect(cx - 10, 35, 4, 4);
    g.fillRect(cx + 6, 35, 4, 4);
    g.fillStyle(0xffffff); // 하얀 이빨 디테일
    g.fillRect(cx - 6, 37, 12, 2);
  } else {
    // 자연스러운 입 모양
    g.fillRect(cx - 6, 36, 12, 2);
    g.fillRect(cx - 8, 34, 3, 3);
    g.fillRect(cx + 5, 34, 3, 3);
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
