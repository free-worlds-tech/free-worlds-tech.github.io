function readyInterface() {

}

readyInterface();

let force = new Force();
force.name = "Fox Patrol";


bindElementTextById("force-name-header", force, "name");
bindPropertyToInput("force-name-input", force, "name");
