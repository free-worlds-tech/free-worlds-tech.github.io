function initializeInterface(force) {
    const appContainer = document.getElementById("app-content");

    const forceNameHeader = document.createElement("h3");
    bindElementText(forceNameHeader, force, "name");
    appContainer.appendChild(forceNameHeader);

    const forceSubheader = document.createElement("div");
    forceSubheader.classList.add("minor");
    const forceUnitCount = document.createElement("span");
    bindElementText(forceUnitCount, force, "unitCount", (value) => {
        if (value == 0) {
            return "no units";
        } else if (value == 1) {
            return "1 unit";
        } else {
            return `${value} units`;
        }
    });
    forceSubheader.appendChild(forceUnitCount);
    forceSubheader.append(" • ");
    const forceBattleValue = document.createElement("span");
    bindElementText(forceBattleValue, force, "battleValue", (value) => {
        return `${value.toLocaleString("en-us")} BV`;
    });
    forceSubheader.appendChild(forceBattleValue);
    forceSubheader.append(" • ");
    const forceBattlefieldSupportPoints = document.createElement("span");
    bindElementText(forceBattlefieldSupportPoints, force, "battlefieldSupportPoints", (value) => {
        return `${value.toLocaleString("en-us")} BSP`;
    });
    forceSubheader.appendChild(forceBattlefieldSupportPoints);
    appContainer.appendChild(forceSubheader);

    const forceCommands = [
        { icon: "edit_note", tooltip: "Force Properties", action: () => showForceProperties(detailsPane, force) },
        { icon: "docs_add_on", tooltip: "Add Formation", action: () => showNewFormationProperties(detailsPane, force) },
        { icon: "print", tooltip: "Print Force", disabled: true, action: () => {} },
        { icon: "markdown_copy", tooltip: "Copy as Markdown", disabled: true, action: () => {} }
    ];
    const forceToolbar = createToolbar(forceCommands);
    appContainer.appendChild(forceToolbar);

    const twoColumnContent = document.createElement("div");
    twoColumnContent.classList.add("adaptive-two-column");
    appContainer.appendChild(twoColumnContent);

    const forceSummary = document.createElement("div");
    twoColumnContent.appendChild(forceSummary);

    const detailsPane = document.createElement("div");
    detailsPane.classList.add("form");
    twoColumnContent.appendChild(detailsPane);

    force.forEachFormation(formation => {
        const formationSummary = createFormationSummary(force, formation, detailsPane);
        forceSummary.appendChild(formationSummary);

        force.addPropertyObserver("formations", e => {
            if (e.remove == formation) {
                formationSummary.remove();
            }
        });
    });

    force.addPropertyObserver("formations", e => {
        if (e.add != undefined) {
            const formationSummary = createFormationSummary(force, e.add, detailsPane);
            forceSummary.insertBefore(formationSummary, forceSummary.lastChild);

            force.addPropertyObserver("formations", e2 => {
                if (e2.remove == e.add) {
                    formationSummary.remove();
                }
            });
        }
    });

    const supportDetails = document.createElement("details");
    supportDetails.open = true;

    const supportSummary = document.createElement("summary");
    supportSummary.innerText = "Battlefield Support";
    supportDetails.appendChild(supportSummary);

    const supportCommands = [
        { icon: "destruction", tooltip: "Add Strike", disabled: true, command: () => {} },
        { icon: "local_shipping", tooltip: "Add Asset", disabled: true, command: () => {} },
        { icon: "travel", tooltip: "Add Air Asset", disabled: true, command: () => {} }
    
    ];
    const supportToolbar = createToolbar(supportCommands);
    supportDetails.appendChild(supportToolbar);
    forceSummary.appendChild(supportDetails);
 
    showForceProperties(detailsPane, force);
}

function createToolbar(commands) {
    const toolbar = document.createElement("div");
    toolbar.classList.add("toolbar");
    commands.forEach(command => {
        const button = document.createElement("button");
        const span = document.createElement("span");
        span.classList.add("material-symbols-outlined");
        span.innerText = command.icon;
        button.appendChild(span);
        button.title = command.tooltip;
        button.addEventListener("click", () => command.action());
        if (command.disabled) {
            button.disabled = true;
        }
        toolbar.appendChild(button);
    });
    return toolbar;
}

