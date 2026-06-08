import DialogueSystem
from "../systems/DialogueSystem.js";

export default class VillageScene extends Phaser.Scene {

    constructor() {
        super("Village");
    }

    create() {

        this.createWorld();
        this.createPlayer();
        this.createCat();
        this.createUI();

        // 方向键
        this.cursors =
            this.input.keyboard.createCursorKeys();

        // WASD
        this.keys =
            this.input.keyboard.addKeys(
                "W,A,S,D"
            );

        // 互动键(E)
        this.interactKey =
            this.input.keyboard.addKey(
                Phaser.Input.Keyboard.KeyCodes.E
            );

        // 对话系统
        this.dialogue =
            new DialogueSystem(this);

        this.isDialoguePlaying = false;

        this.catFound = false;

        // 首次进入播放开场剧情
        if (
            !localStorage.getItem(
                "intro_seen"
            )
        ) {
            this.playIntro();
        }
    }

    async playIntro() {

        this.isDialoguePlaying = true;

        await this.dialogue.show({
            name: "Narrator",
            text: "2085. The city never sleeps."
        });

        await this.dialogue.show({
            name: "Narrator",
            text: "Gigantic towers block the moonlight."
        });

        await this.dialogue.show({
            name: "Old Man",
            text: "Another sleepless night..."
        });

        await this.dialogue.show({
            name: "Old Man",
            text: "Hm? A cat?"
        });

        localStorage.setItem(
            "intro_seen",
            "true"
        );

        this.isDialoguePlaying = false;
    }

    createWorld() {

        this.add.rectangle(
            160,
            90,
            320,
            180,
            0x0d1220
        );

        // 高楼
        for (let i = 0; i < 10; i++) {

            this.add.rectangle(
                20 + i * 30,
                40,
                20,
                80,
                0x18233b
            );
        }

        // 月亮
        this.add.circle(
            250,
            30,
            25,
            0xffffdd,
            0.15
        );

        this.add.text(
            10,
            10,
            "Cyber Urban Village - 2085",
            {
                fontSize: "8px",
                color: "#cccccc"
            }
        );
    }

    createPlayer() {

        this.player =
            this.add.rectangle(
                80,
                120,
                8,
                12,
                0x55ccff
            );
    }

    createCat() {

        this.cat =
            this.add.rectangle(
                220,
                120,
                10,
                8,
                0xffffff
            );
    }

    createUI() {

        this.message =
            this.add.text(
                10,
                160,
                "",
                {
                    fontSize: "8px",
                    color: "#ffffff"
                }
            );
    }

    update() {

        // 对话系统更新
        this.dialogue.update();

        // 对话期间禁止移动
        if (
            this.isDialoguePlaying
        ) {
            return;
        }

        const speed = 1.5;

        // 左
        if (
            this.keys.A.isDown ||
            this.cursors.left.isDown
        ) {
            this.player.x -= speed;
        }

        // 右
        if (
            this.keys.D.isDown ||
            this.cursors.right.isDown
        ) {
            this.player.x += speed;
        }

        // 上
        if (
            this.keys.W.isDown ||
            this.cursors.up.isDown
        ) {
            this.player.y -= speed;
        }

        // 下
        if (
            this.keys.S.isDown ||
            this.cursors.down.isDown
        ) {
            this.player.y += speed;
        }

        // 与白猫距离
        const distance =
            Phaser.Math.Distance.Between(
                this.player.x,
                this.player.y,
                this.cat.x,
                this.cat.y
            );

        if (distance < 18) {

            this.message.setText(
                "[E] Observe the white cat"
            );

            if (
                Phaser.Input.Keyboard.JustDown(
                    this.interactKey
                )
            ) {

                this.triggerCatEvent();
            }

        } else {

            this.message.setText("");
        }
    }

    async triggerCatEvent() {

        if (this.catFound) {
            return;
        }

        this.catFound = true;

        this.isDialoguePlaying = true;

        await this.dialogue.show({
            name: "Old Man",
            text: "Why does this cat feel familiar?"
        });

        await this.dialogue.show({
            name: "Old Man",
            text: "Wait... what is that?"
        });

        localStorage.setItem(
            "clue_bell",
            "true"
        );

        await this.dialogue.show({
            name: "System",
            text: "Clue acquired: Bell"
        });

        this.scene.start(
            "DetectiveBoard"
        );
    }
}