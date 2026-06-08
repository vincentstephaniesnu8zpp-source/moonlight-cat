import BootScene from "./scenes/BootScene.js";
import VillageScene from "./scenes/VillageScene.js";
import DetectiveBoardScene from "./scenes/DetectiveBoardScene.js";

const config = {

    type: Phaser.AUTO,

    parent:"game",

    width:320,
    height:180,

    zoom:4,

    backgroundColor:"#05070a",

    pixelArt:true,

    scene:[
        BootScene,
        VillageScene,
        DetectiveBoardScene
    ]
};

new Phaser.Game(config);