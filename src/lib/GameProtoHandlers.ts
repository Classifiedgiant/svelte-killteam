import { GameStates } from "$lib/proto/messages";
import { GameState, Level, Zone, Point, Army, Operator} from "$lib/GameState.svelte";

// GLTF loader
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
const loader = new GLTFLoader();

type EventName = NonNullable<GameStates.ServerMessage["payload"]>;

type ProtoHandlers = {
};

async function loadLevel(levelName: string)
{
    const gltf = await loader.loadAsync("/models/level/"+levelName);
    const spawn1 = gltf.scene.getObjectByName("SpawnArea_1")!;
    const spawn2 = gltf.scene.getObjectByName("SpawnArea_2")!;

    console.log("Found spawn1", spawn1);
    console.log("Found spawn2", spawn2);

    const level = new Level();
    level.SpawnArea1 = spawn1;
    level.SpawnArea2 = spawn2;
    level.model = gltf.scene
    return  level;
}

async function loadArmy(modelName: string)
{
    const gltf = await loader.loadAsync("/models/operatives/"+modelName);

    // TODO: Currently I know we are loading one model
    const model = new Operator();
    model.model = gltf.scene!;


    const army = new Army();
    army.Operatives.push(model);
    return army;

}

export const handlers: ProtoHandlers = {
    // starts the game
    async startGame(gameState, msg) {
        console.log("Both players joined...");

        // TODO: use the msg details to load level

        gameState.level = await loadLevel(msg!.level!.model!.modelPath!);
        // TODO: Just need to load the operatives. Don't need them on the scene graph yet
        gameState.army1 = await loadArmy(msg!.player1Army!.operative!.at(0)!.model!.modelPath!);
        gameState.army2 = await loadArmy(msg!.player2Army!.operative!.at(0)!.model!.modelPath!);
        gameState.stateName = "StartGame";

        console.log("All Player data processed");
    },

    waitingForPlayer(gameState, msg) {
        console.log("Waiting for Player...");
    }
};
