function showLogin(scene) {
    // CRITICAL: Block game navigation during login!
    inUI = true;
    
    const elements = [];
    
    // Match game world - realistic sky
    const sky = scene.add.graphics();
    sky.fillGradientStyle(0x87CEEB, 0x87CEEB, 0xE0F6FF, 0xFFF8DC, 1);
    sky.fillRect(0, 0, 1024, 768);
    sky.setScrollFactor(0).setDepth(5000);
    elements.push(sky);
    
    // Sun with glow
    const sun = scene.add.graphics();
    sun.fillStyle(0xFFD700, 1);
    sun.fillCircle(850, 100, 38);
    sun.fillStyle(0xFFA500, 0.3);
    sun.fillCircle(850, 100, 48);
    sun.fillStyle(0xFF8C00, 0.2);
    sun.fillCircle(850, 100, 58);
    sun.setScrollFactor(0).setDepth(5001);
    elements.push(sun);
    
    scene.tweens.add({
        targets: sun,
        alpha: { from: 0.85, to: 1 },
        duration: 2000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });
    
    // Mountains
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
    farMt.setScrollFactor(0).setDepth(5001);
    elements.push(farMt);
    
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
    midMt.setScrollFactor(0).setDepth(5002);
    elements.push(midMt);
    
    // Animated clouds
    for(let i = 0; i < 6; i++) {
        const cloud = scene.add.graphics();
        cloud.fillStyle(0xffffff, 0.7);
        cloud.fillEllipse(0, 0, 45, 32);
        cloud.fillEllipse(-32, 10, 30, 24);
        cloud.fillEllipse(32, 10, 30, 24);
        cloud.x = i * 200 + 100;
        cloud.y = 80 + (i % 2) * 60;
        cloud.setScrollFactor(0).setDepth(5008);
        elements.push(cloud);
        
        scene.tweens.add({
            targets: cloud,
            x: cloud.x + 1100,
            duration: 35000 + i * 2000,
            repeat: -1,
            onRepeat: () => { cloud.x = -100; }
        });
    }
    
    // Birds
    for(let i = 0; i < 2; i++) {
        const bird = scene.add.text(200 + i * 400, 150 + i * 40, '🦅', {
            fontSize: '18px'
        }).setScrollFactor(0).setDepth(5009).setAlpha(0.6);
        elements.push(bird);
        
        scene.tweens.add({
            targets: bird,
            x: bird.x + 1300,
            duration: 45000 + i * 5000,
            repeat: -1,
            onRepeat: () => { 
                bird.x = -60;
                bird.y = 150 + Math.random() * 100;
            }
        });
    }
    
    // Ground
    const ground = scene.add.graphics();
    ground.fillStyle(0x556B2F, 1);
    ground.fillRect(0, 500, 1024, 268);
    ground.fillStyle(0x6B8E23, 0.4);
    for(let i = 0; i < 50; i++) {
        ground.fillRect(Math.random() * 1024, 500 + Math.random() * 50, 6, 3);
    }
    ground.setScrollFactor(0).setDepth(5005);
    elements.push(ground);
    
    // Hills
    const hills = scene.add.graphics();
    hills.fillStyle(0x6B8E23, 1);
    hills.beginPath();
    hills.arc(200, 500, 90, Math.PI, 0, false);
    hills.closePath();
    hills.fillPath();
    hills.beginPath();
    hills.arc(500, 500, 110, Math.PI, 0, false);
    hills.closePath();
    hills.fillPath();
    hills.beginPath();
    hills.arc(800, 500, 95, Math.PI, 0, false);
    hills.closePath();
    hills.fillPath();
    hills.setScrollFactor(0).setDepth(5006);
    elements.push(hills);
    
    // Trees (left)
    for(let i = 0; i < 2; i++) {
        const treeX = 50 + i * 80;
        const treeY = 480 + i * 10;
        
        const trunk = scene.add.graphics();
        trunk.fillStyle(0x654321, 1);
        trunk.fillRect(treeX, treeY, 12, 40);
        trunk.setScrollFactor(0).setDepth(5007);
        elements.push(trunk);
        
        const leaves = scene.add.graphics();
        leaves.fillStyle(0x228B22, 1);
        leaves.fillCircle(treeX + 6, treeY - 6, 20);
        leaves.fillCircle(treeX - 7, treeY, 16);
        leaves.fillCircle(treeX + 19, treeY, 16);
        leaves.fillStyle(0x32CD32, 0.5);
        leaves.fillCircle(treeX + 6, treeY - 2, 12);
        leaves.setScrollFactor(0).setDepth(5008);
        elements.push(leaves);
        
        scene.tweens.add({
            targets: [trunk, leaves],
            x: `+=${2}`,
            duration: 2000 + i * 400,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
    
    // Trees (right)
    for(let i = 0; i < 2; i++) {
        const treeX = 900 + i * 50;
        const treeY = 475 + i * 12;
        
        const trunk = scene.add.graphics();
        trunk.fillStyle(0x654321, 1);
        trunk.fillRect(treeX, treeY, 12, 40);
        trunk.setScrollFactor(0).setDepth(5007);
        elements.push(trunk);
        
        const leaves = scene.add.graphics();
        leaves.fillStyle(0x228B22, 1);
        leaves.fillCircle(treeX + 6, treeY - 6, 20);
        leaves.fillCircle(treeX - 7, treeY, 16);
        leaves.fillCircle(treeX + 19, treeY, 16);
        leaves.fillStyle(0x32CD32, 0.5);
        leaves.fillCircle(treeX + 6, treeY - 2, 12);
        leaves.setScrollFactor(0).setDepth(5008);
        elements.push(leaves);
        
        scene.tweens.add({
            targets: [trunk, leaves],
            x: `-=${2}`,
            duration: 2000 + i * 400,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
    
    // Login panel with glassmorphism
    const panel = scene.add.graphics();
    panel.fillStyle(0xffffff, 0.9);
    panel.fillRoundedRect(262, 180, 500, 360, 25);
    panel.lineStyle(3, 0xffffff, 0.5);
    panel.strokeRoundedRect(262, 180, 500, 360, 25);
    panel.lineStyle(8, 0x3498db, 1);
    panel.strokeRoundedRect(265, 183, 494, 354, 23);
    panel.setScrollFactor(0).setDepth(5010);
    elements.push(panel);
    
    // Header
    const header = scene.add.graphics();
    header.fillGradientStyle(0x3498db, 0x2980b9, 0x2980b9, 0x3498db, 1);
    header.fillRoundedRect(262, 180, 500, 75, 25);
    header.fillRect(262, 235, 500, 20);
    header.setScrollFactor(0).setDepth(5011);
    elements.push(header);
    
    // Title with glow
    const titleGlow = scene.add.text(512, 218, 'SCHEDULO', {
        fontSize: '50px',
        fontFamily: 'Arial Black',
        color: '#FFD700',
        stroke: '#FFA500',
        strokeThickness: 7
    }).setOrigin(0.5).setScrollFactor(0).setDepth(5012).setAlpha(0.3);
    elements.push(titleGlow);
    
    scene.tweens.add({
        targets: titleGlow,
        scale: { from: 1, to: 1.04 },
        alpha: { from: 0.3, to: 0.5 },
        duration: 1400,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });
    
    const title = scene.add.text(512, 218, 'SCHEDULO', {
        fontSize: '50px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#2c3e50',
        strokeThickness: 6
    }).setOrigin(0.5).setScrollFactor(0).setDepth(5013);
    elements.push(title);
    
    // Subtitle
    const subtitle = scene.add.text(512, 280, '🎓 Master Operating Systems', {
        fontSize: '20px',
        fontFamily: 'Arial Black',
        color: '#34495e'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(5013);
    elements.push(subtitle);
    
    const tagline = scene.add.text(512, 315, 'Interactive • Educational • Fun', {
        fontSize: '15px',
        fontFamily: 'Arial',
        color: '#7f8c8d'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(5013);
    elements.push(tagline);
    
    // Name label
    const nameLabel = scene.add.text(512, 365, 'Enter Your Name:', {
        fontSize: '20px',
        fontFamily: 'Arial Black',
        color: '#2c3e50'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(5013);
    elements.push(nameLabel);
    
    // Create HTML input element with better styling
    const inputBox = document.createElement('input');
    inputBox.type = 'text';
    inputBox.placeholder = 'Type your name here...';
    inputBox.maxLength = 20;
    inputBox.style.position = 'absolute';
    inputBox.style.left = '50%';
    inputBox.style.top = '50%';
    inputBox.style.transform = 'translate(-50%, -50%) translateY(65px)';
    inputBox.style.width = '380px';
    inputBox.style.height = '55px';
    inputBox.style.fontSize = '24px';
    inputBox.style.fontFamily = 'Arial, sans-serif';
    inputBox.style.textAlign = 'center';
    inputBox.style.border = '4px solid #3498db';
    inputBox.style.borderRadius = '12px';
    inputBox.style.padding = '10px 15px';
    inputBox.style.outline = 'none';
    inputBox.style.zIndex = '10000';
    inputBox.style.backgroundColor = '#ffffff';
    inputBox.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1), inset 0 1px 3px rgba(0,0,0,0.1)';
    inputBox.style.transition = 'all 0.3s ease';
    inputBox.style.color = '#2c3e50';
    inputBox.style.fontWeight = '500';
    
    // Pre-fill if name exists
    if(gameData.playerName) {
        inputBox.value = gameData.playerName;
    }
    
    document.body.appendChild(inputBox);
    inputBox.focus();
    
    // Error message (hidden initially)
    const errorMsg = scene.add.text(512, 510, '', {
        fontSize: '16px',
        fontFamily: 'Arial',
        color: '#e74c3c',
        fontStyle: 'bold'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(5005).setVisible(false);
    elements.push(errorMsg);
    
    // Add focus/blur effects (after errorMsg is created)
    inputBox.addEventListener('focus', () => {
        inputBox.style.borderColor = '#2980b9';
        inputBox.style.boxShadow = '0 6px 12px rgba(52, 152, 219, 0.3), inset 0 1px 3px rgba(0,0,0,0.1)';
        inputBox.style.transform = 'translate(-50%, -50%) translateY(75px) scale(1.02)';
        errorMsg.setVisible(false);
    });
    
    inputBox.addEventListener('blur', () => {
        inputBox.style.borderColor = '#3498db';
        inputBox.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1), inset 0 1px 3px rgba(0,0,0,0.1)';
        inputBox.style.transform = 'translate(-50%, -50%) translateY(75px) scale(1)';
    });
    
    // Start button
    const startBtn = scene.add.graphics();
    startBtn.fillStyle(0x27ae60, 1);
    startBtn.fillRoundedRect(337, 535, 350, 55, 15);
    startBtn.lineStyle(6, 0x000000, 1);
    startBtn.strokeRoundedRect(337, 535, 350, 55, 15);
    startBtn.fillStyle(0x2ecc71, 1);
    startBtn.fillRoundedRect(342, 540, 340, 18, 12);
    startBtn.setInteractive(new Phaser.Geom.Rectangle(337, 535, 350, 55), Phaser.Geom.Rectangle.Contains);
    
    const handleStart = () => {
        const name = inputBox.value.trim();
        if(name.length === 0) {
            errorMsg.setText('Please enter your name!');
            errorMsg.setVisible(true);
            inputBox.style.borderColor = '#e74c3c';
            return;
        }
        
        if(name.length < 2) {
            errorMsg.setText('Name must be at least 2 characters!');
            errorMsg.setVisible(true);
            inputBox.style.borderColor = '#e74c3c';
            return;
        }
        
        // Save name
        gameData.playerName = name;
        saveGame();
        
        // Update HUD name if it exists
        if(nameText) {
            nameText.setText(gameData.playerName.substring(0, 2).toUpperCase());
        }
        
        // Remove input
        document.body.removeChild(inputBox);
        
        // Play sound and destroy login screen
        scene.sound.play('powerup');
        elements.forEach(e => e.destroy());
        
        // CRITICAL: Small delay before enabling navigation
        // This prevents any key press from triggering immediately
        scene.time.delayedCall(500, () => {
            inUI = false;
        });
        
        // Go directly to game (no welcome screen)
        // Game is already built, just remove login overlay
    };
    
    // Add Enter key support for input box
    inputBox.addEventListener('keydown', (e) => {
        if(e.key === 'Enter') {
            handleStart();
        }
    });
    
    startBtn.on('pointerdown', handleStart);
    
    startBtn.on('pointerover', () => {
        startBtn.clear();
        startBtn.fillStyle(0x2ecc71, 1);
        startBtn.fillRoundedRect(337, 535, 350, 55, 15);
        startBtn.lineStyle(6, 0x000000, 1);
        startBtn.strokeRoundedRect(337, 535, 350, 55, 15);
        startBtn.fillStyle(0x52e880, 1);
        startBtn.fillRoundedRect(342, 540, 340, 18, 12);
        btnText.setScale(1.08);
    });
    
    startBtn.on('pointerout', () => {
        startBtn.clear();
        startBtn.fillStyle(0x27ae60, 1);
        startBtn.fillRoundedRect(337, 535, 350, 55, 15);
        startBtn.lineStyle(6, 0x000000, 1);
        startBtn.strokeRoundedRect(337, 535, 350, 55, 15);
        startBtn.fillStyle(0x2ecc71, 1);
        startBtn.fillRoundedRect(342, 540, 340, 18, 12);
        btnText.setScale(1);
    });
    
    startBtn.setScrollFactor(0).setDepth(5013);
    elements.push(startBtn);
    
    const btnText = scene.add.text(512, 562, '🚀 START ADVENTURE', {
        fontSize: '26px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(5014);
    elements.push(btnText);
    
    // Enter key handler
    inputBox.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            handleStart();
        }
    });
}