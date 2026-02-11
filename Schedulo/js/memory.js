function openMemory(scene) {
    inUI = true;
    // No player to hide
    simulatorOverlay = { elements: [] };
    const elements = simulatorOverlay.elements;
    
    const overlay = scene.add.graphics();
    overlay.fillStyle(0x000000, 0.75);
    overlay.fillRect(0, 0, 1024, 768);
    overlay.setScrollFactor(0).setDepth(1000);
    elements.push(overlay);
    
    // Light sky blue panel with thin green pipe border
    const panel = scene.add.graphics();
    panel.fillStyle(0x87CEEB, 1);
    panel.fillRect(30, 30, 964, 708);
    panel.lineStyle(6, 0x00a800, 1);
    panel.strokeRect(30, 30, 964, 708);
    panel.lineStyle(3, 0x006400, 1);
    panel.strokeRect(33, 33, 958, 702);
    panel.setScrollFactor(0).setDepth(1001);
    elements.push(panel);
    
    // Title
    elements.push(scene.add.text(512, 65, '🔧 MEMORY TOWER', {
        fontSize: '32px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 6
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002));
    
    // Close button
    const closeBtn = scene.add.graphics();
    closeBtn.fillStyle(0xff0000, 1);
    closeBtn.fillRect(920, 40, 55, 50);
    closeBtn.lineStyle(4, 0x000000, 1);
    closeBtn.strokeRect(920, 40, 55, 50);
    closeBtn.fillStyle(0xff6666, 1);
    closeBtn.fillRect(923, 43, 49, 18);
    closeBtn.setInteractive(new Phaser.Geom.Rectangle(920, 40, 55, 50), Phaser.Geom.Rectangle.Contains);
    closeBtn.on('pointerdown', () => {
        scene.sound.play('pipe');
        elements.forEach(e => e.destroy());
        simulatorOverlay = null;
        inUI = false;
        
        starText.setText(`${gameData.stars}`);
    });
    closeBtn.on('pointerover', () => {
        closeBtn.setAlpha(0.9);
    });
    closeBtn.on('pointerout', () => {
        closeBtn.setAlpha(1);
    });
    closeBtn.setScrollFactor(0).setDepth(1002);
    elements.push(closeBtn);
    elements.push(scene.add.text(947, 65, '✖', {
        fontSize: '28px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
    
    let frames = 3;
    let pages = '7,0,1,2,0,3,0,4,2,3';
    let algorithm = 'FIFO';
    
    // Frames section
    elements.push(scene.add.text(50, 110, 'Frames:', {
        fontSize: '18px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setScrollFactor(0).setDepth(1002));
    
    const framesText = scene.add.text(140, 110, frames.toString(), {
        fontSize: '22px',
        fontFamily: 'Arial Black',
        color: '#0066ff',
        stroke: '#ffffff',
        strokeThickness: 3
    }).setScrollFactor(0).setDepth(1002);
    elements.push(framesText);
    
    // Minus button
    const minusBtnG = scene.add.graphics();
    minusBtnG.fillStyle(0x555555, 1);
    minusBtnG.fillRect(50, 140, 40, 40);
    minusBtnG.lineStyle(4, 0x000000, 1);
    minusBtnG.strokeRect(50, 140, 40, 40);
    minusBtnG.fillStyle(0x777777, 1);
    minusBtnG.fillRect(53, 143, 34, 14);
    minusBtnG.setInteractive(new Phaser.Geom.Rectangle(50, 140, 40, 40), Phaser.Geom.Rectangle.Contains);
    minusBtnG.on('pointerdown', () => {
        if(frames > 1) {
            frames--;
            framesText.setText(frames);
            scene.sound.play('coin');
        }
    });
    minusBtnG.on('pointerover', () => {
        minusBtnG.setAlpha(0.9);
    });
    minusBtnG.on('pointerout', () => {
        minusBtnG.setAlpha(1);
    });
    minusBtnG.setScrollFactor(0).setDepth(1002);
    elements.push(minusBtnG);
    elements.push(scene.add.text(70, 160, '-', {
        fontSize: '22px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
    
    // Plus button
    const plusBtnG = scene.add.graphics();
    plusBtnG.fillStyle(0x555555, 1);
    plusBtnG.fillRect(100, 140, 40, 40);
    plusBtnG.lineStyle(4, 0x000000, 1);
    plusBtnG.strokeRect(100, 140, 40, 40);
    plusBtnG.fillStyle(0x777777, 1);
    plusBtnG.fillRect(103, 143, 34, 14);
    plusBtnG.setInteractive(new Phaser.Geom.Rectangle(100, 140, 40, 40), Phaser.Geom.Rectangle.Contains);
    plusBtnG.on('pointerdown', () => {
        if(frames < 6) {
            frames++;
            framesText.setText(frames);
            scene.sound.play('coin');
        }
    });
    plusBtnG.on('pointerover', () => {
        plusBtnG.setAlpha(0.9);
    });
    plusBtnG.on('pointerout', () => {
        plusBtnG.setAlpha(1);
    });
    plusBtnG.setScrollFactor(0).setDepth(1002);
    elements.push(plusBtnG);
    elements.push(scene.add.text(120, 160, '+', {
        fontSize: '22px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
    
    // Pages
    elements.push(scene.add.text(50, 195, `Pages: ${pages}`, {
        fontSize: '14px',
        fontFamily: 'Arial',
        color: '#000000',
        stroke: '#ffffff',
        strokeThickness: 2
    }).setScrollFactor(0).setDepth(1002));
    
    // Algorithm section
    elements.push(scene.add.text(180, 110, 'Algorithm:', {
        fontSize: '18px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setScrollFactor(0).setDepth(1002));
    
    const algoText = scene.add.text(180, 140, algorithm, {
        fontSize: '20px',
        fontFamily: 'Arial Black',
        color: '#0066ff',
        stroke: '#ffffff',
        strokeThickness: 3
    }).setScrollFactor(0).setDepth(1002);
    elements.push(algoText);
    
    // Change algorithm button
    const algoBtnG = scene.add.graphics();
    algoBtnG.fillStyle(0x9c27b0, 1);
    algoBtnG.fillRoundedRect(180, 170, 130, 40, 8);
    algoBtnG.lineStyle(4, 0x000000, 1);
    algoBtnG.strokeRoundedRect(180, 170, 130, 40, 8);
    algoBtnG.fillStyle(0xba68c8, 1);
    algoBtnG.fillRect(184, 174, 25, 32);
    algoBtnG.setInteractive(new Phaser.Geom.Rectangle(180, 170, 130, 40), Phaser.Geom.Rectangle.Contains);
    algoBtnG.on('pointerdown', () => {
        const algos = ['FIFO', 'LRU', 'Optimal', 'Paging'];
        const idx = algos.indexOf(algorithm);
        algorithm = algos[(idx + 1) % algos.length];
        algoText.setText(algorithm);
        explainText.setText(getMemoryExplanation(algorithm));
        scene.sound.play('coin');
    });
    algoBtnG.on('pointerover', () => {
        algoBtnG.setAlpha(0.9);
    });
    algoBtnG.on('pointerout', () => {
        algoBtnG.setAlpha(1);
    });
    algoBtnG.setScrollFactor(0).setDepth(1002);
    elements.push(algoBtnG);
    elements.push(scene.add.text(245, 190, 'Change', {
        fontSize: '16px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
    
    // Results with bubble background
    const resultsBg = scene.add.graphics();
    resultsBg.fillStyle(0xffffff, 0.9);
    resultsBg.fillRoundedRect(335, 105, 200, 180, 10);
    resultsBg.lineStyle(4, 0x000000, 1);
    resultsBg.strokeRoundedRect(335, 105, 200, 180, 10);
    resultsBg.setScrollFactor(0).setDepth(1001);
    elements.push(resultsBg);
    
    const resultsText = scene.add.text(435, 120, 'Results:\n(Run to see!)', {
        fontSize: '16px',
        fontFamily: 'Arial',
        color: '#000000',
        align: 'center'
    }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(1002);
    elements.push(resultsText);
    
    // Visualization area with pipe background
    const vizBg = scene.add.graphics();
    vizBg.fillStyle(0x88dd88, 1);
    vizBg.fillRoundedRect(50, 310, 920, 240, 15);
    vizBg.lineStyle(6, 0x00a800, 1);
    vizBg.strokeRoundedRect(50, 310, 920, 240, 15);
    vizBg.lineStyle(3, 0x006400, 1);
    vizBg.strokeRoundedRect(54, 314, 912, 232, 12);
    vizBg.setScrollFactor(0).setDepth(1001);
    elements.push(vizBg);
    
    elements.push(scene.add.text(512, 330, '📺 VISUALIZATION', {
        fontSize: '20px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002));
    
    // Visualization container for dynamic elements
    const vizElements = [];
    
    // Explanation speech bubble
    const bubbleBg = scene.add.graphics();
    bubbleBg.fillStyle(0xffffff, 1);
    bubbleBg.fillRoundedRect(45, 630, 930, 90, 15);
    bubbleBg.lineStyle(5, 0x000000, 1);
    bubbleBg.strokeRoundedRect(45, 630, 930, 90, 15);
    // Speech bubble pointer
    bubbleBg.fillStyle(0xffffff, 1);
    bubbleBg.fillTriangle(100, 630, 120, 610, 140, 630);
    bubbleBg.lineStyle(5, 0x000000, 1);
    bubbleBg.lineBetween(100, 630, 120, 610);
    bubbleBg.lineBetween(120, 610, 140, 630);
    bubbleBg.setScrollFactor(0).setDepth(1002);
    elements.push(bubbleBg);
    
    const explainText = scene.add.text(70, 655, getMemoryExplanation(algorithm), {
        fontSize: '16px',
        fontFamily: 'Arial',
        color: '#000000',
        wordWrap: { width: 880 }
    }).setScrollFactor(0).setDepth(1003);
    elements.push(explainText);
    
    // Coin icon for speech
    const coinIcon = scene.add.text(60, 605, '🪙', {
        fontSize: '24px'
    }).setScrollFactor(0).setDepth(1003);
    elements.push(coinIcon);
    
    // START button
    const startBtnG = scene.add.graphics();
    startBtnG.fillStyle(0xe67e22, 1);
    startBtnG.fillRect(50, 560, 200, 60);
    startBtnG.lineStyle(5, 0x000000, 1);
    startBtnG.strokeRect(50, 560, 200, 60);
    startBtnG.fillStyle(0xff9a44, 1);
    startBtnG.fillRect(55, 565, 190, 22);
    startBtnG.setInteractive(new Phaser.Geom.Rectangle(50, 560, 200, 60), Phaser.Geom.Rectangle.Contains);
    startBtnG.on('pointerdown', () => {
        scene.sound.play('powerup');
        
        // Clear previous visualization
        vizElements.forEach(e => e.destroy());
        vizElements.length = 0;
        
        const pageArray = pages.split(',').map(n => parseInt(n.trim()));
        let memory = [];
        let faults = 0, hits = 0;
        let stepDelay = 0;
        
        if(algorithm === 'Paging') {
            // PAGING - Show page table with virtual to physical mapping (compact horizontal layout)
            const pageSize = 4;
            const numPages = Math.ceil(pageArray.length / pageSize);
            
            // Title
            const title = scene.add.text(512, 360, '📄 Page Table Structure', {
                fontSize: '22px',
                fontFamily: 'Arial Black',
                color: '#ffffff',
                stroke: '#000000',
                strokeThickness: 4
            }).setOrigin(0.5).setScrollFactor(0).setDepth(1002);
            vizElements.push(title);
            elements.push(title);
            
            // Draw page table entries horizontally
            const entryWidth = 280;
            const entryHeight = 70;
            const entrySpacing = 20;
            const startX = 80;
            const startY = 400;
            
            for(let i = 0; i < numPages; i++) {
                const startIdx = i * pageSize;
                const endIdx = Math.min(startIdx + pageSize, pageArray.length);
                const pageData = pageArray.slice(startIdx, endIdx);
                
                const posX = startX + (i % 3) * (entryWidth + entrySpacing);
                const posY = startY + Math.floor(i / 3) * (entryHeight + 15);
                
                // Virtual page number box
                const virtualBox = scene.add.graphics();
                virtualBox.fillStyle(0x3498db, 1);
                virtualBox.fillRoundedRect(posX, posY, 90, entryHeight, 8);
                virtualBox.lineStyle(4, 0x000000, 1);
                virtualBox.strokeRoundedRect(posX, posY, 90, entryHeight, 8);
                virtualBox.setScrollFactor(0).setDepth(1002).setAlpha(0);
                vizElements.push(virtualBox);
                elements.push(virtualBox);
                
                scene.tweens.add({
                    targets: virtualBox,
                    alpha: 1,
                    duration: 300,
                    delay: i * 250,
                    ease: 'Back.easeOut'
                });
                
                const virtualText = scene.add.text(
                    posX + 45, posY + 35,
                    `Virtual\nPage ${i}`,
                    {
                        fontSize: '13px',
                        fontFamily: 'Arial Black',
                        color: '#ffffff',
                        align: 'center',
                        stroke: '#000000',
                        strokeThickness: 3
                    }
                ).setOrigin(0.5).setScrollFactor(0).setDepth(1003).setAlpha(0);
                vizElements.push(virtualText);
                elements.push(virtualText);
                
                scene.tweens.add({
                    targets: virtualText,
                    alpha: 1,
                    duration: 300,
                    delay: i * 250 + 100
                });
                
                // Arrow
                const arrow = scene.add.text(
                    posX + 100, posY + 35,
                    '→',
                    {
                        fontSize: '28px',
                        color: '#ffffff',
                        stroke: '#000000',
                        strokeThickness: 3
                    }
                ).setOrigin(0.5).setScrollFactor(0).setDepth(1003).setAlpha(0);
                vizElements.push(arrow);
                elements.push(arrow);
                
                scene.tweens.add({
                    targets: arrow,
                    alpha: 1,
                    duration: 200,
                    delay: i * 250 + 150
                });
                
                // Physical frame box with data
                const physicalBox = scene.add.graphics();
                physicalBox.fillStyle(0x9b59b6, 1);
                physicalBox.fillRoundedRect(posX + 125, posY, 155, entryHeight, 8);
                physicalBox.lineStyle(4, 0x000000, 1);
                physicalBox.strokeRoundedRect(posX + 125, posY, 155, entryHeight, 8);
                physicalBox.setScrollFactor(0).setDepth(1002).setAlpha(0);
                vizElements.push(physicalBox);
                elements.push(physicalBox);
                
                scene.tweens.add({
                    targets: physicalBox,
                    alpha: 1,
                    duration: 300,
                    delay: i * 250 + 200,
                    ease: 'Back.easeOut'
                });
                
                const physicalText = scene.add.text(
                    posX + 202, posY + 35,
                    `Frame ${i}\n[${pageData.join(',')}]`,
                    {
                        fontSize: '13px',
                        fontFamily: 'Arial Black',
                        color: '#ffffff',
                        align: 'center',
                        stroke: '#000000',
                        strokeThickness: 3
                    }
                ).setOrigin(0.5).setScrollFactor(0).setDepth(1003).setAlpha(0);
                vizElements.push(physicalText);
                elements.push(physicalText);
                
                scene.tweens.add({
                    targets: physicalText,
                    alpha: 1,
                    duration: 300,
                    delay: i * 250 + 250
                });
                
                scene.sound.play('coin');
            }
            
            resultsText.setText(`📊 Paging:\n${numPages} pages\n${pageSize} items/page\nNo external\nfragmentation!`);
            
        } else {
            // PAGE REPLACEMENT ALGORITHMS - Show frames and step-by-step animation
            const frameWidth = 80;
            const frameHeight = 60;
            const frameSpacing = 20;
            const startX = 100;
            const startY = 380;
            
            // Draw memory frame containers
            for(let i = 0; i < frames; i++) {
                const frameBox = scene.add.graphics();
                frameBox.lineStyle(4, 0x000000, 1);
                frameBox.strokeRoundedRect(startX + i * (frameWidth + frameSpacing), startY, frameWidth, frameHeight, 8);
                frameBox.fillStyle(0xffffff, 0.8);
                frameBox.fillRoundedRect(startX + i * (frameWidth + frameSpacing), startY, frameWidth, frameHeight, 8);
                frameBox.setScrollFactor(0).setDepth(1002);
                vizElements.push(frameBox);
                elements.push(frameBox);
                
                const frameLabel = scene.add.text(
                    startX + i * (frameWidth + frameSpacing) + frameWidth/2, 
                    startY - 20, 
                    `Frame ${i}`, 
                    {
                        fontSize: '14px',
                        fontFamily: 'Arial',
                        color: '#ffffff',
                        stroke: '#000000',
                        strokeThickness: 3
                    }
                ).setOrigin(0.5).setScrollFactor(0).setDepth(1002);
                vizElements.push(frameLabel);
                elements.push(frameLabel);
            }
            
            // Page sequence display area
            const seqY = 480;
            const seqLabel = scene.add.text(100, seqY - 25, 'Page Sequence:', {
                fontSize: '16px',
                fontFamily: 'Arial Black',
                color: '#ffffff',
                stroke: '#000000',
                strokeThickness: 3
            }).setScrollFactor(0).setDepth(1002);
            vizElements.push(seqLabel);
            elements.push(seqLabel);
            
            // Animate page replacement step by step
            let lruOrder = [];
            
            pageArray.forEach((page, idx) => {
                setTimeout(() => {
                    // Show current page being accessed
                    const currentPage = scene.add.text(
                        100 + idx * 35,
                        seqY,
                        page.toString(),
                        {
                            fontSize: '20px',
                            fontFamily: 'Arial Black',
                            color: '#FFD700',
                            stroke: '#000000',
                            strokeThickness: 4
                        }
                    ).setScrollFactor(0).setDepth(1003).setAlpha(0);
                    vizElements.push(currentPage);
                    elements.push(currentPage);
                    
                    scene.tweens.add({
                        targets: currentPage,
                        alpha: 1,
                        scale: { from: 1.5, to: 1 },
                        duration: 200,
                        ease: 'Back.easeOut'
                    });
                    
                    let isHit = memory.includes(page);
                    let replaced = false;
                    let replaceIdx = -1;
                    
                    if(algorithm === 'FIFO') {
                        if(!isHit) {
                            if(memory.length < frames) {
                                memory.push(page);
                            } else {
                                memory.shift();
                                memory.push(page);
                                replaced = true;
                            }
                            faults++;
                        } else {
                            hits++;
                        }
                    } else if(algorithm === 'LRU') {
                        if(memory.includes(page)) {
                            hits++;
                            lruOrder = lruOrder.filter(p => p !== page);
                            lruOrder.push(page);
                        } else {
                            faults++;
                            if(memory.length < frames) {
                                memory.push(page);
                                lruOrder.push(page);
                            } else {
                                const lru = lruOrder.shift();
                                replaceIdx = memory.indexOf(lru);
                                memory = memory.filter(p => p !== lru);
                                memory.push(page);
                                lruOrder.push(page);
                                replaced = true;
                            }
                        }
                    } else if(algorithm === 'Optimal') {
                        if(memory.includes(page)) {
                            hits++;
                        } else {
                            faults++;
                            if(memory.length < frames) {
                                memory.push(page);
                            } else {
                                let farthest = -1;
                                replaceIdx = 0;
                                memory.forEach((memPage, mIdx) => {
                                    let nextUse = pageArray.slice(idx + 1).indexOf(memPage);
                                    if(nextUse === -1) nextUse = Infinity;
                                    if(nextUse > farthest) {
                                        farthest = nextUse;
                                        replaceIdx = mIdx;
                                    }
                                });
                                memory[replaceIdx] = page;
                                replaced = true;
                            }
                        }
                    }
                    
                    // Visual feedback
                    if(isHit) {
                        scene.sound.play('coin');
                        const hitText = scene.add.text(100 + idx * 35, seqY - 30, '✓', {
                            fontSize: '24px',
                            color: '#00ff00'
                        }).setScrollFactor(0).setDepth(1003);
                        vizElements.push(hitText);
                        elements.push(hitText);
                        scene.tweens.add({
                            targets: hitText,
                            y: hitText.y - 20,
                            alpha: 0,
                            duration: 500
                        });
                    } else {
                        const faultText = scene.add.text(100 + idx * 35, seqY - 30, '💥', {
                            fontSize: '20px'
                        }).setScrollFactor(0).setDepth(1003);
                        vizElements.push(faultText);
                        elements.push(faultText);
                        scene.tweens.add({
                            targets: faultText,
                            y: faultText.y - 20,
                            alpha: 0,
                            duration: 500
                        });
                    }
                    
                    // Update frame display
                    memory.forEach((memPage, frameIdx) => {
                        // Clear old content in this frame
                        const oldPages = vizElements.filter(e => 
                            e.text && e.x > startX + frameIdx * (frameWidth + frameSpacing) && 
                            e.x < startX + frameIdx * (frameWidth + frameSpacing) + frameWidth &&
                            e.y > startY && e.y < startY + frameHeight
                        );
                        oldPages.forEach(p => {
                            const pIndex = vizElements.indexOf(p);
                            if(pIndex > -1) vizElements.splice(pIndex, 1);
                            p.destroy();
                        });
                        
                        // Add coin icon with number
                        const coinText = scene.add.text(
                            startX + frameIdx * (frameWidth + frameSpacing) + frameWidth/2,
                            startY + frameHeight/2,
                            `🪙\n${memPage}`,
                            {
                                fontSize: '18px',
                                fontFamily: 'Arial Black',
                                color: '#000000',
                                align: 'center'
                            }
                        ).setOrigin(0.5).setScrollFactor(0).setDepth(1003);
                        
                        if(replaced && frameIdx === replaceIdx) {
                            coinText.setAlpha(0);
                            scene.tweens.add({
                                targets: coinText,
                                alpha: 1,
                                scale: { from: 0.5, to: 1 },
                                duration: 300,
                                ease: 'Back.easeOut'
                            });
                        }
                        
                        vizElements.push(coinText);
                        elements.push(coinText);
                    });
                    
                    // Update results at the end
                    if(idx === pageArray.length - 1) {
                        const faultRate = ((faults / pageArray.length) * 100).toFixed(1);
                        resultsText.setText(`📊 Results:\nTotal: ${pageArray.length}\nFaults: ${faults} 💥\nHits: ${hits} 🪙\nRate: ${faultRate}%`);
                    }
                    
                }, idx * 600);
            });
        }
        
        // Reward after completion
        setTimeout(() => {
            gameData.coins += 100;
            gameData.stars++;
            saveGame();
            scene.sound.play('star');
            
            const reward = scene.add.text(512, 280, '+100 🪙  +1 ⭐', {
                fontSize: '36px',
                fontFamily: 'Arial Black',
                color: '#FFD700',
                stroke: '#000000',
                strokeThickness: 6
            }).setOrigin(0.5).setScrollFactor(0).setDepth(1005);
            scene.tweens.add({
                targets: reward,
                y: 200,
                alpha: 0,
                duration: 1500,
            });
            elements.push(reward);
        }, algorithm === 'Paging' ? 1500 : pageArray.length * 600 + 500);
        
    });
    startBtnG.on('pointerover', () => {
        startBtnG.setAlpha(0.9);
    });
    startBtnG.on('pointerout', () => {
        startBtnG.setAlpha(1);
    });
    startBtnG.setScrollFactor(0).setDepth(1002);
    elements.push(startBtnG);
    elements.push(scene.add.text(150, 590, '▶ START', {
        fontSize: '20px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
}

function getMemoryExplanation(algo) {
    const exp = {
        'FIFO': '💬 First In First Out: First coin in the pipe goes out first! Simple but not always optimal.',
        'LRU': '💬 Least Recently Used: Kick out the oldest-used coin! Better than FIFO for most cases.',
        'Optimal': '💬 Optimal: Replace coin used farthest in future. Best possible but needs future knowledge!',
        'Paging': '💬 Paging: Divide memory into fixed-size pages! Each process gets pages as needed. Eliminates external fragmentation!'
    };
    return exp[algo] || '';
}