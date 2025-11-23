import BootScene from './scenes/BootScene.js';
import GameScene from './scenes/GameScene.js';
import ResultScene from './scenes/ResultScene.js';

const config = {
    type: Phaser.CANVAS,
    width: 1920,
    height: 1800,
    parent: 'phaser-game',
    backgroundColor: '#f4e4bc',
    scene: [BootScene, GameScene, ResultScene]
};

new Phaser.Game(config);