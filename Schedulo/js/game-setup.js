const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 768,
    parent: 'game-container',
    backgroundColor: '#5c94fc',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1024,
        height: 768
    },
    physics: { 
        default: 'arcade', 
        arcade: { 
            gravity: { y: 0 },
            debug: false
        } 
    },
    scene: {
        preload: function() {
            // Empty preload - assets created in create
        },
        create: createGame,
        update: updateGame
    }
};

const game = new Phaser.Game(config);

function createGame() {
    const scene = this;
    createAssets(scene);
    buildWorld(scene);
    
    // NO CHARACTER - removed!
    
    // Create 3 BEAUTIFUL selection boxes that blend with scenic background
    let selectedBox = 0; // 0=CPU, 1=Process, 2=Memory
    
    const boxes = [];
    const boxData = [
        {
            x: 220,
            y: 240,
            title: 'CPU SCHEDULING',
            desc: 'Learn scheduling algorithms\nFCFS • SJF • Priority • Round Robin',
            color: 0xd35400,
            lightColor: 0xffeaa7,
            icon: '⚙️'
        },
        {
            x: 804,
            y: 240,
            title: 'PROCESS STATES',
            desc: 'Understand process lifecycle\nNew • Ready • Running • Waiting',
            color: 0x8e44ad,
            lightColor: 0xe8daef,
            icon: '🔄'
        },
        {
            x: 512,
            y: 530,
            title: 'MEMORY MANAGEMENT',
            desc: 'Master memory algorithms\nFIFO • LRU • Optimal • Paging',
            color: 0x7f8c8d,
            lightColor: 0xd6dbdf,
            icon: '💾'
        }
    ];
    
    boxData.forEach((data, index) => {
        const container = scene.add.container(data.x, data.y);
        container.setDepth(20);
        
        // Soft shadow for depth
        const shadow = scene.add.graphics();
        shadow.fillStyle(0x000000, 0.15);
        shadow.fillRoundedRect(-135, -140, 280, 290, 16);
        shadow.setAlpha(0.3);
        container.add(shadow);
        
        // Main box with gradient-like effect
        const box = scene.add.graphics();
        // Lighter top gradient effect
        box.fillStyle(0xffffff, 0.98);
        box.fillRoundedRect(-140, -145, 280, 145, 16);
        // Slightly darker bottom
        box.fillStyle(0xffffff, 0.95);
        box.fillRoundedRect(-140, 0, 280, 145, 16);
        // Outer colored border
        box.lineStyle(4, data.color, 1);
        box.strokeRoundedRect(-140, -145, 280, 290, 16);
        // Inner subtle highlight
        box.lineStyle(2, 0xffffff, 0.8);
        box.strokeRoundedRect(-138, -143, 276, 286, 15);
        container.add(box);
        
        // Icon background with light color
        const iconBg = scene.add.graphics();
        iconBg.fillStyle(data.lightColor, 0.35);
        iconBg.fillRoundedRect(-125, -130, 250, 115, 14);
        container.add(iconBg);
        
        // Large clean icon
        const icon = scene.add.text(0, -72, data.icon, {
            fontSize: '54px',
            align: 'center'
        }).setOrigin(0.5);
        container.add(icon);
        
        // Subtle divider line
        const divider = scene.add.graphics();
        divider.lineStyle(2, data.color, 0.2);
        divider.lineBetween(-120, -10, 120, -10);
        container.add(divider);
        
        // Title with subtle shadow
        const titleShadow = scene.add.text(1, 26, data.title, {
            fontSize: '19px',
            fontFamily: 'Arial Black',
            color: '#000000',
            align: 'center',
            wordWrap: { width: 250 }
        }).setOrigin(0.5).setAlpha(0.1);
        container.add(titleShadow);
        
        const title = scene.add.text(0, 25, data.title, {
            fontSize: '19px',
            fontFamily: 'Arial Black',
            color: '#2c3e50',
            align: 'center',
            wordWrap: { width: 250 }
        }).setOrigin(0.5);
        container.add(title);
        
        // Description with better readability
        const desc = scene.add.text(0, 85, data.desc, {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#5a6c7d',
            align: 'center',
            wordWrap: { width: 250 },
            lineSpacing: 6
        }).setOrigin(0.5);
        container.add(desc);
        
        // Selection indicator - glowing multi-layer border
        const indicator = scene.add.graphics();
        // Outer glow
        indicator.lineStyle(8, 0xf39c12, 0.3);
        indicator.strokeRoundedRect(-148, -153, 296, 306, 18);
        // Mid glow
        indicator.lineStyle(5, 0xf39c12, 0.7);
        indicator.strokeRoundedRect(-145, -150, 290, 300, 17);
        // Inner bright line
        indicator.lineStyle(3, 0xffd700, 1);
        indicator.strokeRoundedRect(-142, -147, 284, 294, 16);
        indicator.setAlpha(0);
        container.add(indicator);
        
        boxes.push({ container, indicator, data });
    });
    
    // Highlight selected box
    function updateSelection() {
        boxes.forEach((box, index) => {
            if(index === selectedBox) {
                box.indicator.setAlpha(1);
                scene.tweens.add({
                    targets: box.container,
                    scaleX: 1.05,
                    scaleY: 1.05,
                    duration: 200,
                    ease: 'Back.easeOut'
                });
            } else {
                box.indicator.setAlpha(0);
                scene.tweens.add({
                    targets: box.container,
                    scaleX: 1,
                    scaleY: 1,
                    duration: 200
                });
            }
        });
    }
    
    // Initial selection
    updateSelection();
    
    // Keyboard navigation
    cursors = scene.input.keyboard.createCursorKeys();
    keyE = scene.input.keyboard.addKey('E');
    
    let leftPressed = false;
    let rightPressed = false;
    
    // Navigation instruction at bottom
    const navText = scene.add.text(512, 705, '◀ / ▶ Navigate     ENTER / E Open', {
        fontSize: '22px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 6,
        backgroundColor: '#00000099',
        padding: { x: 25, y: 12 }
    }).setOrigin(0.5).setDepth(100);
    
    // Hint text below navigation
    scene.add.text(512, 745, 'Explore the OS World!', {
        fontSize: '18px',
        fontFamily: 'Arial',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setOrigin(0.5).setDepth(100);
    
    // Update function for navigation
    scene.events.on('update', () => {
        // CRITICAL: Don't allow navigation during login!
        if(inUI) return;
        
        // Left arrow
        if(cursors.left.isDown && !leftPressed) {
            leftPressed = true;
            selectedBox = (selectedBox - 1 + 3) % 3;
            updateSelection();
            scene.sound.play('coin');
        }
        if(cursors.left.isUp) {
            leftPressed = false;
        }
        
        // Right arrow
        if(cursors.right.isDown && !rightPressed) {
            rightPressed = true;
            selectedBox = (selectedBox + 1) % 3;
            updateSelection();
            scene.sound.play('coin');
        }
        if(cursors.right.isUp) {
            rightPressed = false;
        }
        
        // Enter or E to select - ONLY when NOT in UI
        if(Phaser.Input.Keyboard.JustDown(keyE) || Phaser.Input.Keyboard.JustDown(scene.input.keyboard.addKey('ENTER'))) {
            scene.sound.play('powerup');
            
            if(selectedBox === 0) {
                openScheduling(scene);
            } else if(selectedBox === 1) {
                openProcessStates(scene);
            } else if(selectedBox === 2) {
                openMemory(scene);
            }
        }
    });
    
    createUI(scene);
    createSounds(scene);
    
    // Go directly to game after login (no welcome screen)
    scene.time.delayedCall(100, () => showLogin(scene));
}

function updateGame() {
    // No character movement - keyboard navigation handled in createGame
    // This function is called by Phaser but does nothing now
}