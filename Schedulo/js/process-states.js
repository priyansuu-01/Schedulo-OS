function openProcessStates(scene) {
    inUI = true;
    // No player to hide
    simulatorOverlay = { elements: [] };
    const elements = simulatorOverlay.elements;
    
    const overlay = scene.add.graphics();
    overlay.fillStyle(0x000000, 0.85);
    overlay.fillRect(0, 0, 1024, 768);
    overlay.setScrollFactor(0).setDepth(1000);
    elements.push(overlay);
    
    // Title panel
    const titleBg = scene.add.graphics();
    titleBg.fillStyle(0x9b59b6, 1);
    titleBg.fillRoundedRect(50, 30, 924, 70, 15);
    titleBg.lineStyle(4, 0x8e44ad, 1);
    titleBg.strokeRoundedRect(50, 30, 924, 70, 15);
    titleBg.setScrollFactor(0).setDepth(1001);
    elements.push(titleBg);
    
    const title = scene.add.text(512, 65, 'PROCESS STATE DIAGRAM', {
        fontSize: '42px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002);
    elements.push(title);
    
    // Main diagram area
    const diagramBg = scene.add.graphics();
    diagramBg.fillStyle(0xffffff, 1);
    diagramBg.fillRoundedRect(80, 130, 864, 500, 15);
    diagramBg.lineStyle(4, 0x9b59b6, 1);
    diagramBg.strokeRoundedRect(80, 130, 864, 500, 15);
    diagramBg.setScrollFactor(0).setDepth(1001);
    elements.push(diagramBg);
    
    // Process states
    const states = [
        {name: 'NEW', x: 200, y: 220, color: 0x3498db, 
         desc: 'NEW: Process is being created and loaded into memory'},
        {name: 'READY', x: 450, y: 220, color: 0x27ae60, 
         desc: 'READY: Process is ready, waiting to be assigned CPU time'},
        {name: 'RUNNING', x: 700, y: 220, color: 0xf39c12, 
         desc: 'RUNNING: Process is currently executing on the CPU'},
        {name: 'WAITING', x: 700, y: 420, color: 0xe74c3c, 
         desc: 'WAITING: Process is waiting for I/O or event to complete'},
        {name: 'TERM', x: 430, y: 420, color: 0x95a5a6, 
         desc: 'TERMINATED: Process has completed execution and is being removed'}
    ];
    
    // Prepare arrow drawing functions (will be called dynamically)
    const arrowGraphics = [];
    const labelTexts = [];
    
    // Arrow label data (with fixed Preempt position)
    const arrowLabels = [
        {text: 'Admit', x: 325, y: 200},
        {text: 'Dispatch', x: 575, y: 200},
        {text: 'Preempt', x: 575, y: 165},  // Fixed: moved down from 140
        {text: 'I/O Wait', x: 720, y: 320},
        {text: 'I/O Complete', x: 575, y: 470},
        {text: 'Exit', x: 590, y: 330}
    ];
    
    // Create arrow label texts (hidden initially)
    arrowLabels.forEach(lbl => {
        const txt = scene.add.text(lbl.x, lbl.y, lbl.text, {
            fontSize: '14px',
            fontFamily: 'Arial',
            color: '#2c3e50',
            fontStyle: 'bold',
            backgroundColor: '#ffffff',
            padding: {x: 4, y: 2}
        }).setOrigin(0.5).setScrollFactor(0).setDepth(1003).setVisible(false);
        labelTexts.push(txt);
        elements.push(txt);
    });
    
    // Function to draw specific arrow with animation
    function showArrow(step) {
        // Hide previous arrow if exists
        if(arrowGraphics[step]) {
            arrowGraphics[step].clear();
        }
        
        const arrow = scene.add.graphics();
        arrow.setScrollFactor(0).setDepth(1002);
        arrow.setAlpha(0);
        
        // Draw the arrow path - clean and simple
        arrow.lineStyle(4, 0xf39c12, 1);  // Orange for active arrow
        arrow.fillStyle(0xf39c12, 1);
        
        switch(step) {
            case 0: // Admit: NEW -> READY
                arrow.lineBetween(250, 220, 400, 220);
                arrow.fillTriangle(400, 215, 400, 225, 410, 220);
                labelTexts[0].setVisible(true).setAlpha(0);
                scene.tweens.add({
                    targets: labelTexts[0],
                    alpha: 1,
                    duration: 400,
                    delay: 200,
                    ease: 'Cubic.easeOut'
                });
                break;
            case 1: // Dispatch: READY -> RUNNING
                arrow.lineBetween(500, 220, 650, 220);
                arrow.fillTriangle(650, 215, 650, 225, 660, 220);
                labelTexts[1].setVisible(true).setAlpha(0);
                scene.tweens.add({
                    targets: labelTexts[1],
                    alpha: 1,
                    duration: 400,
                    delay: 200,
                    ease: 'Cubic.easeOut'
                });
                break;
            case 2: // Preempt: RUNNING -> READY (curved)
                const curve1 = new Phaser.Curves.QuadraticBezier(
                    new Phaser.Math.Vector2(675, 200),
                    new Phaser.Math.Vector2(575, 150),
                    new Phaser.Math.Vector2(475, 200)
                );
                curve1.draw(arrow, 32);
                arrow.fillTriangle(470, 195, 480, 205, 475, 200);
                labelTexts[2].setVisible(true).setAlpha(0);
                scene.tweens.add({
                    targets: labelTexts[2],
                    alpha: 1,
                    duration: 400,
                    delay: 200,
                    ease: 'Cubic.easeOut'
                });
                break;
            case 3: // I/O Wait: RUNNING -> WAITING
                arrow.lineBetween(700, 270, 700, 370);
                arrow.fillTriangle(695, 370, 705, 370, 700, 380);
                labelTexts[3].setVisible(true).setAlpha(0);
                scene.tweens.add({
                    targets: labelTexts[3],
                    alpha: 1,
                    duration: 400,
                    delay: 200,
                    ease: 'Cubic.easeOut'
                });
                break;
            case 4: // I/O Complete: WAITING -> READY (curved)
                const curve2 = new Phaser.Curves.QuadraticBezier(
                    new Phaser.Math.Vector2(675, 440),
                    new Phaser.Math.Vector2(575, 480),
                    new Phaser.Math.Vector2(475, 440)
                );
                curve2.draw(arrow, 32);
                arrow.fillTriangle(475, 435, 475, 445, 465, 440);
                labelTexts[4].setVisible(true).setAlpha(0);
                scene.tweens.add({
                    targets: labelTexts[4],
                    alpha: 1,
                    duration: 400,
                    delay: 200,
                    ease: 'Cubic.easeOut'
                });
                break;
            case 5: // Exit: RUNNING -> TERMINATED
                arrow.lineBetween(675, 240, 480, 400);
                arrow.fillTriangle(480, 395, 475, 405, 485, 400);
                labelTexts[5].setVisible(true).setAlpha(0);
                scene.tweens.add({
                    targets: labelTexts[5],
                    alpha: 1,
                    duration: 400,
                    delay: 200,
                    ease: 'Cubic.easeOut'
                });
                break;
        }
        
        // Simple fade in only - no pulse, no scale, no movement
        scene.tweens.add({
            targets: arrow,
            alpha: 1,
            duration: 400,
            ease: 'Cubic.easeOut'
        });
        
        arrowGraphics[step] = arrow;
        elements.push(arrow);
    }
    
    function clearAllArrows() {
        arrowGraphics.forEach(a => { if(a) a.clear(); });
        labelTexts.forEach(t => t.setVisible(false));
    }
    
    // State boxes with highlighting capability
    const stateBoxes = [];
    const stateGlows = [];
    
    states.forEach((state, idx) => {
        // Glow effect (hidden initially)
        const glow = scene.add.graphics();
        glow.setScrollFactor(0).setDepth(1001).setVisible(false);
        stateGlows.push(glow);
        elements.push(glow);
        
        // Main box
        const box = scene.add.graphics();
        box.fillStyle(state.color, 0.8);
        box.fillRoundedRect(state.x - 60, state.y - 30, 120, 60, 10);
        box.lineStyle(4, 0x000000, 1);
        box.strokeRoundedRect(state.x - 60, state.y - 30, 120, 60, 10);
        box.setScrollFactor(0).setDepth(1002);
        stateBoxes.push(box);
        elements.push(box);
        
        const stateName = scene.add.text(state.x, state.y, state.name, {
            fontSize: '18px',
            fontFamily: 'Arial Black',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5).setScrollFactor(0).setDepth(1003);
        elements.push(stateName);
    });
    
    // Description box at bottom
    const descBg = scene.add.graphics();
    descBg.fillStyle(0xecf0f1, 1);
    descBg.fillRoundedRect(100, 595, 824, 70, 10);
    descBg.lineStyle(3, 0x9b59b6, 1);
    descBg.strokeRoundedRect(100, 595, 824, 70, 10);
    descBg.setScrollFactor(0).setDepth(1001);
    elements.push(descBg);
    
    // Progress bar background
    const progressBg = scene.add.graphics();
    progressBg.fillStyle(0xbdc3c7, 1);
    progressBg.fillRoundedRect(110, 602, 804, 8, 4);
    progressBg.setScrollFactor(0).setDepth(1002);
    elements.push(progressBg);
    
    // Progress bar fill
    const progressBar = scene.add.graphics();
    progressBar.setScrollFactor(0).setDepth(1003);
    elements.push(progressBar);
    
    function updateProgressBar(currentStep) {
        if(currentStep < 0) {
            progressBar.clear();
            return;
        }
        const progress = ((currentStep + 1) / 6) * 804;
        progressBar.clear();
        progressBar.fillGradientStyle(0x3498db, 0x9b59b6, 0x9b59b6, 0x3498db, 1);
        progressBar.fillRoundedRect(110, 602, progress, 8, 4);
    }
    
    let descText = scene.add.text(512, 640, 'Click START to learn about process state transitions step by step', {
        fontSize: '14px',
        fontFamily: 'Arial',
        color: '#2c3e50',
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: 780 },
        backgroundColor: '#ffffff',
        padding: { x: 15, y: 10 }
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1010);
    elements.push(descText);
    
    // Function to highlight states involved in current step
    function highlightStates(step) {
        // Clear all previous glows and tweens
        stateGlows.forEach(g => { 
            scene.tweens.killTweensOf(g);
            g.clear(); 
            g.setVisible(false); 
        });
        
        // Define which states glow for each step
        const stateMapping = [
            [0, 1],    // Step 0: NEW -> READY
            [1, 2],    // Step 1: READY -> RUNNING
            [2, 1],    // Step 2: RUNNING -> READY (preempt)
            [2, 3],    // Step 3: RUNNING -> WAITING
            [3, 1],    // Step 4: WAITING -> READY
            [2, 4]     // Step 5: RUNNING -> TERMINATED
        ];
        
        if(step >= 0 && step < stateMapping.length) {
            stateMapping[step].forEach((stateIdx, i) => {
                const state = states[stateIdx];
                const glow = stateGlows[stateIdx];
                
                // Simple clean glow - no scaling, just smooth appearance
                glow.clear();
                glow.lineStyle(8, 0xffeb3b, 0.7); // Bright yellow, higher opacity
                glow.strokeRoundedRect(state.x - 65, state.y - 35, 130, 70, 12);
                glow.setVisible(true);
                glow.setAlpha(0);
                
                // Simple fade in only - no pulse, no scale, no movement
                scene.tweens.add({
                    targets: glow,
                    alpha: 0.7,
                    duration: 400,
                    delay: i * 100,
                    ease: 'Cubic.easeOut'
                });
            });
        }
    }
    
    // Tutorial flow
    let step = -1;
    const steps = [
        'ADMIT: OS creates the process and loads it into memory, marking it as READY',
        'DISPATCH: CPU scheduler assigns CPU time to this process. It starts RUNNING',
        'PREEMPT: Time slice expired or higher priority process arrived. Back to READY',
        'I/O WAIT: Process needs to read/write file or wait for input. Goes to WAITING',
        'I/O COMPLETE: I/O operation finished. Process is READY to run again',
        'EXIT: Process completed execution successfully. Becomes TERMINATED'
    ];
    
    // Add step counter
    const stepCounter = scene.add.text(850, 605, '', {
        fontSize: '16px',
        fontFamily: 'Arial Black',
        color: '#9b59b6',
        backgroundColor: '#ecf0f1',
        padding: { x: 10, y: 5 }
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002).setVisible(false);
    elements.push(stepCounter);
    
    // Function to update description with animation
    function updateDescription(text, showCounter = true) {
        scene.tweens.add({
            targets: descText,
            alpha: 0,
            duration: 200,
            onComplete: () => {
                descText.setText(text);
                scene.tweens.add({
                    targets: descText,
                    alpha: 1,
                    duration: 300,
                    ease: 'Cubic.easeOut'
                });
            }
        });
        
        if(showCounter) {
            stepCounter.setText(`Step ${step + 1} of 6`);
            stepCounter.setVisible(true);
            scene.tweens.add({
                targets: stepCounter,
                scale: { from: 1.2, to: 1 },
                duration: 300,
                ease: 'Back.easeOut'
            });
            updateProgressBar(step);
        } else {
            stepCounter.setVisible(false);
            if(step < 0) updateProgressBar(-1);
        }
    }
    
    // Control buttons - START, NEXT, RESTART, CLOSE
    const startBtn = scene.add.graphics();
    startBtn.fillStyle(0x27ae60, 1);
    startBtn.fillRoundedRect(250, 690, 110, 45, 10);
    startBtn.lineStyle(3, 0x229954, 1);
    startBtn.strokeRoundedRect(250, 690, 110, 45, 10);
    startBtn.setInteractive(new Phaser.Geom.Rectangle(250, 690, 110, 45), Phaser.Geom.Rectangle.Contains);
    startBtn.on('pointerdown', () => {
        scene.sound.play('coin');
        step = 0;
        updateDescription(steps[step]);
        showArrow(step);
        highlightStates(step);
    });
    startBtn.on('pointerover', () => {
        startBtn.clear();
        startBtn.fillStyle(0x2ecc71, 1);
        startBtn.fillRoundedRect(250, 690, 110, 45, 10);
        startBtn.lineStyle(3, 0x27ae60, 1);
        startBtn.strokeRoundedRect(250, 690, 110, 45, 10);
    });
    startBtn.on('pointerout', () => {
        startBtn.clear();
        startBtn.fillStyle(0x27ae60, 1);
        startBtn.fillRoundedRect(250, 690, 110, 45, 10);
        startBtn.lineStyle(3, 0x229954, 1);
        startBtn.strokeRoundedRect(250, 690, 110, 45, 10);
    });
    startBtn.setScrollFactor(0).setDepth(1001);
    elements.push(startBtn);
    elements.push(scene.add.text(305, 712, 'START', {
        fontSize: '17px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002));
    
    // NEXT button
    const nextBtn = scene.add.graphics();
    nextBtn.fillStyle(0x3498db, 1);
    nextBtn.fillRoundedRect(380, 690, 110, 45, 10);
    nextBtn.lineStyle(3, 0x2980b9, 1);
    nextBtn.strokeRoundedRect(380, 690, 110, 45, 10);
    nextBtn.setInteractive(new Phaser.Geom.Rectangle(380, 690, 110, 45), Phaser.Geom.Rectangle.Contains);
    nextBtn.on('pointerdown', () => {
        if(step >= 0 && step < steps.length - 1) {
            scene.sound.play('coin');
            step++;
            updateDescription(steps[step]);
            showArrow(step);
            highlightStates(step);
        } else if(step === steps.length - 1) {
            scene.sound.play('powerup');
            updateDescription('🎉 Tutorial complete! Click RESTART to go through again.', false);
        }
    });
    nextBtn.on('pointerover', () => {
        nextBtn.clear();
        nextBtn.fillStyle(0x5dade2, 1);
        nextBtn.fillRoundedRect(380, 690, 110, 45, 10);
        nextBtn.lineStyle(3, 0x3498db, 1);
        nextBtn.strokeRoundedRect(380, 690, 110, 45, 10);
    });
    nextBtn.on('pointerout', () => {
        nextBtn.clear();
        nextBtn.fillStyle(0x3498db, 1);
        nextBtn.fillRoundedRect(380, 690, 110, 45, 10);
        nextBtn.lineStyle(3, 0x2980b9, 1);
        nextBtn.strokeRoundedRect(380, 690, 110, 45, 10);
    });
    nextBtn.setScrollFactor(0).setDepth(1001);
    elements.push(nextBtn);
    elements.push(scene.add.text(435, 712, 'NEXT', {
        fontSize: '17px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002));
    
    // RESTART button
    const restartBtn = scene.add.graphics();
    restartBtn.fillStyle(0xf39c12, 1);
    restartBtn.fillRoundedRect(510, 690, 110, 45, 10);
    restartBtn.lineStyle(3, 0xe67e22, 1);
    restartBtn.strokeRoundedRect(510, 690, 110, 45, 10);
    restartBtn.setInteractive(new Phaser.Geom.Rectangle(510, 690, 110, 45), Phaser.Geom.Rectangle.Contains);
    restartBtn.on('pointerdown', () => {
        scene.sound.play('coin');
        step = -1;
        updateDescription('Click START to learn about process state transitions step by step', false);
        clearAllArrows();
        stateGlows.forEach(g => { 
            scene.tweens.killTweensOf(g);
            g.clear(); 
            g.setVisible(false); 
        });
    });
    restartBtn.on('pointerover', () => {
        restartBtn.clear();
        restartBtn.fillStyle(0xf5b041, 1);
        restartBtn.fillRoundedRect(510, 690, 110, 45, 10);
        restartBtn.lineStyle(3, 0xf39c12, 1);
        restartBtn.strokeRoundedRect(510, 690, 110, 45, 10);
    });
    restartBtn.on('pointerout', () => {
        restartBtn.clear();
        restartBtn.fillStyle(0xf39c12, 1);
        restartBtn.fillRoundedRect(510, 690, 110, 45, 10);
        restartBtn.lineStyle(3, 0xe67e22, 1);
        restartBtn.strokeRoundedRect(510, 690, 110, 45, 10);
    });
    restartBtn.setScrollFactor(0).setDepth(1001);
    elements.push(restartBtn);
    elements.push(scene.add.text(565, 712, 'RESTART', {
        fontSize: '16px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002));
    
    // Close button
    const closeBtn = scene.add.graphics();
    closeBtn.fillStyle(0xe74c3c, 1);
    closeBtn.fillRoundedRect(640, 690, 110, 45, 10);
    closeBtn.lineStyle(3, 0xc0392b, 1);
    closeBtn.strokeRoundedRect(640, 690, 110, 45, 10);
    closeBtn.setInteractive(
        new Phaser.Geom.Rectangle(640, 690, 110, 45),
        Phaser.Geom.Rectangle.Contains
    );
    closeBtn.on('pointerdown', () => {
        scene.sound.play('coin');
        elements.forEach(e => e.destroy());
        simulatorOverlay = null;
        inUI = false;
        
    });
    closeBtn.on('pointerover', () => {
        closeBtn.clear();
        closeBtn.fillStyle(0xec7063, 1);
        closeBtn.fillRoundedRect(640, 690, 110, 45, 10);
        closeBtn.lineStyle(3, 0xc0392b, 1);
        closeBtn.strokeRoundedRect(640, 690, 110, 45, 10);
        closeTxt.setScale(1.05);
    });
    closeBtn.on('pointerout', () => {
        closeBtn.clear();
        closeBtn.fillStyle(0xe74c3c, 1);
        closeBtn.fillRoundedRect(640, 690, 110, 45, 10);
        closeBtn.lineStyle(3, 0xc0392b, 1);
        closeBtn.strokeRoundedRect(640, 690, 110, 45, 10);
        closeTxt.setScale(1);
    });
    closeBtn.setScrollFactor(0).setDepth(1001);
    elements.push(closeBtn);
    
    const closeTxt = scene.add.text(695, 712, 'CLOSE', {
        fontSize: '17px',
        fontFamily: 'Arial Black',
        color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002);
    elements.push(closeTxt);
}