function createSkillSelect(unit, skill) {
    const select = document.createElement("select");
    for (skillLevel = 0; skillLevel <= 8; skillLevel++) {
        const option = document.createElement("option");
        option.value = `${skillLevel}`;
        option.innerText = `${skillLevel}`;
        if (skillLevel == unit[skill]) {
            option.selected = true;
        }
        select.appendChild(option);
    }
    select.addEventListener("change", () => {
        const level = Number.parseInt(select.value);
        unit[skill] = level;
    });
    return select;
}

function createFormationSummary(force, formation, detailsPane) {
    const details = document.createElement("details");
    details.open = true;

    const summary = document.createElement("summary");
    bindElementText(summary, formation, "name");
    details.appendChild(summary);

    const formationCommands = [
        { icon: "edit_note", tooltip: "Formation Properties", action: () => showFormationProperties(detailsPane, formation) },
        { icon: "add", tooltip: "Add Unit", action: () => showAddUnitToFormation(detailsPane, formation) },
        { icon: "delete", tooltip: "Delete Formation", action: () => showDeleteFormationConfirmation(detailsPane, force, formation) }
    ];
    const formationToolbar = createToolbar(formationCommands);
    details.appendChild(formationToolbar);

    const table = document.createElement("div");
    table.classList.add("table");
    details.appendChild(table);

    formation.forEachUnit(unit => {
        const unitRow = createUnitSummaryRow(formation, unit, detailsPane);
        table.appendChild(unitRow);

        formation.addPropertyObserver("units", e => {
            if (e.remove == unit) {
                unitRow.remove();
            }
        });
    });

    formation.addPropertyObserver("units", e => {
        if (e.add != undefined) {
            const unitRow = createUnitSummaryRow(formation, e.add, detailsPane);
            table.appendChild(unitRow);

            formation.addPropertyObserver("units", e2 => {
                if (e2.remove == e.add) {
                    unitRow.remove();
                }
            })
        }
    });

    return details;
}

function createUnitSummaryRow(formation, unit, detailsPane) {
    const unitRow = document.createElement("div");
    unitRow.classList.add("content-and-tools");

    const unitSummary = document.createElement("div");
    const unitName = document.createElement("div");
    bindElementText(unitName, unit, "name");
    unitSummary.appendChild(unitName);
    const unitMinor = document.createElement("div");
    unitMinor.classList.add("minor");
    const unitTonnage = document.createElement("span");
    bindElementText(unitTonnage, unit, "tonnage", (value) => {
        if (value == 1) {
            return "1 ton";
        }
        return `${value.toLocaleString("en-us")} tons`;
    });
    unitMinor.appendChild(unitTonnage);
    unitMinor.append(" • ");
    unitMinor.append("Skill ");
    const primarySkill = document.createElement("span");
    bindElementText(primarySkill, unit, "gunnery");
    const secondarySkill = document.createElement("span");
    bindElementText(secondarySkill, unit, "piloting");
    unitMinor.appendChild(primarySkill);
    unitMinor.append("/");
    unitMinor.appendChild(secondarySkill);
    unitMinor.append(" • ");
    const unitBV = document.createElement("span");
    bindElementText(unitBV, unit, "adjustedBV", (value) => {
        return `${value.toLocaleString("en-us")} BV`;
    });
    unitMinor.appendChild(unitBV);
    unitSummary.appendChild(unitMinor);

    unitRow.appendChild(unitSummary);

    const unitCommands = [
        { icon: "edit_note", tooltip: "Unit Properties", action: () => showUnitProperties(detailsPane, unit) },
        { icon: "delete", tooltip: "Delete Unit", action: () => showDeleteUnitConfirmation(detailsPane, formation, unit) }
    ];
    const unitToolbar = createToolbar(unitCommands);
    unitRow.appendChild(unitToolbar);
    return unitRow;
}

