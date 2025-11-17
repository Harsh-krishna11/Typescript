//literal types

//string literal type
type Direction = "up" | "down" | "left" | "right";

let moveDirection: Direction = "up";

function move(direction: Direction) {
    console.log(`Moving ${direction}`);
}

move("down");

//number literal type
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;
let roll: DiceRoll = 4;

function rollDice(roll: DiceRoll) {
    console.log(`You rolled a ${roll}`);
}

rollDice(4);

//boolean literal type
type Toggle = true | false;
let toggle: Toggle = true;
function setToggle(state: Toggle) {
    console.log(`Toggle is set to ${state}`);
}

setToggle(true);

//literal type with union
type Status = "success" | "error" | 404 |{ retry: boolean };

let responseStatus: Status = "success";

function handleResponse(status: Status) {
    if (status === "success") {
        console.log("Success");
    } else if (status === "error") {
        console.log("Error");
    } else {
        console.log("Not Found");
    }
}


type takeAction = "start" | "stop" | "pause";

function performAction(action: takeAction) {
    switch (action) {
        case "start":
            console.log("Action started");
            break;
        case "stop":
            console.log("Action stopped");
            break;
        case "pause":
            console.log("Action paused");
            break;
        default:
            console.log("Invalid action");
            break;
    }   
}


performAction("start");
performAction("pause");
// performAction("resume"); // Error: Argument of type '"resume"' is not assignable to parameter of type 'takeAction'.






interface ButtonConfig {
    size: "small" | "medium" | "large";
    color: "primary" | "secondary" | "tertiary";
    disabled: boolean;
}

const myButton: ButtonConfig = {
    size: "medium",
    color: "primary",
    disabled: false
};