export default class BootScene extends Phaser.Scene{

    constructor(){
        super("Boot");
    }

    create(){

        this.add.rectangle(
            160,
            90,
            320,
            180,
            0x05070a
        );

        this.add.text(
            160,
            70,
            "THE SEVENTH MOONLIGHT",
            {
                fontSize:"12px",
                color:"#ffffff"
            }
        ).setOrigin(0.5);

        this.add.text(
            160,
            100,
            "Press SPACE",
            {
                fontSize:"8px",
                color:"#aaaaaa"
            }
        ).setOrigin(0.5);

        this.input.keyboard.once(
            "keydown-SPACE",
            ()=>{
                this.scene.start("Village");
            }
        );
    }
}