function showForceProperties(container, force) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = "Force Properties";
    container.appendChild(header);

    const forceNameLabel = document.createElement("label");
    forceNameLabel.innerText = "Name";
    container.appendChild(forceNameLabel);

    const forceNameInput = document.createElement("input");
    forceNameInput.type = "text";
    forceNameInput.placeholder = "Name this force";
    bindPropertyToInput(forceNameInput, force, "name", "Force");
    container.appendChild(forceNameInput);
}

function showFormationProperties(container, formation) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = "Formation Properties";
    container.appendChild(header);

    const formationNameLabel = document.createElement("label");
    formationNameLabel.innerText = "Name";
    container.appendChild(formationNameLabel);

    const formationNameInput = document.createElement("input");
    formationNameInput.type = "text";
    formationNameInput.placeholder = "Name this formation";
    bindPropertyToInput(formationNameInput, formation, "name", "Formation");
    container.appendChild(formationNameInput);
}

function showNewFormationProperties(container, force) {
    const newFormation = new Formation("Additional Formation");
    force.addFormation(newFormation);

    showFormationProperties(container, newFormation);
}

function showUnitProperties(container, unit) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = `${unit.name} Properties`;
    container.appendChild(header);

    // TODO: Tonnage, Base BV, Adjusted BV...

    const gunneryLabel = document.createElement("label");
    gunneryLabel.innerText = "Gunnery";
    gunneryLabel.htmlFor = "gunnery-select";
    container.appendChild(gunneryLabel);

    const gunnerySelect = createSkillSelect(unit, "gunnery");
    gunnerySelect.id = "gunnery-select";
    container.appendChild(gunnerySelect);

    const pilotingLabel = document.createElement("label");
    pilotingLabel.innerText = "Piloting";
    pilotingLabel.htmlFor = "piloting-select";
    container.appendChild(pilotingLabel);

    const pilotingSelect = createSkillSelect(unit, "piloting");
    pilotingSelect.id = "piloting-select";
    container.appendChild(pilotingSelect);
}

function showAddUnitToFormation(container, formation) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = `Add Units to ${formation.name}`;
    container.appendChild(header);

    const searchBar = document.createElement("div");
    searchBar.style.display = "flex";

    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.placeholder = "Unit Name";
    searchInput.style.flex = "1";
    searchBar.appendChild(searchInput);

    const searchButton = document.createElement("button");
    searchButton.innerText = "Search";
    searchBar.appendChild(searchButton);

    container.appendChild(searchBar);

    const searchResults = document.createElement("div");
    searchResults.classList.add("table");
    container.appendChild(searchResults);

    let searchInProgress = false;
    function search(rawQuery) {
        if (searchInProgress) {
            return;
        }
        const query = rawQuery.toLowerCase().trim();
        let moreAvailable = false;

        let searchParams = new URLSearchParams();
        searchParams.append("type", "bm");
        if (query.length > 0) {
            searchParams.append("name", query);
        }

        searchResults.innerHTML = "";
        const searchingPlaceholder = document.createElement("p");
        searchingPlaceholder.innerText = "Searching...";
        searchResults.appendChild(searchingPlaceholder);
        searchInProgress = true;

        let searchUri = "https://fwti-unitsearch.azurewebsites.net/api/search?";
        searchUri += searchParams.toString();

        window
            .fetch(searchUri)
            .then((response) => {
                if (!response.ok) {
                    searchResults.innerHTML = "";
                    searchInProgress = false;
                    const errorInfo = document.createElement("p");
                    errorInfo.innerText = "Search request failed!";
                    searchResults.appendChild(errorInfo);
                    return;
                }
                response.json().then((data) => {
                    searchResults.innerHTML = "";
                    searchInProgress = false;
                    if (data.units.length == 0) {
                        const noResultsMessage = document.createElement("p");
                        noResultsMessage.innerText = "No matching units found.";
                        searchResults.appendChild(noResultsMessage);
                        return;
                    }

                    data.units.forEach((matchingUnit) => {
                        const unitRow = document.createElement("div");
                        unitRow.classList.add("content-and-tools");
                        unitRow.style.paddingRight = "0.5rem";
                        unitRow.style.paddingLeft = "0.5rem";

                        const unitName = document.createElement("div");
                        unitName.innerText = matchingUnit.name;
                        unitRow.appendChild(unitName);

                        const searchResultCommands = [
                            { icon: "add", tooltip: matchingUnit.core ? "Add Unit" : "Non-Core Unit", disabled: !matchingUnit.core, action: () => {
                                const newUnit = new Unit(matchingUnit.name, matchingUnit.bv, matchingUnit.tonnage);
                                formation.addUnit(newUnit);
                            }}
                        ];
                        const searchResultToolbar = createToolbar(searchResultCommands);
                        unitRow.appendChild(searchResultToolbar);

                        searchResults.appendChild(unitRow);
                    });
                });
            });
    }

    searchButton.addEventListener("click", () => search(searchInput.value));
    searchInput.addEventListener("keydown", e => {
        if (e.key == "Enter") {
            search(searchInput.value);
        }
    });
}

