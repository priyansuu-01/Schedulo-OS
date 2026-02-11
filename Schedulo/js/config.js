let gameData = { coins: 0, stars: 0, playerName: '' };
if(localStorage.getItem('marioSchedulo')) {
    gameData = JSON.parse(localStorage.getItem('marioSchedulo'));
}

function saveGame() {
    localStorage.setItem('marioSchedulo', JSON.stringify(gameData));
}

const ENEMY_COLORS = [0xD84B3C, 0x4CAF50, 0xFFEB3B, 0xFF9800, 0x9C27B0, 0x00BCD4];

const txt = (size, color = '#ffffff') => ({
    fontSize: `${size}px`,
    fontFamily: 'Arial Black',
    color: color,
    stroke: '#000000',
    strokeThickness: Math.max(4, size/6)
});

function createSounds(scene) {
    const ctx = scene.sound.context;
    
    const coin = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate);
    const coinData = coin.getChannelData(0);
    for(let i = 0; i < coinData.length; i++) {
        const t = i / ctx.sampleRate;
        coinData[i] = Math.sin(2 * Math.PI * 988 * t) * 0.3 * Math.exp(-t * 8) + Math.sin(2 * Math.PI * 1319 * t) * 0.2 * Math.exp(-t * 10);
    }
    scene.cache.audio.add('coin', coin);
    
    const jump = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
    const jumpData = jump.getChannelData(0);
    for(let i = 0; i < jumpData.length; i++) {
        const t = i / ctx.sampleRate;
        jumpData[i] = Math.sin(2 * Math.PI * (600 - t * 800) * t) * 0.2 * Math.exp(-t * 5);
    }
    scene.cache.audio.add('jump', jump);
    
    const power = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    const powerData = power.getChannelData(0);
    for(let i = 0; i < powerData.length; i++) {
        const t = i / ctx.sampleRate;
        powerData[i] = Math.sin(2 * Math.PI * (523 + t * 200) * t) * 0.2 * Math.exp(-t * 3);
    }
    scene.cache.audio.add('powerup', power);
    
    const star = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
    const starData = star.getChannelData(0);
    for(let i = 0; i < starData.length; i++) {
        const t = i / ctx.sampleRate;
        starData[i] = Math.sin(2 * Math.PI * 1047 * t) * 0.3 * Math.exp(-t * 4) + Math.sin(2 * Math.PI * 1319 * t) * 0.2 * Math.exp(-t * 5);
    }
    scene.cache.audio.add('star', star);
    
    const pipe = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate);
    const pipeData = pipe.getChannelData(0);
    for(let i = 0; i < pipeData.length; i++) {
        const t = i / ctx.sampleRate;
        pipeData[i] = Math.sin(2 * Math.PI * (800 - t * 400) * t) * 0.25 * Math.exp(-t * 4);
    }
    scene.cache.audio.add('pipe', pipe);
    
    const music = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const musicData = music.getChannelData(0);
    const notes = [523, 659, 784, 1047, 784, 659, 523, 392];
    for(let i = 0; i < musicData.length; i++) {
        const t = i / ctx.sampleRate;
        const noteIdx = Math.floor(t * 2) % notes.length;
        musicData[i] = Math.sin(2 * Math.PI * notes[noteIdx] * t) * 0.08 * Math.sin(Math.PI * (t % 0.5) * 2);
    }
    scene.cache.audio.add('music', music);
}

let player, cursors, keyE, starText, nameText, hintText, instructionText, inUI = false;
let nearCastle = false, nearTower = false, simulatorOverlay = null;