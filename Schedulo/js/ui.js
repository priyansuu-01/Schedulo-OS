function createUI(scene) {
    // User profile button - circular avatar
    const profileBg = scene.add.graphics();
    profileBg.fillStyle(0x3498db, 1);
    profileBg.fillCircle(55, 55, 40);
    profileBg.lineStyle(5, 0xf39c12, 1);
    profileBg.strokeCircle(55, 55, 40);
    profileBg.setScrollFactor(0).setDepth(10000);
    
    // User initials or icon
    const userName = gameData.playerName || 'User';
    const initials = userName.substring(0, 2).toUpperCase();
    const userIcon = scene.add.text(55, 55, initials, {
        fontSize: '24px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(10001);
    
    // Make profile clickable
    profileBg.setInteractive(new Phaser.Geom.Circle(55, 55, 40), Phaser.Geom.Circle.Contains);
    profileBg.on('pointerdown', () => {
        scene.sound.play('coin');
        openProfileMenu(scene);
    });
    profileBg.on('pointerover', () => profileBg.setAlpha(0.9));
    profileBg.on('pointerout', () => profileBg.setAlpha(1));
    
    // Score badge (small circle on top-right of avatar)
    const scoreBadge = scene.add.graphics();
    scoreBadge.fillStyle(0xe74c3c, 1);
    scoreBadge.fillCircle(85, 30, 20);
    scoreBadge.lineStyle(3, 0xffffff, 1);
    scoreBadge.strokeCircle(85, 30, 20);
    scoreBadge.setScrollFactor(0).setDepth(10002);
    
    starText = scene.add.text(85, 30, `${gameData.stars}`, {
        fontSize: '16px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(10003);
    
    // Store nameText as userIcon for updates
    nameText = userIcon;
}

function openProfileMenu(scene) {
    inUI = true;
    const menuElements = [];
    
    // Dark overlay
    const overlay = scene.add.graphics();
    overlay.fillStyle(0x000000, 0.75);
    overlay.fillRect(0, 0, 1024, 768);
    overlay.setScrollFactor(0).setDepth(15000);
    overlay.setInteractive(new Phaser.Geom.Rectangle(0, 0, 1024, 768), Phaser.Geom.Rectangle.Contains);
    overlay.on('pointerdown', () => {
        menuElements.forEach(e => e.destroy());
        inUI = false;
    });
    menuElements.push(overlay);
    
    // Profile panel
    const panel = scene.add.graphics();
    panel.fillStyle(0xffffff, 0.98);
    panel.fillRoundedRect(312, 180, 400, 400, 20);
    panel.lineStyle(6, 0x3498db, 1);
    panel.strokeRoundedRect(312, 180, 400, 400, 20);
    panel.lineStyle(3, 0xffffff, 0.6);
    panel.strokeRoundedRect(316, 184, 392, 392, 18);
    panel.setScrollFactor(0).setDepth(15001);
    menuElements.push(panel);
    
    // Header
    const headerBg = scene.add.graphics();
    headerBg.fillGradientStyle(0x3498db, 0x2980b9, 0x2980b9, 0x3498db, 1);
    headerBg.fillRoundedRect(312, 180, 400, 70, 20);
    headerBg.fillRect(312, 230, 400, 20);
    headerBg.setScrollFactor(0).setDepth(15002);
    menuElements.push(headerBg);
    
    // Title
    menuElements.push(scene.add.text(512, 215, '👤 User Profile', {
        fontSize: '28px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#2c3e50',
        strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(15003));
    
    // Large avatar circle
    const avatarBg = scene.add.graphics();
    avatarBg.fillStyle(0x3498db, 1);
    avatarBg.fillCircle(512, 310, 50);
    avatarBg.lineStyle(5, 0xf39c12, 1);
    avatarBg.strokeCircle(512, 310, 50);
    avatarBg.setScrollFactor(0).setDepth(15002);
    menuElements.push(avatarBg);
    
    const initials = gameData.playerName.substring(0, 2).toUpperCase();
    menuElements.push(scene.add.text(512, 310, initials, {
        fontSize: '32px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(15003));
    
    // Username
    menuElements.push(scene.add.text(512, 380, gameData.playerName, {
        fontSize: '24px',
        fontFamily: 'Arial Black',
        color: '#2c3e50'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(15002));
    
    // Score display
    menuElements.push(scene.add.text(512, 420, `⭐ Completed Challenges: ${gameData.stars}`, {
        fontSize: '18px',
        fontFamily: 'Arial',
        color: '#f39c12',
        fontStyle: 'bold'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(15002));
    
    // Change name button
    const changeBtn = scene.add.graphics();
    changeBtn.fillStyle(0x27ae60, 1);
    changeBtn.fillRoundedRect(362, 460, 300, 50, 12);
    changeBtn.lineStyle(4, 0x229954, 1);
    changeBtn.strokeRoundedRect(362, 460, 300, 50, 12);
    changeBtn.setInteractive(new Phaser.Geom.Rectangle(362, 460, 300, 50), Phaser.Geom.Rectangle.Contains);
    changeBtn.on('pointerdown', () => {
        menuElements.forEach(e => e.destroy());
        showLogin(scene);
    });
    changeBtn.on('pointerover', () => {
        changeBtn.clear();
        changeBtn.fillStyle(0x2ecc71, 1);
        changeBtn.fillRoundedRect(362, 460, 300, 50, 12);
        changeBtn.lineStyle(4, 0x229954, 1);
        changeBtn.strokeRoundedRect(362, 460, 300, 50, 12);
    });
    changeBtn.on('pointerout', () => {
        changeBtn.clear();
        changeBtn.fillStyle(0x27ae60, 1);
        changeBtn.fillRoundedRect(362, 460, 300, 50, 12);
        changeBtn.lineStyle(4, 0x229954, 1);
        changeBtn.strokeRoundedRect(362, 460, 300, 50, 12);
    });
    changeBtn.setScrollFactor(0).setDepth(15001);
    menuElements.push(changeBtn);
    
    menuElements.push(scene.add.text(512, 485, '✏️ Change Name', {
        fontSize: '18px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(15003));
    
    // Close button
    const closeBtn = scene.add.graphics();
    closeBtn.fillStyle(0xe74c3c, 1);
    closeBtn.fillRoundedRect(362, 520, 300, 50, 12);
    closeBtn.lineStyle(4, 0xc0392b, 1);
    closeBtn.strokeRoundedRect(362, 520, 300, 50, 12);
    closeBtn.setInteractive(new Phaser.Geom.Rectangle(362, 520, 300, 50), Phaser.Geom.Rectangle.Contains);
    closeBtn.on('pointerdown', () => {
        scene.sound.play('pipe');
        menuElements.forEach(e => e.destroy());
        inUI = false;
    });
    closeBtn.on('pointerover', () => {
        closeBtn.clear();
        closeBtn.fillStyle(0xec7063, 1);
        closeBtn.fillRoundedRect(362, 520, 300, 50, 12);
        closeBtn.lineStyle(4, 0xc0392b, 1);
        closeBtn.strokeRoundedRect(362, 520, 300, 50, 12);
    });
    closeBtn.on('pointerout', () => {
        closeBtn.clear();
        closeBtn.fillStyle(0xe74c3c, 1);
        closeBtn.fillRoundedRect(362, 520, 300, 50, 12);
        closeBtn.lineStyle(4, 0xc0392b, 1);
        closeBtn.strokeRoundedRect(362, 520, 300, 50, 12);
    });
    closeBtn.setScrollFactor(0).setDepth(15001);
    menuElements.push(closeBtn);
    
    menuElements.push(scene.add.text(512, 545, '✖ Close', {
        fontSize: '18px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(15003));
}