function showDeleteFormationConfirmation(container, force, formation) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = `Delete ${formation.name}?`;
    container.appendChild(header);

    const description = document.createElement("p");
    description.innerText = `This will remove the formation ${formation.name} and all units it contains from your force. This cannot be undone.`;
    container.appendChild(description);

    const buttonContainer = document.createElement("div");
    buttonContainer.style.display = "flex";
    buttonContainer.style.gap = "0.5rem";
    
    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.style.flex = "1";
    buttonContainer.appendChild(deleteButton);

    deleteButton.addEventListener("click", () => {
        force.removeFormation(formation);
        showForceProperties(container, force);
    });

    const cancelButton = document.createElement("button");
    cancelButton.innerText = "Cancel";
    cancelButton.classList.add("secondary");
    cancelButton.style.flex = "1";
    buttonContainer.appendChild(cancelButton);

    cancelButton.addEventListener("click", () => {
        showFormationProperties(container, formation);
    });

    container.appendChild(buttonContainer);
}

function showDeleteUnitConfirmation(container, formation, unit) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = `Delete ${unit.name}`;
    container.appendChild(header);

    const description = document.createElement("p");
    description.innerText = `This will remove the unit ${unit.name} from the formation ${formation.name}. This cannot be undone.`;
    container.appendChild(description);

    const buttonContainer = document.createElement("div");
    buttonContainer.style.display = "flex";
    buttonContainer.style.gap = "0.5rem";
    
    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.style.flex = "1";
    buttonContainer.appendChild(deleteButton);

    deleteButton.addEventListener("click", () => {
        formation.removeUnit(unit);
        showFormationProperties(container, formation);
    });

    const cancelButton = document.createElement("button");
    cancelButton.innerText = "Cancel";
    cancelButton.classList.add("secondary");
    cancelButton.style.flex = "1";
    buttonContainer.appendChild(cancelButton);

    cancelButton.addEventListener("click", () => {
        showUnitProperties(container, unit);
    });

    container.appendChild(buttonContainer);
}

(function () {
    const force = new Force();
    force.name = "Charming Crocodiles";

    const defaultFormation = new Formation("Alpha");
    force.addFormation(defaultFormation);

    [
        { name: "Enforcer ENF-6M", bv: 1460, tonnage: 50, gunnery: 3, piloting: 4 },
        { name: "Jackalope JLP-KA", bv: 1488, tonnage: 30, gunnery: 3, piloting: 4 },
        { name: "Shadow Hawk IIC", bv: 1732, tonnage: 45, gunnery: 4, piloting: 4 },
        { name: "Panther PNT-13K", bv: 996, tonnage: 35, gunnery: 4, piloting: 5 }
    ].forEach(unit => {
        const testUnit = new Unit(unit.name, unit.bv, unit.tonnage);
        testUnit.setSkill("gunnery", unit.gunnery);
        testUnit.setSkill("piloting", unit.piloting);
        defaultFormation.addUnit(testUnit);
    });

    initializeInterface(force);
})();
