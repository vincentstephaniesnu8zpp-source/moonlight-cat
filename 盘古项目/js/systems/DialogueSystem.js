export default class DialogueSystem {

    constructor(scene){

        this.scene = scene;

        this.active = false;

        this.currentText = "";
        this.displayText = "";

        this.charIndex = 0;

        this.typingSpeed = 25;

        this.resolveDialog = null;

        this.typingEvent = null;

        this.createUI();
    }

    createUI(){

        const w = this.scene.scale.width;
        const h = this.scene.scale.height;

        this.container =
            this.scene.add.container(0,0);

        this.container.setDepth(999);

        const bg =
            this.scene.add.rectangle(
                w/2,
                h-40,
                w-8,
                70,
                0x000000,
                0.9
            );

        const nameBg =
            this.scene.add.rectangle(
                55,
                h-78,
                80,
                16,
                0x223355
            );

        this.nameText =
            this.scene.add.text(
                18,
                h-84,
                "",
                {
                    fontSize:"10px",
                    color:"#ffffff"
                }
            );

        this.text =
            this.scene.add.text(
                15,
                h-65,
                "",
                {
                    fontSize:"10px",
                    color:"#ffffff",
                    wordWrap:{
                        width:w-30
                    }
                }
            );

        this.indicator =
            this.scene.add.text(
                w-18,
                h-18,
                "▼",
                {
                    fontSize:"10px",
                    color:"#ffffff"
                }
            );

        this.container.add([
            bg,
            nameBg,
            this.nameText,
            this.text,
            this.indicator
        ]);

        this.container.setVisible(false);

        this.spaceKey =
            this.scene.input.keyboard.addKey(
                Phaser.Input.Keyboard.KeyCodes.SPACE
            );
    }

    show(dialog){

        return new Promise(resolve=>{

            this.resolveDialog = resolve;

            this.active = true;

            this.container.setVisible(true);

            this.nameText.setText(
                dialog.name
            );

            this.currentText =
                dialog.text;

            this.displayText = "";

            this.charIndex = 0;

            this.text.setText("");

            this.startTyping();
        });
    }

    startTyping(){

        if(this.typingEvent){

            this.typingEvent.remove();
        }

        this.typingEvent =
            this.scene.time.addEvent({

                delay:this.typingSpeed,

                repeat:
                    this.currentText.length-1,

                callback:()=>{

                    this.displayText +=
                        this.currentText[
                            this.charIndex
                        ];

                    this.charIndex++;

                    this.text.setText(
                        this.displayText
                    );
                }

            });
    }

    next(){

        if(!this.active) return;

        if(
            this.charIndex <
            this.currentText.length
        ){

            if(this.typingEvent){

                this.typingEvent.remove();
            }

            this.charIndex =
                this.currentText.length;

            this.text.setText(
                this.currentText
            );

            return;
        }

        this.active = false;

        this.container.setVisible(false);

        if(this.resolveDialog){

            const callback =
                this.resolveDialog;

            this.resolveDialog = null;

            callback();
        }
    }

    update(){

        if(
            Phaser.Input.Keyboard.JustDown(
                this.spaceKey
            )
        ){

            this.next();
        }
    }
}