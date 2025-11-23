export default class ResultScene extends Phaser.Scene {
    constructor() {
        super('Result');
    }

    screenRatioToCoor(ratio_x, ratio_y) {
        const SCREEN_WIDTH = this.scale.width;
        const SCREEN_HEIGHT = this.scale.height;
        return {x:SCREEN_WIDTH * ratio_x, y:SCREEN_HEIGHT * ratio_y};
    }

    create(data) {
        let { score, statistics } = data;
        // statistics = {
        //     HTTP: 5,
        //     HTTPS: 6,
        //     IPsec: 2,
        //     FTP: 2,
        // }

        const titleLoc = this.screenRatioToCoor(425/800, 50/660);
        this.add.text(titleLoc.x, titleLoc.y, '遊戲結束！', {
            fontSize: `${Math.round(this.scale.width*0.05)}px`,
            color: '#2c3e50',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        const scoreLoc = this.screenRatioToCoor(400/800, 100/660);
        this.add.text(scoreLoc.x, scoreLoc.y, `你成功竊取了 ${score} 個不安全的網絡流量`, {
            fontSize: `${Math.round(this.scale.width*0.035)}px`,
            color: '#e74c3c',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // Bar chart
        const barSize = this.screenRatioToCoor(0.1625, 200/660);
        const BAR_WIDTH = barSize.x;
        const BAR_HEIGHT = barSize.y;
        const protocols = ['HTTP', 'HTTPS', 'IPsec', 'FTP'];
        const maxVal = Math.max(...Object.values(statistics), 1);

        for(let col = 0 ; col < 4 ; col++){

            const getGridPosition = (col) => {
                // return this.screenRatioToCoor(0.5 - 0.4 + (0.1625+0.05) * col, 0.23);
                return this.screenRatioToCoor(0.5 - 0.425 + 0.025 +  0.1625 / 2 + (0.1625+0.05) * col, 0.23);
            }
    
            const barLoc = getGridPosition(col);
            const barValue = statistics[protocols[col]] || 0;
            const barHeight = (barValue / maxVal) * BAR_HEIGHT;
            const bar = this.add.rectangle(barLoc.x , barLoc.y + BAR_HEIGHT - barHeight, BAR_WIDTH, barHeight, 0xf39c12).setOrigin(0.5,0);
            this.add.text(barLoc.x, barLoc.y + BAR_HEIGHT * 1.05 , protocols[col], {
                fontSize: `${Math.round(this.scale.width*0.035)}px`,
                color: '#333'
            }).setOrigin(0.5, 0);
        }

        const title2Loc = this.screenRatioToCoor(400/800, 420/660);
        this.add.text(title2Loc.x, title2Loc.y, '被竊取數據者所使用的網絡協議', {
            fontSize: `${Math.round(this.scale.width*0.025)}px`,
            fontFamily: 'Arial',
            color: '#7f8c8d'
        }).setOrigin(0.5);

        // Key lesson
        const lessonLoc = this.screenRatioToCoor(400/800, 470/660);
        this.add.text(lessonLoc.x, lessonLoc.y, '結論：HTTPS, IPsec 比 HTTP, FTP 安全！', {
            fontSize: `${Math.round(this.scale.width*0.035)}px`,
            color: '#27ae60',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // Replay button
        const replayLoc = this.screenRatioToCoor(400/800, 530/660);
        const padding = this.screenRatioToCoor(8/800, 10/660);
        const replayBtn = this.add.text(replayLoc.x, replayLoc.y, '重新玩', {
            fontSize: `${Math.round(this.scale.width*0.035)}px`,
            backgroundColor: '#3498db',
            padding: { left: padding.x, right: padding.x, top: padding.y, bottom: padding.y },
            color: '#fff'
        }).setOrigin(0.5).setInteractive();

        replayBtn.on('pointerdown', () => {
            this.scene.start('Game');
        });
    }
}