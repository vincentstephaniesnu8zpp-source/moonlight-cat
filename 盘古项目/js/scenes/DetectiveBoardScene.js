export default class DetectiveBoardScene
extends Phaser.Scene{

    constructor(){
        super("DetectiveBoard");
    }

    create(){

        this.add.rectangle(
            160,
            90,
            320,
            180,
            0x1a1410
        );

        this.add.text(
            160,
            15,
            "MEMORY BOARD",
            {
                fontSize:"12px",
                color:"#ffffff"
            }
        ).setOrigin(0.5);

        this.createClues();

        this.add.text(
            160,
            165,
            "SPACE to continue",
            {
                fontSize:"8px",
                color:"#cccccc"
            }
        ).setOrigin(0.5);

        this.input.keyboard.once(
            "keydown-SPACE",
            ()=>{
                this.scene.start("Village");
            }
        );
    }

    createClues(){

        const bell =
            localStorage.getItem(
                "clue_bell"
            );

        this.add.rectangle(
            80,
            80,
            70,
            30,
            0x333333
        );

        this.add.text(
            80,
            80,
            bell
            ? "Bell"
            : "???",
            {
                fontSize:"10px",
                color:"#ffffff"
            }
        ).setOrigin(0.5);

        this.add.rectangle(
            240,
            80,
            70,
            30,
            0x333333
        );

        this.add.text(
            240,
            80,
            "White Cat",
            {
                fontSize:"10px",
                color:"#ffffff"
            }
        ).setOrigin(0.5);

        this.add.line(
            0,
            0,
            115,
            80,
            205,
            80,
            0xffffff
        );
    }
}