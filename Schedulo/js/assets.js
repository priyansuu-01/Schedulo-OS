function createAssets(scene) {
    // Create more realistic human character sprites
    const h = scene.add.graphics();
    
    // Down facing (front view)
    // Hair - realistic shape
    h.fillStyle(0x5d4037, 1); // Darker brown hair
    h.fillEllipse(8, 2.5, 4, 3);
    h.fillRect(5, 2, 6, 2.5);
    // Face with better skin tone
    h.fillStyle(0xffd7b5, 1);
    h.fillEllipse(8, 5.5, 3.2, 3.5);
    // Eyes
    h.fillStyle(0x000000, 1);
    h.fillRect(6.5, 5, 1, 1);
    h.fillRect(9.5, 5, 1, 1);
    // Shirt with collar
    h.fillStyle(0x2980b9, 1);
    h.fillRect(6, 8, 4, 6);
    h.fillStyle(0x3498db, 1);
    h.fillTriangle(7, 8, 9, 8, 8, 9);
    // Arms
    h.fillStyle(0x2980b9, 1);
    h.fillRect(4.5, 9, 1.5, 4);
    h.fillRect(10, 9, 1.5, 4);
    // Hands
    h.fillStyle(0xffd7b5, 1);
    h.fillCircle(5.2, 13, 0.8);
    h.fillCircle(10.8, 13, 0.8);
    // Pants - darker
    h.fillStyle(0x1c2833, 1);
    h.fillRect(6.2, 14, 1.6, 1.5);
    h.fillRect(8.2, 14, 1.6, 1.5);
    // Shoes
    h.fillStyle(0x000000, 1);
    h.fillEllipse(7, 15.5, 1, 0.6);
    h.fillEllipse(9, 15.5, 1, 0.6);
    h.generateTexture('player_down', 16, 16);
    h.clear();
    
    // Up facing (back view)
    // Hair - back of head
    h.fillStyle(0x5d4037, 1);
    h.fillEllipse(8, 3, 4, 3.5);
    h.fillRect(5, 3, 6, 2);
    // Neck
    h.fillStyle(0xffd7b5, 1);
    h.fillRect(7, 6, 2, 1.5);
    // Shirt
    h.fillStyle(0x2980b9, 1);
    h.fillRect(6, 8, 4, 6);
    // Arms
    h.fillRect(4.5, 9, 1.5, 4);
    h.fillRect(10, 9, 1.5, 4);
    // Pants
    h.fillStyle(0x1c2833, 1);
    h.fillRect(6.2, 14, 1.6, 1.5);
    h.fillRect(8.2, 14, 1.6, 1.5);
    // Shoes
    h.fillStyle(0x000000, 1);
    h.fillEllipse(7, 15.5, 1, 0.6);
    h.fillEllipse(9, 15.5, 1, 0.6);
    h.generateTexture('player_up', 16, 16);
    h.clear();
    
    // Left facing (side view) - improved natural pose
    // Hair - fuller on side
    h.fillStyle(0x5d4037, 1);
    h.fillEllipse(6.5, 2.8, 3.8, 3);
    h.fillRect(4.5, 2.5, 4.5, 2.5);
    // Face with better shape
    h.fillStyle(0xffd7b5, 1);
    h.fillEllipse(6.8, 5.3, 2.8, 3.2);
    // Eye - bigger and more visible
    h.fillStyle(0x000000, 1);
    h.fillEllipse(6.5, 4.8, 1, 1);
    // Nose - small bump
    h.fillStyle(0xffc9a3, 1);
    h.fillCircle(8, 5.5, 0.6);
    // Ear - visible
    h.fillStyle(0xffc9a3, 1);
    h.fillEllipse(8.5, 5.3, 0.9, 1.3);
    // Neck
    h.fillStyle(0xffd7b5, 1);
    h.fillRect(6.5, 7.5, 1.5, 1);
    // Shirt with collar
    h.fillStyle(0x2980b9, 1);
    h.fillRect(5.5, 8.5, 4, 5.5);
    h.fillStyle(0x3498db, 1);
    h.fillRect(5.5, 8.5, 4, 0.8);
    // Arm - closer to body, not sticking out
    h.fillStyle(0x2980b9, 1);
    h.fillRect(5, 9, 1, 3.5);
    // Hand - smaller, natural
    h.fillStyle(0xffd7b5, 1);
    h.fillCircle(5.5, 12.8, 0.7);
    // Pants
    h.fillStyle(0x1c2833, 1);
    h.fillRect(6, 14, 2.5, 1.5);
    // Shoe - side view
    h.fillStyle(0x000000, 1);
    h.fillEllipse(7.2, 15.6, 1.3, 0.7);
    h.generateTexture('player_left', 16, 16);
    h.clear();
    
    // Right facing (side view) - improved natural pose
    // Hair - fuller on side
    h.fillStyle(0x5d4037, 1);
    h.fillEllipse(9.5, 2.8, 3.8, 3);
    h.fillRect(7, 2.5, 4.5, 2.5);
    // Face with better shape
    h.fillStyle(0xffd7b5, 1);
    h.fillEllipse(9.2, 5.3, 2.8, 3.2);
    // Eye - bigger and more visible
    h.fillStyle(0x000000, 1);
    h.fillEllipse(9.5, 4.8, 1, 1);
    // Nose - small bump
    h.fillStyle(0xffc9a3, 1);
    h.fillCircle(8, 5.5, 0.6);
    // Ear - visible
    h.fillStyle(0xffc9a3, 1);
    h.fillEllipse(7.5, 5.3, 0.9, 1.3);
    // Neck
    h.fillStyle(0xffd7b5, 1);
    h.fillRect(8, 7.5, 1.5, 1);
    // Shirt with collar
    h.fillStyle(0x2980b9, 1);
    h.fillRect(6.5, 8.5, 4, 5.5);
    h.fillStyle(0x3498db, 1);
    h.fillRect(6.5, 8.5, 4, 0.8);
    // Arm - closer to body, not sticking out
    h.fillStyle(0x2980b9, 1);
    h.fillRect(10, 9, 1, 3.5);
    // Hand - smaller, natural
    h.fillStyle(0xffd7b5, 1);
    h.fillCircle(10.5, 12.8, 0.7);
    // Pants
    h.fillStyle(0x1c2833, 1);
    h.fillRect(7.5, 14, 2.5, 1.5);
    // Shoe - side view
    h.fillStyle(0x000000, 1);
    h.fillEllipse(8.8, 15.6, 1.3, 0.7);
    h.generateTexture('player_right', 16, 16);
    h.clear();
    
    // Create walk animation frames with leg movement
    for(let dir of ['down', 'up', 'left', 'right']) {
        const h2 = scene.add.graphics();
        
        if(dir === 'down') {
            // Hair
            h2.fillStyle(0x5d4037, 1);
            h2.fillEllipse(8, 2.5, 4, 3);
            h2.fillRect(5, 2, 6, 2.5);
            // Face
            h2.fillStyle(0xffd7b5, 1);
            h2.fillEllipse(8, 5.5, 3.2, 3.5);
            // Eyes
            h2.fillStyle(0x000000, 1);
            h2.fillRect(6.5, 5, 1, 1);
            h2.fillRect(9.5, 5, 1, 1);
            // Shirt
            h2.fillStyle(0x2980b9, 1);
            h2.fillRect(6, 8, 4, 6);
            h2.fillStyle(0x3498db, 1);
            h2.fillTriangle(7, 8, 9, 8, 8, 9);
            // Arms
            h2.fillStyle(0x2980b9, 1);
            h2.fillRect(4.5, 9, 1.5, 4);
            h2.fillRect(10, 9, 1.5, 4);
            // Hands
            h2.fillStyle(0xffd7b5, 1);
            h2.fillCircle(5.2, 13, 0.8);
            h2.fillCircle(10.8, 13, 0.8);
            // Pants - walking position
            h2.fillStyle(0x1c2833, 1);
            h2.fillRect(6, 14, 1.6, 1.5);
            h2.fillRect(8.5, 14, 1.6, 1.5);
            // Shoes
            h2.fillStyle(0x000000, 1);
            h2.fillEllipse(6.8, 15.5, 1, 0.6);
            h2.fillEllipse(9.2, 15.5, 1, 0.6);
        } else if(dir === 'up') {
            // Back hair
            h2.fillStyle(0x5d4037, 1);
            h2.fillEllipse(8, 3, 4, 3.5);
            h2.fillRect(5, 3, 6, 2);
            // Neck
            h2.fillStyle(0xffd7b5, 1);
            h2.fillRect(7, 6, 2, 1.5);
            // Shirt
            h2.fillStyle(0x2980b9, 1);
            h2.fillRect(6, 8, 4, 6);
            // Arms
            h2.fillRect(4.5, 9, 1.5, 4);
            h2.fillRect(10, 9, 1.5, 4);
            // Pants - walking
            h2.fillStyle(0x1c2833, 1);
            h2.fillRect(6, 14, 1.6, 1.5);
            h2.fillRect(8.5, 14, 1.6, 1.5);
            // Shoes
            h2.fillStyle(0x000000, 1);
            h2.fillEllipse(6.8, 15.5, 1, 0.6);
            h2.fillEllipse(9.2, 15.5, 1, 0.6);
        } else if(dir === 'left') {
            // Side view walking - natural pose
            h2.fillStyle(0x5d4037, 1);
            h2.fillEllipse(6.5, 2.8, 3.8, 3);
            h2.fillRect(4.5, 2.5, 4.5, 2.5);
            h2.fillStyle(0xffd7b5, 1);
            h2.fillEllipse(6.8, 5.3, 2.8, 3.2);
            h2.fillStyle(0x000000, 1);
            h2.fillEllipse(6.5, 4.8, 1, 1);
            h2.fillStyle(0xffc9a3, 1);
            h2.fillCircle(8, 5.5, 0.6);
            h2.fillEllipse(8.5, 5.3, 0.9, 1.3);
            h2.fillStyle(0xffd7b5, 1);
            h2.fillRect(6.5, 7.5, 1.5, 1);
            h2.fillStyle(0x2980b9, 1);
            h2.fillRect(5.5, 8.5, 4, 5.5);
            h2.fillStyle(0x3498db, 1);
            h2.fillRect(5.5, 8.5, 4, 0.8);
            h2.fillStyle(0x2980b9, 1);
            h2.fillRect(5, 9, 1, 3.5);
            h2.fillStyle(0xffd7b5, 1);
            h2.fillCircle(5.5, 12.8, 0.7);
            h2.fillStyle(0x1c2833, 1);
            h2.fillRect(6, 14, 2.5, 1.5);
            h2.fillStyle(0x000000, 1);
            h2.fillEllipse(7.2, 15.6, 1.3, 0.7);
        } else {
            // Right side walking - natural pose
            h2.fillStyle(0x5d4037, 1);
            h2.fillEllipse(9.5, 2.8, 3.8, 3);
            h2.fillRect(7, 2.5, 4.5, 2.5);
            h2.fillStyle(0xffd7b5, 1);
            h2.fillEllipse(9.2, 5.3, 2.8, 3.2);
            h2.fillStyle(0x000000, 1);
            h2.fillEllipse(9.5, 4.8, 1, 1);
            h2.fillStyle(0xffc9a3, 1);
            h2.fillCircle(8, 5.5, 0.6);
            h2.fillEllipse(7.5, 5.3, 0.9, 1.3);
            h2.fillStyle(0xffd7b5, 1);
            h2.fillRect(8, 7.5, 1.5, 1);
            h2.fillStyle(0x2980b9, 1);
            h2.fillRect(6.5, 8.5, 4, 5.5);
            h2.fillStyle(0x3498db, 1);
            h2.fillRect(6.5, 8.5, 4, 0.8);
            h2.fillStyle(0x2980b9, 1);
            h2.fillRect(10, 9, 1, 3.5);
            h2.fillStyle(0xffd7b5, 1);
            h2.fillCircle(10.5, 12.8, 0.7);
            h2.fillStyle(0x1c2833, 1);
            h2.fillRect(7.5, 14, 2.5, 1.5);
            h2.fillStyle(0x000000, 1);
            h2.fillEllipse(8.8, 15.6, 1.3, 0.7);
        }
        
        h2.generateTexture(`player_${dir}2`, 16, 16);
        h2.destroy();
    }
    h.destroy();
}