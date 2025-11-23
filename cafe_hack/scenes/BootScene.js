export default class BootScene extends Phaser.Scene {
    constructor() {
        super('Boot');
    }

    preload() {
        // Load background image
        // this.load.image('cafe', './assets/cafe.gif');
        this.load.spritesheet('cafe', './assets/cafe.png', {
            frameWidth: 1920,
            frameHeight: 1000
        });

        // terminal
        this.load.image('terminal', './assets/terminal.png');
        
        // gameend 
        this.load.image('gameend', './assets/gameend.gif');
    }

    create() {
        this.scene.start('Game');
    }
}