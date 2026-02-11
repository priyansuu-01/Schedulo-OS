function buildWorld(scene) {
    // Realistic sky gradient (sunrise)
    const sky = scene.add.graphics();
    sky.fillGradientStyle(0x87CEEB, 0x87CEEB, 0xE0F6FF, 0xFFF8DC, 1);
    sky.fillRect(0, 0, 1024, 768);
    sky.setScrollFactor(0).setDepth(-100);
    
    // Sun with glow
    const sun = scene.add.graphics();
    sun.fillStyle(0xFFD700, 1);
    sun.fillCircle(850, 100, 38);
    sun.fillStyle(0xFFA500, 0.3);
    sun.fillCircle(850, 100, 48);
    sun.fillStyle(0xFF8C00, 0.2);
    sun.fillCircle(850, 100, 58);
    sun.setScrollFactor(0).setDepth(-99);
    
    // Sun pulsing
    scene.tweens.add({
        targets: sun,
        alpha: { from: 0.85, to: 1 },
        duration: 2000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });
    
    // Far mountains (background)
    const farMt = scene.add.graphics();
    farMt.fillStyle(0x8B7D6B, 0.3);
    farMt.beginPath();
    farMt.moveTo(0, 400);
    farMt.lineTo(180, 270);
    farMt.lineTo(350, 340);
    farMt.lineTo(500, 290);
    farMt.lineTo(650, 350);
    farMt.lineTo(820, 300);
    farMt.lineTo(1024, 370);
    farMt.lineTo(1024, 400);
    farMt.closePath();
    farMt.fillPath();
    farMt.setScrollFactor(0.05).setDepth(-98);
    
    // Mid mountains
    const midMt = scene.add.graphics();
    midMt.fillStyle(0x5D8AA8, 0.5);
    midMt.beginPath();
    midMt.moveTo(0, 450);
    midMt.lineTo(120, 340);
    midMt.lineTo(280, 380);
    midMt.lineTo(420, 330);
    midMt.lineTo(580, 390);
    midMt.lineTo(720, 350);
    midMt.lineTo(880, 410);
    midMt.lineTo(1024, 370);
    midMt.lineTo(1024, 450);
    midMt.closePath();
    midMt.fillPath();
    midMt.setScrollFactor(0.1).setDepth(-97);
    
    // Far clouds (small, slow, semi-transparent)
    for(let i = 0; i < 8; i++) {
        const cloud = scene.add.graphics();
        cloud.fillStyle(0xffffff, 0.3);
        cloud.fillEllipse(0, 0, 30, 20);
        cloud.fillEllipse(-20, 6, 20, 15);
        cloud.fillEllipse(20, 6, 20, 15);
        cloud.x = i * 150 + Math.random() * 50;
        cloud.y = 60 + (i % 3) * 30 + Math.random() * 20;
        cloud.setScrollFactor(0.2).setDepth(-96);
        
        scene.tweens.add({
            targets: cloud,
            x: cloud.x + 1500,
            duration: 60000 + i * 4000,
            repeat: -1,
            onRepeat: () => { cloud.x = -100; }
        });
    }
    
    // Near clouds (larger, faster, more opaque)
    const cloudData = [
        {x: 100, y: 80, size: 1.2}, {x: 300, y: 120, size: 0.9},
        {x: 550, y: 90, size: 1.0}, {x: 750, y: 140, size: 1.1},
        {x: 900, y: 100, size: 0.8}
    ];
    cloudData.forEach((c, i) => {
        const cloud = scene.add.graphics();
        cloud.fillStyle(0xffffff, 0.7);
        cloud.fillEllipse(0, 0, 45 * c.size, 32 * c.size);
        cloud.fillEllipse(-32 * c.size, 10 * c.size, 30 * c.size, 24 * c.size);
        cloud.fillEllipse(32 * c.size, 10 * c.size, 30 * c.size, 24 * c.size);
        cloud.fillEllipse(0, -8 * c.size, 25 * c.size, 18 * c.size);
        cloud.x = c.x;
        cloud.y = c.y;
        cloud.setScrollFactor(0.3).setDepth(-95);
        
        scene.tweens.add({
            targets: cloud,
            x: cloud.x + 1200,
            duration: 35000 + i * 2500,
            repeat: -1,
            onRepeat: () => { cloud.x = -100; }
        });
    });
    
    // Flying birds
    for(let i = 0; i < 4; i++) {
        const bird = scene.add.text(150 + i * 250, 140 + i * 35, '🦅', {
            fontSize: '16px'
        }).setScrollFactor(0.25).setDepth(-94).setAlpha(0.6);
        
        scene.tweens.add({
            targets: bird,
            x: bird.x + 1400,
            y: bird.y + Math.sin(i) * 60,
            duration: 45000 + i * 5000,
            repeat: -1,
            onRepeat: () => { 
                bird.x = -70;
                bird.y = 140 + Math.random() * 120;
            }
        });
    }
    
    // NO GROUND, NO GRASS, NO HILLS - ONLY MOUNTAINS AND CLOUDS!
    
    // Lower mountains extending to bottom for full coverage
    const lowerMt = scene.add.graphics();
    lowerMt.fillStyle(0x6B8E23, 0.8);
    lowerMt.beginPath();
    lowerMt.moveTo(0, 500);
    lowerMt.lineTo(150, 420);
    lowerMt.lineTo(300, 460);
    lowerMt.lineTo(450, 430);
    lowerMt.lineTo(600, 470);
    lowerMt.lineTo(750, 440);
    lowerMt.lineTo(900, 480);
    lowerMt.lineTo(1024, 450);
    lowerMt.lineTo(1024, 768);
    lowerMt.lineTo(0, 768);
    lowerMt.closePath();
    lowerMt.fillPath();
    lowerMt.setScrollFactor(0.15).setDepth(-95);
    
    // More distant hills for extra depth
    const distantHills = scene.add.graphics();
    distantHills.fillStyle(0x7D9B76, 0.5);
    distantHills.beginPath();
    distantHills.moveTo(0, 440);
    distantHills.lineTo(200, 380);
    distantHills.lineTo(420, 410);
    distantHills.lineTo(640, 390);
    distantHills.lineTo(860, 420);
    distantHills.lineTo(1024, 400);
    distantHills.lineTo(1024, 768);
    distantHills.lineTo(0, 768);
    distantHills.closePath();
    distantHills.fillPath();
    distantHills.setScrollFactor(0.06).setDepth(-96);
    
    // Extra mountains for depth (very far)
    const veryFarMt = scene.add.graphics();
    veryFarMt.fillStyle(0x9BA5A8, 0.2);
    veryFarMt.beginPath();
    veryFarMt.moveTo(0, 380);
    veryFarMt.lineTo(200, 250);
    veryFarMt.lineTo(400, 310);
    veryFarMt.lineTo(600, 270);
    veryFarMt.lineTo(800, 320);
    veryFarMt.lineTo(1024, 290);
    veryFarMt.lineTo(1024, 380);
    veryFarMt.closePath();
    veryFarMt.fillPath();
    veryFarMt.setScrollFactor(0.02).setDepth(-99);
}