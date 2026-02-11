function openScheduling(scene) {
    inUI = true;
    // No player to hide anymore
    simulatorOverlay = { elements: [] };
    const elements = simulatorOverlay.elements;
    
    const overlay = scene.add.graphics();
    overlay.fillStyle(0x000000, 0.75);
    overlay.fillRect(0, 0, 1024, 768);
    overlay.setScrollFactor(0).setDepth(1000);
    elements.push(overlay);
    
    // Light sky blue panel with thin brick border
    const panel = scene.add.graphics();
    panel.fillStyle(0x87CEEB, 1);
    panel.fillRect(30, 30, 964, 708);
    panel.lineStyle(6, 0xc84c0c, 1);
    panel.strokeRect(30, 30, 964, 708);
    panel.lineStyle(3, 0x8B4513, 1);
    panel.strokeRect(33, 33, 958, 702);
    panel.setScrollFactor(0).setDepth(1001);
    elements.push(panel);
    
    // Title - bubbly Mario style
    elements.push(scene.add.text(512, 65, '🏰 SCHEDULING CASTLE', {
        fontSize: '32px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#ff0000',
        strokeThickness: 6
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1002));
    
    // Red X close button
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
    closeBtn.on('pointerover', () => closeBtn.setAlpha(0.9));
    closeBtn.on('pointerout', () => closeBtn.setAlpha(1));
    closeBtn.setScrollFactor(0).setDepth(1002);
    elements.push(closeBtn);
    elements.push(scene.add.text(947, 65, '✖', {
        fontSize: '28px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
    
    let processes = [];
    let algorithm = 'FCFS';
    
    // Section label - attractive Mario style
    elements.push(scene.add.text(50, 110, '📋 Add Processes:', {
        fontSize: '20px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#ff0000',
        strokeThickness: 5
    }).setScrollFactor(0).setDepth(1002));
    
    // Add Goomba button - yellow ? block
    const addBtnG = scene.add.graphics();
    addBtnG.fillStyle(0xf8d800, 1);
    addBtnG.fillRect(50, 140, 180, 50);
    addBtnG.lineStyle(4, 0x000000, 1);
    addBtnG.strokeRect(50, 140, 180, 50);
    addBtnG.fillStyle(0xfce850, 1);
    addBtnG.fillRect(54, 144, 172, 18);
    addBtnG.setInteractive(new Phaser.Geom.Rectangle(50, 140, 180, 50), Phaser.Geom.Rectangle.Contains);
    addBtnG.on('pointerdown', () => {
        processes.push({
            id: processes.length + 1,
            arrival: processes.length,
            burst: Math.floor(Math.random() * 7) + 2,
            priority: Math.floor(Math.random() * 5) + 1, // Priority 1-5 (1=highest)
            color: ENEMY_COLORS[processes.length % ENEMY_COLORS.length]
        });
        
        // Show ALL processes with priority
        let displayText = '📋 Goombas:\n';
        processes.forEach(p => {
            displayText += `P${p.id}: A${p.arrival} B${p.burst} Pri${p.priority}\n`;
        });
        processList.setText(displayText.trim());
        
        // Auto-scroll to bottom to show latest
        const maxListScroll = Math.max(0, processList.height - 110);
        listScrollY = maxListScroll;
        processList.y = 205 - listScrollY;
        
        scene.sound.play('coin');
    });
    addBtnG.on('pointerover', () => addBtnG.setAlpha(0.9));
    addBtnG.on('pointerout', () => addBtnG.setAlpha(1));
    addBtnG.setScrollFactor(0).setDepth(1002);
    elements.push(addBtnG);
    elements.push(scene.add.text(140, 165, '+ Add Goomba', {
        fontSize: '16px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
    
    // Process list with speech bubble style - scrollable
    const processListBg = scene.add.graphics();
    processListBg.fillStyle(0xffffff, 1);
    processListBg.fillRoundedRect(45, 195, 200, 125, 12);
    processListBg.lineStyle(4, 0x000000, 1);
    processListBg.strokeRoundedRect(45, 195, 200, 125, 12);
    processListBg.setScrollFactor(0).setDepth(1001);
    elements.push(processListBg);
    
    // Mask for process list scrolling
    const listMaskShape = scene.make.graphics();
    listMaskShape.fillStyle(0xffffff);
    listMaskShape.fillRect(50, 200, 190, 115);
    const listMask = listMaskShape.createGeometryMask();
    elements.push(listMaskShape);
    
    // Container for scrollable process list
    const listContainer = scene.add.container(0, 0);
    listContainer.setScrollFactor(0).setDepth(1002);
    listContainer.setMask(listMask);
    elements.push(listContainer);
    
    const processList = scene.add.text(55, 205, '📋 Goombas: None\n(Click Add!)', {
        fontSize: '13px',
        fontFamily: 'Arial',
        color: '#ff0000',
        wordWrap: { width: 180 }
    }).setOrigin(0, 0);
    
    listContainer.add(processList);
    
    // Scroll state for process list
    let listScrollY = 0;
    
    // Enable mouse wheel scrolling on process list
    processListBg.setInteractive(new Phaser.Geom.Rectangle(45, 195, 200, 125), Phaser.Geom.Rectangle.Contains);
    processListBg.on('wheel', (pointer, deltaX, deltaY) => {
        const maxListScroll = Math.max(0, processList.height - 110);
        if(maxListScroll > 0) {
            listScrollY += deltaY * 0.3;
            listScrollY = Phaser.Math.Clamp(listScrollY, 0, maxListScroll);
            processList.y = 205 - listScrollY;
        }
    });
    
    // Algorithm section
    elements.push(scene.add.text(50, 330, 'Algorithm:', {
        fontSize: '20px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#ff0000',
        strokeThickness: 5
    }).setScrollFactor(0).setDepth(1002));
    
    const algoText = scene.add.text(50, 365, algorithm, {
        fontSize: '18px',
        fontFamily: 'Arial Black',
        color: '#0066ff',
        backgroundColor: '#ffffff',
        padding: { x: 10, y: 5 }
    }).setScrollFactor(0).setDepth(1002);
    elements.push(algoText);
    
    // Change algorithm button - green pipe
    const algoBtnG = scene.add.graphics();
    algoBtnG.fillStyle(0x00a800, 1);
    algoBtnG.fillRoundedRect(50, 400, 150, 40, 8);
    algoBtnG.lineStyle(4, 0x000000, 1);
    algoBtnG.strokeRoundedRect(50, 400, 150, 40, 8);
    algoBtnG.fillStyle(0x00d000, 1);
    algoBtnG.fillRect(54, 404, 25, 32);
    algoBtnG.setInteractive(new Phaser.Geom.Rectangle(50, 400, 150, 40), Phaser.Geom.Rectangle.Contains);
    algoBtnG.on('pointerdown', () => {
        const algos = ['FCFS', 'SJF', 'Round Robin', 'Priority'];
        const idx = algos.indexOf(algorithm);
        algorithm = algos[(idx + 1) % algos.length];
        algoText.setText(algorithm);
        explainText.setText(getScheduleExplanation(algorithm));
        scene.sound.play('coin');
    });
    algoBtnG.on('pointerover', () => algoBtnG.setAlpha(0.9));
    algoBtnG.on('pointerout', () => algoBtnG.setAlpha(1));
    algoBtnG.setScrollFactor(0).setDepth(1002);
    elements.push(algoBtnG);
    elements.push(scene.add.text(125, 420, 'Change', {
        fontSize: '16px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
    
    
    // Results section on RIGHT SIDE - fixed size
    const resultsBg = scene.add.graphics();
    resultsBg.fillStyle(0xffffff, 1);
    resultsBg.fillRoundedRect(740, 100, 240, 220, 15);
    resultsBg.lineStyle(5, 0x000000, 1);
    resultsBg.strokeRoundedRect(740, 100, 240, 220, 15);
    // Speech bubble pointer
    resultsBg.fillStyle(0xffffff, 1);
    resultsBg.fillTriangle(800, 100, 820, 80, 840, 100);
    resultsBg.lineStyle(5, 0x000000, 1);
    resultsBg.lineBetween(800, 100, 820, 80);
    resultsBg.lineBetween(820, 80, 840, 100);
    resultsBg.setScrollFactor(0).setDepth(1001);
    elements.push(resultsBg);
    
    // Coin icon above bubble
    const coinIcon = scene.add.text(820, 55, '🪙', {
        fontSize: '28px'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003);
    elements.push(coinIcon);
    
    const resultsText = scene.add.text(750, 115, 'Results:\n(Run to see!)', {
        fontSize: '15px',
        fontFamily: 'Arial',
        color: '#ff0000',
        wordWrap: { width: 220 }
    }).setOrigin(0, 0).setScrollFactor(0).setDepth(1002);
    elements.push(resultsText);
    
    const ganttGraphics = scene.add.graphics().setScrollFactor(0).setDepth(1002);
    elements.push(ganttGraphics);
    
    // Explanation speech bubble at BOTTOM - shorter and wider
    const bubbleBg = scene.add.graphics();
    bubbleBg.fillStyle(0xffffff, 1);
    bubbleBg.fillRoundedRect(30, 655, 960, 70, 12);
    bubbleBg.lineStyle(4, 0x000000, 1);
    bubbleBg.strokeRoundedRect(30, 655, 960, 70, 12);
    bubbleBg.fillStyle(0xffffff, 1);
    bubbleBg.fillTriangle(90, 655, 110, 638, 130, 655);
    bubbleBg.lineStyle(4, 0x000000, 1);
    bubbleBg.lineBetween(90, 655, 110, 638);
    bubbleBg.lineBetween(110, 638, 130, 655);
    bubbleBg.setScrollFactor(0).setDepth(1002);
    elements.push(bubbleBg);
    
    const explainText = scene.add.text(50, 670, getScheduleExplanation(algorithm), {
        fontSize: '14px',
        fontFamily: 'Arial',
        color: '#000000',
        wordWrap: { width: 920 }
    }).setScrollFactor(0).setDepth(1003);
    elements.push(explainText);
    
    const marioIcon = scene.add.text(50, 633, '🍄', {
        fontSize: '20px'
    }).setScrollFactor(0).setDepth(1003);
    elements.push(marioIcon);
    
    // START button - big orange ? block
    const startBtnG = scene.add.graphics();
    startBtnG.fillStyle(0xe67e22, 1);
    startBtnG.fillRect(50, 540, 200, 60);
    startBtnG.lineStyle(5, 0x000000, 1);
    startBtnG.strokeRect(50, 540, 200, 60);
    startBtnG.fillStyle(0xff9a44, 1);
    startBtnG.fillRect(55, 545, 190, 22);
    startBtnG.setInteractive(new Phaser.Geom.Rectangle(50, 540, 200, 60), Phaser.Geom.Rectangle.Contains);
    startBtnG.on('pointerdown', () => {
        if(processes.length === 0) {
            resultsText.setText('⚠️ Add Goombas first!');
            return;
        }
        
        scene.sound.play('powerup');
        
        let time = 0, totalWT = 0, totalTAT = 0;
        ganttGraphics.clear();
        let results = [];
        
        if(algorithm === 'FCFS') {
            // First Come First Served
            const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
            sorted.forEach(p => {
                if(time < p.arrival) time = p.arrival;
                const wt = time - p.arrival;
                const tat = wt + p.burst;
                totalWT += wt;
                totalTAT += tat;
                results.push({ id: p.id, wt, tat, start: time, burst: p.burst, color: p.color });
                time += p.burst;
            });
        } else if(algorithm === 'SJF') {
            // Shortest Job First (Non-preemptive)
            const remaining = [...processes];
            const completed = [];
            
            while(remaining.length > 0) {
                // Get processes that have arrived
                const available = remaining.filter(p => p.arrival <= time);
                
                if(available.length === 0) {
                    // No process available, jump to next arrival
                    time = Math.min(...remaining.map(p => p.arrival));
                    continue;
                }
                
                // Pick shortest burst time
                const shortest = available.reduce((min, p) => 
                    p.burst < min.burst ? p : min
                );
                
                const wt = time - shortest.arrival;
                const tat = wt + shortest.burst;
                totalWT += wt;
                totalTAT += tat;
                results.push({ 
                    id: shortest.id, 
                    wt, 
                    tat, 
                    start: time, 
                    burst: shortest.burst, 
                    color: shortest.color 
                });
                
                time += shortest.burst;
                remaining.splice(remaining.indexOf(shortest), 1);
                completed.push(shortest);
            }
        } else if(algorithm === 'Round Robin') {
            // Round Robin with time quantum = 2
            const quantum = 2;
            const queue = [];
            const remainingBurst = {};
            processes.forEach(p => {
                remainingBurst[p.id] = p.burst;
            });
            
            const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
            let idx = 0;
            
            // Add first process to queue
            if(sorted.length > 0) {
                time = sorted[0].arrival;
                queue.push(sorted[0]);
                idx++;
            }
            
            const execution = []; // Track execution segments
            
            while(queue.length > 0) {
                const current = queue.shift();
                const execTime = Math.min(quantum, remainingBurst[current.id]);
                
                // Execute process
                execution.push({
                    id: current.id,
                    start: time,
                    burst: execTime,
                    color: current.color
                });
                
                time += execTime;
                remainingBurst[current.id] -= execTime;
                
                // Add newly arrived processes to queue
                while(idx < sorted.length && sorted[idx].arrival <= time) {
                    queue.push(sorted[idx]);
                    idx++;
                }
                
                // If process not finished, add back to queue
                if(remainingBurst[current.id] > 0) {
                    queue.push(current);
                } else {
                    // Process completed
                    const tat = time - current.arrival;
                    const wt = tat - current.burst;
                    totalWT += wt;
                    totalTAT += tat;
                }
            }
            
            // Merge consecutive executions and create results
            execution.forEach(seg => {
                results.push({
                    id: seg.id,
                    wt: 0, // WT/TAT calculated above
                    tat: 0,
                    start: seg.start,
                    burst: seg.burst,
                    color: seg.color
                });
            });
            
            // Calculate individual WT and TAT for display
            processes.forEach(p => {
                const completionTime = Math.max(...execution
                    .filter(e => e.id === p.id)
                    .map(e => e.start + e.burst));
                const tat = completionTime - p.arrival;
                const wt = tat - p.burst;
                
                // Update first result entry for this process
                const firstResult = results.find(r => r.id === p.id);
                if(firstResult) {
                    firstResult.wt = wt;
                    firstResult.tat = tat;
                }
            });
        } else if(algorithm === 'Priority') {
            // Priority Scheduling (Non-preemptive, lower number = higher priority)
            const remaining = [...processes];
            const completed = [];
            
            while(remaining.length > 0) {
                // Get processes that have arrived
                const available = remaining.filter(p => p.arrival <= time);
                
                if(available.length === 0) {
                    // No process available, jump to next arrival
                    time = Math.min(...remaining.map(p => p.arrival));
                    continue;
                }
                
                // Pick highest priority (lowest number)
                const highestPriority = available.reduce((max, p) => 
                    p.priority < max.priority ? p : max
                );
                
                const wt = time - highestPriority.arrival;
                const tat = wt + highestPriority.burst;
                totalWT += wt;
                totalTAT += tat;
                results.push({ 
                    id: highestPriority.id, 
                    wt, 
                    tat, 
                    start: time, 
                    burst: highestPriority.burst, 
                    color: highestPriority.color 
                });
                
                time += highestPriority.burst;
                remaining.splice(remaining.indexOf(highestPriority), 1);
                completed.push(highestPriority);
            }
        }
        
        // Gantt title
        const ganttTitle = scene.add.text(512, 315, '📊 GANTT CHART', {
            fontSize: '18px',
            fontFamily: 'Arial Black',
            color: '#ffffff',
            stroke: '#ff0000',
            strokeThickness: 4,
            backgroundColor: '#e67e22',
            padding: { x: 12, y: 6 }
        }).setOrigin(0.5).setScrollFactor(0).setDepth(1003);
        elements.push(ganttTitle);
        
        // Gantt chart - centered with proper spacing
        let delay = 0;
        const startX = 280;
        const ganttY = 360;
        const barHeight = 55;
        const maxWidth = 680; // Prevent going into results area
        const pixelsPerTime = Math.min(50, maxWidth / time); // Better scaling
        
        ganttGraphics.lineStyle(3, 0x000000, 1);
        ganttGraphics.strokeRect(startX, ganttY, time * pixelsPerTime, barHeight);
        
        // Time arrow
        ganttGraphics.fillStyle(0x000000, 1);
        ganttGraphics.fillTriangle(
            startX + time * pixelsPerTime + 12, ganttY + barHeight + 12,
            startX + time * pixelsPerTime + 4, ganttY + barHeight + 8,
            startX + time * pixelsPerTime + 4, ganttY + barHeight + 16
        );
        const timeArrow = scene.add.text(startX + time * pixelsPerTime + 18, ganttY + barHeight + 12, 'TIME', {
            fontSize: '11px',
            fontFamily: 'Arial Black',
            color: '#000000',
            stroke: '#ffffff',
            strokeThickness: 2
        }).setOrigin(0, 0.5).setScrollFactor(0).setDepth(1003);
        elements.push(timeArrow);
        
        results.forEach((r, idx) => {
            const x = startX + r.start * pixelsPerTime;
            const w = r.burst * pixelsPerTime;
            
            scene.time.delayedCall(delay, () => {
                let currentW = 0;
                const fillSpeed = w / 20;
                
                const fillInterval = scene.time.addEvent({
                    delay: 30,
                    repeat: 19,
                    callback: () => {
                        currentW += fillSpeed;
                        ganttGraphics.clear();
                        
                        ganttGraphics.lineStyle(3, 0x000000, 1);
                        ganttGraphics.strokeRect(startX, ganttY, time * pixelsPerTime, barHeight);
                        
                        // Previous bars
                        results.forEach((prevR, prevIdx) => {
                            if(prevIdx < idx) {
                                const prevX = startX + prevR.start * pixelsPerTime;
                                const prevW = prevR.burst * pixelsPerTime;
                                ganttGraphics.fillStyle(prevR.color, 0.9);
                                ganttGraphics.fillRect(prevX, ganttY, prevW, barHeight);
                                ganttGraphics.lineStyle(4, 0x000000, 1);
                                ganttGraphics.strokeRect(prevX, ganttY, prevW, barHeight);
                                ganttGraphics.lineStyle(2, 0x000000, 0.3);
                                for(let by = ganttY; by < ganttY + barHeight; by += 18) {
                                    ganttGraphics.lineBetween(prevX, by, prevX + prevW, by);
                                }
                            }
                        });
                        
                        // Current bar
                        ganttGraphics.fillStyle(r.color, 0.9);
                        ganttGraphics.fillRect(x, ganttY, currentW, barHeight);
                        ganttGraphics.lineStyle(4, 0x000000, 1);
                        ganttGraphics.strokeRect(x, ganttY, currentW, barHeight);
                        ganttGraphics.lineStyle(2, 0x000000, 0.3);
                        for(let by = ganttY; by < ganttY + barHeight; by += 18) {
                            ganttGraphics.lineBetween(x, by, x + currentW, by);
                        }
                        ganttGraphics.fillStyle(0xffffff, 0.3);
                        ganttGraphics.fillRect(x + 3, ganttY + 3, Math.max(0, currentW - 6), 16);
                    }
                });
                
                scene.time.delayedCall(600, () => {
                    scene.sound.play('coin');
                    
                    // Process ID - smaller if bar is narrow
                    if(w > 25) {
                        const fontSize = w > 40 ? 18 : 14;
                        const label = scene.add.text(x + w/2, ganttY + barHeight/2, `P${r.id}`, {
                            fontSize: `${fontSize}px`,
                            fontFamily: 'Arial Black',
                            color: '#ffffff',
                            stroke: '#ff0000',
                            strokeThickness: 4
                        }).setOrigin(0.5).setScrollFactor(0).setDepth(1004).setScale(0);
                        elements.push(label);
                        
                        scene.tweens.add({
                            targets: label,
                            scale: 1,
                            duration: 200,
                            ease: 'Back.easeOut'
                        });
                    }
                    
                    // Time labels - smaller font, only show if enough space
                    const showStartLabel = idx === 0 || (r.start - results[idx-1].start - results[idx-1].burst) > 1;
                    if(showStartLabel) {
                        const startLabel = scene.add.text(x, ganttY + barHeight + 6, r.start, {
                            fontSize: '11px',
                            fontFamily: 'Arial Black',
                            color: '#000000',
                            stroke: '#ffffff',
                            strokeThickness: 2
                        }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(1003).setAlpha(0);
                        elements.push(startLabel);
                        
                        scene.tweens.add({ targets: startLabel, alpha: 1, duration: 300 });
                    }
                    
                    // End time - only for last
                    if(idx === results.length - 1) {
                        const endLabel = scene.add.text(x + w, ganttY + barHeight + 6, r.start + r.burst, {
                            fontSize: '11px',
                            fontFamily: 'Arial Black',
                            color: '#000000',
                            stroke: '#ffffff',
                            strokeThickness: 2
                        }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(1003).setAlpha(0);
                        elements.push(endLabel);
                        scene.tweens.add({ targets: endLabel, alpha: 1, duration: 300 });
                    }
                });
            });
            
            delay += 800;
        });
        
        scene.time.delayedCall(delay + 500, () => {
            const avgWT = (totalWT / results.length).toFixed(1);
            const avgTAT = (totalTAT / results.length).toFixed(1);
            
            // Cache results for modal
            cachedResults = results.map(r => ({
                id: r.id,
                wt: r.wt,
                tat: r.wt + r.burst
            }));
            
            // Show details button
            detailsBtn.setVisible(true);
            detailsBtnText.setVisible(true);
            
            // Always show summary in main box
            let resultStr = '📊 Results:\n';
            resultStr += `Total: ${results.length} processes\n\n`;
            resultStr += `Avg WT: ${avgWT}\n`;
            resultStr += `Avg TAT: ${avgTAT}`;
            resultsText.setText(resultStr);
            
            gameData.coins += 100;
            saveGame();
            scene.sound.play('star');
            
            const reward = scene.add.text(512, 500, '+100 🪙', {
                fontSize: '40px',
                fontFamily: 'Arial Black',
                color: '#FFD700',
                stroke: '#ff0000',
                strokeThickness: 7
            }).setOrigin(0.5).setScrollFactor(0).setDepth(1005).setScale(0);
            elements.push(reward);
            
            scene.tweens.add({
                targets: reward,
                scale: 1.5,
                duration: 300,
                ease: 'Back.easeOut'
            });
            
            scene.tweens.add({
                targets: reward,
                y: 400,
                alpha: 0,
                delay: 1000,
                duration: 1000,
                onComplete: () => reward.destroy()
            });
        });
    });
    startBtnG.on('pointerover', () => startBtnG.setAlpha(0.9));
    startBtnG.on('pointerout', () => startBtnG.setAlpha(1));
    startBtnG.setScrollFactor(0).setDepth(1002);
    elements.push(startBtnG);
    elements.push(scene.add.text(150, 570, '▶ START', {
        fontSize: '20px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
    
    // RESET button - red X block
    const resetBtnG = scene.add.graphics();
    resetBtnG.fillStyle(0xe74c3c, 1);
    resetBtnG.fillRect(270, 540, 180, 60);
    resetBtnG.lineStyle(5, 0x000000, 1);
    resetBtnG.strokeRect(270, 540, 180, 60);
    resetBtnG.fillStyle(0xff6b6b, 1);
    resetBtnG.fillRect(275, 545, 170, 22);
    resetBtnG.setInteractive(new Phaser.Geom.Rectangle(270, 540, 180, 60), Phaser.Geom.Rectangle.Contains);
    resetBtnG.on('pointerdown', () => {
        ganttGraphics.clear();
        processes = [];
        processList.setText('📋 Goombas: None\n(Click Add!)');
        resultsText.setText('Results:\n(Run to see!)');
        detailsBtn.setVisible(false);
        detailsBtnText.setVisible(false);
        cachedResults = [];
        
        // Reset scroll position
        listScrollY = 0;
        processList.y = 205;
        
        // Only remove Gantt-specific elements (labels, time markers)
        // Keep buttons and UI text
        const ganttLabels = [];
        elements.forEach((e, idx) => {
            // Check if it's a Gantt label (has text like P1, P2, or time numbers)
            if(e.type === 'Text' && e.text) {
                const txt = e.text.toString();
                if((txt.match(/^P\d+$/) || txt.match(/^\d+$/) || txt === 'TIME') && e.depth >= 1003) {
                    ganttLabels.push({elem: e, idx: idx});
                }
            }
        });
        
        // Remove in reverse order to maintain indices
        ganttLabels.reverse().forEach(({elem, idx}) => {
            elements.splice(idx, 1);
            elem.destroy();
        });
        
        scene.sound.play('pipe');
    });
    resetBtnG.on('pointerover', () => resetBtnG.setAlpha(0.9));
    resetBtnG.on('pointerout', () => resetBtnG.setAlpha(1));
    resetBtnG.setScrollFactor(0).setDepth(1002);
    elements.push(resetBtnG);
    elements.push(scene.add.text(360, 570, '🔄 RESET', {
        fontSize: '20px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003));
    
    // Details modal button on results box
    const detailsBtn = scene.add.graphics();
    detailsBtn.fillStyle(0x3498db, 1);
    detailsBtn.fillRoundedRect(755, 290, 200, 30, 8);
    detailsBtn.lineStyle(3, 0x000000, 1);
    detailsBtn.strokeRoundedRect(755, 290, 200, 30, 8);
    detailsBtn.setInteractive(new Phaser.Geom.Rectangle(755, 290, 200, 30), Phaser.Geom.Rectangle.Contains);
    let cachedResults = [];
    let detailsModal = null;
    
    detailsBtn.on('pointerdown', () => {
        if(cachedResults.length === 0) return;
        
        scene.sound.play('coin');
        
        // Create modal overlay
        const modalBg = scene.add.graphics();
        modalBg.fillStyle(0x000000, 0.8);
        modalBg.fillRect(0, 0, 1024, 768);
        modalBg.setScrollFactor(0).setDepth(2000);
        modalBg.setInteractive(new Phaser.Geom.Rectangle(0, 0, 1024, 768), Phaser.Geom.Rectangle.Contains);
        
        // Modal window
        const modal = scene.add.graphics();
        modal.fillStyle(0xffffff, 1);
        modal.fillRoundedRect(262, 150, 500, 450, 20);
        modal.lineStyle(8, 0x3498db, 1);
        modal.strokeRoundedRect(262, 150, 500, 450, 20);
        modal.setScrollFactor(0).setDepth(2001);
        
        // Title
        const modalTitle = scene.add.text(512, 180, '📊 Detailed Results', {
            fontSize: '28px',
            fontFamily: 'Arial Black',
            color: '#3498db',
            stroke: '#000000',
            strokeThickness: 5
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2002);
        
        // Scrollable results area background
        const scrollArea = scene.add.graphics();
        scrollArea.fillStyle(0xecf0f1, 1);
        scrollArea.fillRoundedRect(280, 220, 464, 310, 12);
        scrollArea.lineStyle(3, 0x000000, 1);
        scrollArea.strokeRoundedRect(280, 220, 464, 310, 12);
        scrollArea.setScrollFactor(0).setDepth(2001);
        
        // Mask for scrollable area
        const maskShape = scene.make.graphics();
        maskShape.fillStyle(0xffffff);
        maskShape.fillRect(280, 220, 464, 310);
        const scrollMask = maskShape.createGeometryMask();
        
        // Container for scrollable content
        const scrollContainer = scene.add.container(0, 0);
        scrollContainer.setScrollFactor(0).setDepth(2002);
        scrollContainer.setMask(scrollMask);
        
        // Results text with attractive formatting
        let detailStr = '';
        cachedResults.forEach((r, idx) => {
            detailStr += `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
            detailStr += `🎯 Process ${r.id}\n`;
            detailStr += `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
            detailStr += `⏱️  Waiting Time: ${r.wt}\n`;
            detailStr += `⏰  Turnaround Time: ${r.tat}\n`;
            if(idx < cachedResults.length - 1) detailStr += '\n';
        });
        
        const avgWT = (cachedResults.reduce((sum, r) => sum + r.wt, 0) / cachedResults.length).toFixed(1);
        const avgTAT = (cachedResults.reduce((sum, r) => sum + r.tat, 0) / cachedResults.length).toFixed(1);
        detailStr += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
        detailStr += `📊 SUMMARY\n`;
        detailStr += `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
        detailStr += `✨ Average Waiting Time: ${avgWT}\n`;
        detailStr += `⭐ Average Turnaround: ${avgTAT}`;
        
        const modalText = scene.add.text(300, 240, detailStr, {
            fontSize: '16px',
            fontFamily: 'Arial',
            color: '#2c3e50',
            lineSpacing: 6,
            wordWrap: { width: 420 },
            fontStyle: 'bold'
        });
        
        scrollContainer.add(modalText);
        
        // Scroll variables
        let scrollY = 0;
        const maxScroll = Math.max(0, modalText.height - 290);
        
        // Mouse wheel scrolling
        scrollArea.setInteractive(new Phaser.Geom.Rectangle(280, 220, 464, 310), Phaser.Geom.Rectangle.Contains);
        scrollArea.on('wheel', (pointer, deltaX, deltaY) => {
            scrollY += deltaY * 0.5;
            scrollY = Phaser.Math.Clamp(scrollY, 0, maxScroll);
            modalText.y = 240 - scrollY;
        });
        
        // Close button
        const closeBtn = scene.add.graphics();
        closeBtn.fillStyle(0xe74c3c, 1);
        closeBtn.fillRoundedRect(462, 555, 100, 40, 10);
        closeBtn.lineStyle(4, 0x000000, 1);
        closeBtn.strokeRoundedRect(462, 555, 100, 40, 10);
        closeBtn.setInteractive(new Phaser.Geom.Rectangle(462, 555, 100, 40), Phaser.Geom.Rectangle.Contains);
        closeBtn.on('pointerdown', () => {
            modalBg.destroy();
            modal.destroy();
            modalTitle.destroy();
            scrollArea.destroy();
            scrollContainer.destroy();
            maskShape.destroy();
            closeBtn.destroy();
            closeBtnText.destroy();
            scene.sound.play('pipe');
        });
        closeBtn.on('pointerover', () => closeBtn.setAlpha(0.9));
        closeBtn.on('pointerout', () => closeBtn.setAlpha(1));
        closeBtn.setScrollFactor(0).setDepth(2002);
        
        const closeBtnText = scene.add.text(512, 575, 'Close', {
            fontSize: '18px',
            fontFamily: 'Arial Black',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5).setScrollFactor(0).setDepth(2003);
    });
    
    detailsBtn.on('pointerover', () => detailsBtn.setAlpha(0.9));
    detailsBtn.on('pointerout', () => detailsBtn.setAlpha(1));
    detailsBtn.setScrollFactor(0).setDepth(1002);
    detailsBtn.setVisible(false);
    elements.push(detailsBtn);
    
    const detailsBtnText = scene.add.text(855, 305, '📊 Details', {
        fontSize: '12px',
        fontFamily: 'Arial Black',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 3
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1003);
    detailsBtnText.setVisible(false);
    elements.push(detailsBtnText);
}

function getScheduleExplanation(algo) {
    const exp = {
        'FCFS': '💬 First Come First Served: Goombas line up in order! Simple but can cause convoy effect.',
        'SJF': '💬 Shortest Job First: Smallest Goomba goes first! Great average time but big ones may starve.',
        'Round Robin': '💬 Round Robin: Each Goomba gets equal CPU time! Fair sharing prevents starvation.',
        'Priority': '💬 Priority Scheduling: Higher priority Goombas jump the queue! Important tasks first but low priority may starve.'
    };
    return exp[algo] || '';
}