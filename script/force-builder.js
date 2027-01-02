function initializeInterface(force) {
    const appContainer = document.getElementById("app-content");
    appContainer.innerHTML = "";

    const forceNameHeader = document.createElement("h3");
    bindElementText(forceNameHeader, force, "name");
    appContainer.appendChild(forceNameHeader);

    const forceSubheader = document.createElement("div");
    forceSubheader.classList.add("minor");

    const forceEra = document.createElement("span");
    bindElementText(forceEra, force, "era", (value) => {
        if (value == "any") {
            return "Unspecified Era";
        } else {
            return getEraDisplayName(value);
        }
    });
    forceSubheader.appendChild(forceEra);
    forceSubheader.append(" • ");

    const forceFaction = document.createElement("span");
    bindElementText(forceFaction, force, "faction", (value) => {
        if (value == "any") {
            return "Unspecified Faction";
        } else {
            return getFactionDisplayName(value);
        }
    });
    forceSubheader.appendChild(forceFaction);
    forceSubheader.append(" • ");

    const forceUnitCount = document.createElement("span");
    bindElementText(forceUnitCount, force, "unitCount", (value) => {
        if (value == 0) {
            return "No units";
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
        { icon: "docs_add_on", tooltip: "Add Formation", action: (e) => showNewFormationProperties(e.button, detailsPane, force) },
        { icon: "share", tooltip: "Manage C3 Networks", action: () => showNetworks(detailsPane, force) },
        // TODO { icon: "print", tooltip: "Print Force", disabled: true, action: () => {} },
        { icon: "markdown_copy", tooltip: "Copy as Markdown", action: (e) => copyForceAsMarkdown(e.button, force) },
        // OBSOLETE { icon: "save", tooltip: "Save Force", action: (e) => saveForce(e.button, force) },
        { icon: "download", tooltip: "Download Force", action: (e) => downloadForce(e.button, force) },
        { icon: "upload", tooltip: "Load Force from File", action: (e) => uploadForce(e.button) },
        { icon: "restart_alt", tooltip: "Clear Force", action: () => showClearForceConfirmation(detailsPane, force) }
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
        { icon: "destruction", tooltip: "Add Strike", action: () => showAddSupportStrike(detailsPane, force) },
        { icon: "local_shipping", tooltip: "Add Asset", action: () => showAddSupportAsset(detailsPane, force) },
        { icon: "travel", tooltip: "Add Air Asset", disabled: true, action: () => {} }
    
    ];
    const supportToolbar = createToolbar(supportCommands);
    supportDetails.appendChild(supportToolbar);

    const supportTable = document.createElement("div");
    supportTable.classList.add("table");
    supportDetails.appendChild(supportTable);

    forceSummary.appendChild(supportDetails);

    force.forEachSupport(support => {
        const supportRow = createSupportSummaryRow(force, support, detailsPane);
        supportTable.appendChild(supportRow);

        force.addPropertyObserver("support", e => {
            if (e.remove == support) {
                supportRow.remove();
            }
        })
    });

    force.addPropertyObserver("support", e => {
        if (e.add != undefined) {
            const supportRow = createSupportSummaryRow(force, e.add, detailsPane);
            supportTable.appendChild(supportRow);

            force.addPropertyObserver("support", e2 => {
                if (e2.remove == e.add) {
                    supportRow.remove();
                }
            })
        }
    });
 
    showForceProperties(detailsPane, force);

    force.addPropertyObserver("*", () => {
        setTimeout(() => {
            saveForceToStorage("force-builder.current", force);
        }, 500);
    });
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
        button.addEventListener("click", () => command.action({ button: button }));
        if (command.disabled) {
            button.disabled = true;
        }
        toolbar.appendChild(button);
    });
    return toolbar;
}

function showToolbarButtonSuccess(button, icon) {
    button.firstChild.innerText = "check";
    setTimeout(() => {
        button.firstChild.innerText = icon;
    }, 1000);
}

function createLabeledValue(labelText, valueElement) {
    const labeledValue = document.createElement("p");
    const labelElement = document.createElement("strong");
    labelElement.innerText = `${labelText}: `;
    labeledValue.appendChild(labelElement);
    labeledValue.appendChild(valueElement);
    return labeledValue;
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

function createEraSelect() {
    const select = document.createElement("select");
    populateEraOptions(select);
    return select;
}

function populateEraOptions(eraSelect, selectedFaction) {
    const defaultOption = document.createElement("option");
    defaultOption.value = "any";
    defaultOption.innerText = "No Era Selected";
    eraSelect.appendChild(defaultOption);

    const eras = selectedFaction != undefined ?
        getFilteredErasInOrder(selectedFaction) :
        getErasInOrder();

    eras.forEach(eraId => {
        const option = document.createElement("option");
        option.value = eraId;
        option.innerText = getEraDisplayName(eraId);
        eraSelect.appendChild(option);
    });
}

function createFactionSelect() {
    const select = document.createElement("select");
    populateFactionOptions(select);
    return select;
}

function populateFactionOptions(factionSelect, selectedEra) {
    const defaultOption = document.createElement("option");
    defaultOption.value = "any";
    defaultOption.innerText = "No Faction Selected";
    factionSelect.appendChild(defaultOption);

    const factions = selectedEra != undefined ?
        getFilteredFactionsInOrder(selectedEra) :
        getFactionsInOrder();

    factions.forEach(factionId => {
        const option = document.createElement("option");
        option.value = factionId;
        option.innerText = getFactionDisplayName(factionId);
        factionSelect.appendChild(option);
    });
}

function linkEraAndFactionSelects(eraSelect, factionSelect) {
    let updating = false;

    const currentEra = eraSelect.value;
    const currentFaction = factionSelect.value;
    factionSelect.innerHTML = "";
    eraSelect.innerHTML = "";
    populateFactionOptions(factionSelect, currentEra);
    if (currentFaction != undefined) {
        factionSelect.value = currentFaction;
    }
    populateEraOptions(eraSelect, currentFaction);
    if (currentEra != undefined) {
        eraSelect.value = currentEra;
    }

    eraSelect.addEventListener("change", () => {
        if (!updating) {
            const selectedEra = eraSelect.value;
            const selectedFaction = factionSelect.value;
            factionSelect.innerHTML = "";
            updating = true;
            populateFactionOptions(factionSelect, selectedEra);
            if (selectedFaction != undefined) {
                factionSelect.value = selectedFaction;
            }
            updating = false;
        }
    });

    factionSelect.addEventListener("change", () => {
        if (!updating) {
            const selectedFaction = factionSelect.value;
            const selectedEra = eraSelect.value;
            eraSelect.innerHTML = "";
            updating = true;
            populateEraOptions(eraSelect, selectedFaction);
            if (selectedEra != undefined) {
                eraSelect.value = selectedEra;
            }
            updating = false;
        }
    });
}


function createFormationSummary(force, formation, detailsPane) {
    const details = document.createElement("details");
    details.open = true;

    const summary = document.createElement("summary");
    bindElementText(summary, formation, "name");
    details.appendChild(summary);

    const formationCommands = [
        { icon: "edit_note", tooltip: "Formation Properties", action: () => showFormationProperties(detailsPane, formation) },
        { icon: "add", tooltip: "Add Unit", action: () => showAddUnitToFormation(detailsPane, force, formation) },
        { icon: "delete", tooltip: "Delete Formation", action: () => showDeleteFormationConfirmation(detailsPane, force, formation) }
    ];
    const formationToolbar = createToolbar(formationCommands);
    details.appendChild(formationToolbar);

    const table = document.createElement("div");
    table.classList.add("table");
    details.appendChild(table);

    formation.forEachUnit(unit => {
        const unitRow = createUnitSummaryRow(force, formation, unit, detailsPane);
        table.appendChild(unitRow);

        formation.addPropertyObserver("units", e => {
            if (e.remove == unit) {
                unitRow.remove();
            }
        });
    });

    formation.addPropertyObserver("units", e => {
        if (e.add != undefined) {
            const unitRow = createUnitSummaryRow(force, formation, e.add, detailsPane);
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

function createUnitSummaryRow(force, formation, unit, detailsPane) {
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
    const unitNetwork = document.createElement("span");
    bindElementText(unitNetwork, unit, "connectedToNetwork", connected => {
        return connected ? "C3 • " : "";
    });
    unitMinor.appendChild(unitNetwork);
    const unitBV = document.createElement("span");
    bindElementText(unitBV, unit, "adjustedBV", (value) => {
        return `${value.toLocaleString("en-us")} BV`;
    });
    unitMinor.appendChild(unitBV);
    unitSummary.appendChild(unitMinor);

    unitRow.appendChild(unitSummary);

    const unitCommands = [
        { icon: "edit_note", tooltip: "Unit Properties", action: () => showUnitProperties(detailsPane, force, unit) },
        { icon: "delete", tooltip: "Delete Unit", action: () => showDeleteUnitConfirmation(detailsPane, force, formation, unit) }
    ];
    const unitToolbar = createToolbar(unitCommands);
    unitRow.appendChild(unitToolbar);
    return unitRow;
}

function createSupportSummaryRow(force, support, detailsPane) {
    const supportRow = document.createElement("div");
    supportRow.classList.add("content-and-tools");

    const supportSummary = document.createElement("div");
    const supportName = document.createElement("div");
    supportName.innerText = support.name;
    bindElementText(supportName, support, "name");
    supportSummary.appendChild(supportName);
    const supportInfo = document.createElement("div");
    supportInfo.classList.add("minor");
    supportInfo.innerText = `${support.supportType} • `;
    if (support.isAsset) {
        const skillSpan = document.createElement("span");
        bindElementText(skillSpan, support, "skill", rating => {
            return `Skill ${rating} • `;
        });
        supportInfo.appendChild(skillSpan);
    }
    const bspSpan = document.createElement("span");
    bindElementText(bspSpan, support, "adjustedBSP", bsp => {
        return `${bsp} BSP`;
    });
    supportInfo.appendChild(bspSpan);
    supportSummary.appendChild(supportInfo);
    supportRow.appendChild(supportSummary);

    const supportCommands = [
        { icon: "edit_note", tooltip: "Support Properties", action: () => showSupportProperties(detailsPane, support) },
        { icon: "delete", tooltip: "Delete Support", action: () => showDeleteSupportConfirmation(detailsPane, force, support) }
    ];
    const supportToolbar = createToolbar(supportCommands);
    supportRow.appendChild(supportToolbar);
    return supportRow;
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

    const forceEraLabel = document.createElement("label");
    forceEraLabel.innerText = "Era";
    container.appendChild(forceEraLabel);

    const forceEraSelect = createEraSelect();
    container.appendChild(forceEraSelect);

    const forceFactionLabel = document.createElement("label");
    forceFactionLabel.innerText = "Faction";
    container.appendChild(forceFactionLabel);

    const forceFactionSelect = createFactionSelect();
    container.appendChild(forceFactionSelect);

    bindPropertyToSelect(forceEraSelect, force, "era");
    bindPropertyToSelect(forceFactionSelect, force, "faction");

    linkEraAndFactionSelects(forceEraSelect, forceFactionSelect);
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

function showNewFormationProperties(button, container, force) {
    const formationName = `Formation ${force.formationCount + 1}`;
    const newFormation = new Formation(formationName);
    force.addFormation(newFormation);

    showFormationProperties(container, newFormation);

    button.firstChild.innerText = "check";

    setTimeout(() => {
        button.firstChild.innerText = "docs_add_on";
    }, 1000);
}

function showUnitProperties(container, force, unit) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    bindElementText(header, unit, "name", value => {
        return `${value} Properties`;
    });
    container.appendChild(header);

    const unitTypeLink = document.createElement("a");
    unitTypeLink.href = `./unit-digest/${unit.id}.htm`;
    unitTypeLink.target = "_blank";
    unitTypeLink.innerText = unit.baseName;
    container.appendChild(createLabeledValue("Type", unitTypeLink));

    const unitRoleName = document.createElement("span");
    unitRoleName.innerText = unit.role ? unit.role : "Undefined";
    container.appendChild(createLabeledValue("Role", unitRoleName));

    const unitTonnageValue = document.createElement("span");
    unitTonnageValue.innerText = unit.tonnage;
    container.appendChild(createLabeledValue("Tonnage", unitTonnageValue));

    const baseBVValue = document.createElement("span");
    baseBVValue.innerText = unit.baseBV.toLocaleString("en-us");
    container.appendChild(createLabeledValue("Base BV", baseBVValue));

    const adjustedBVValue = document.createElement("span");
    bindElementText(adjustedBVValue, unit, "adjustedBV", bv => {
        return bv.toLocaleString("en-us");
    });
    container.appendChild(createLabeledValue("Adjusted BV", adjustedBVValue));

    // TODO: Matches force availability?

    const nicknameLabel = document.createElement("label");
    nicknameLabel.innerText = "Nickname";
    nicknameLabel.htmlFor = "nickname-input";
    container.appendChild(nicknameLabel);

    const nicknameInput = document.createElement("input");
    nicknameInput.type = "text";
    nicknameInput.id = "nickname-input";
    bindPropertyToInput(nicknameInput, unit, "nickname", "");
    container.appendChild(nicknameInput);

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

    if (unit.hasC3M || unit.hasC3S || unit.hasC3i) {
        const networkValue = document.createElement("span");
        if (unit.connectedToNetwork) {
            networkValue.innerText = `${unit.networkName}${(unit.connectedToValidNetwork ? "" : " (Invalid Network Configuration)")}`;
        } else {
            networkValue.innerText = "Disconnected";
        }
        container.appendChild(createLabeledValue("C3 Network", networkValue));

        const manageButton = document.createElement("button");
        manageButton.classList.add("secondary");
        manageButton.innerText = "Manage Network";
        container.appendChild(manageButton);

        manageButton.addEventListener("click", () => {
            if (unit.connectedToNetwork) {
                showNetworkProperties(container, force, unit.findCurrentNetwork());
            } else {
                showNetworks(container, force);
            }
        });
    }

    if (unit.carriesAmmo) {
        const ammoHeader = document.createElement("h4");
        ammoHeader.innerText = "Ammo Selections";
        container.appendChild(ammoHeader);

        unit.forEachAmmoBin((bin) => {
            const weaponInfo = getCoreRulesWeaponInfo(bin.weaponType);

            if (weaponInfo != undefined) {
                const ammoInfo = getCoreRulesAvailableAmmoTypesForWeaponId(bin.weaponType);

                const binLabel = document.createElement("label");
                binLabel.innerText = `${weaponInfo.name} [${bin.location}]`;
                container.appendChild(binLabel);

                const binSelect = document.createElement("select");
                ammoInfo.forEach(ammoType => {
                    if (!ammoType.requirement || unit.hasSpecial(ammoType.requirement)) {
                        const option = document.createElement("option");
                        option.value = ammoType.id;
                        option.innerText = ammoType.name;
                        binSelect.appendChild(option);
                    }
                });
                binSelect.value = bin.ammoType;
                binSelect.addEventListener("change", () => {
                    const wasCaseless = bin.ammoType == "caseless";
                    bin.ammoType = binSelect.value;
                    const isCaseless = bin.ammoType == "caseless";
                    if (wasCaseless && !isCaseless) {
                        // Set all other matching bins to standard
                        unit.forEachAmmoBin(otherBin => {
                            if (otherBin.weaponType == bin.weaponType && otherBin.ammoType == "caseless") {
                                otherBin.ammoType = "standard";
                            }
                        });
                    } else if (!wasCaseless && isCaseless) {
                        // Set all other matching bins to caseless
                        unit.forEachAmmoBin(otherBin => {
                            if (otherBin.weaponType == bin.weaponType && otherBin.ammoType != "caseless") {
                                otherBin.ammoType = "caseless";
                            }
                        });
                    }
                });
                bin.addPropertyObserver("ammoType", () => {
                    if (binSelect.value != bin.ammoType) {
                        binSelect.value = bin.ammoType;
                    }
                });
                container.appendChild(binSelect);
                
            } else {
                const temp = document.createElement("p");
                temp.innerText = `${bin.weaponType} + ${bin.location} + ${bin.ammoType}`;
                container.appendChild(temp);
            }
        });
    }

    // DEBUG: Include JSON unit props
    /*const properties = document.createElement("pre");
    properties.innerText = JSON.stringify(unit.props, null, 2);
    container.appendChild(properties);*/
}

function showSupportProperties(container, support) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    bindElementText(header, support, "name", value => {
        return `${value} Properties`;
    });
    container.appendChild(header);

    const supportTypeValue = document.createElement("span");
    supportTypeValue.innerText = support.supportType;
    container.appendChild(createLabeledValue("Type", supportTypeValue));

    if (support.isAsset) {
        const mpValue = document.createElement("span");
        mpValue.innerText = support.mp.toUpperCase();
        container.appendChild(createLabeledValue("MP", mpValue));

        const tmmValue = document.createElement("span");
        tmmValue.innerText = `+${support.tmm}`;
        container.appendChild(createLabeledValue("TMM", tmmValue));

        const rangeValue = document.createElement("span");
        rangeValue.innerText = support.range;
        container.appendChild(createLabeledValue("Range", rangeValue));

        const skillValue = document.createElement("span");
        skillValue.innerText = `${support.baseSkill}` + (support.canBeImproved ? ` (${support.improvedSkill})` : "");
        container.appendChild(createLabeledValue("Skill", skillValue));

        const damageValue = document.createElement("span");
        damageValue.innerText = support.dmg;
        container.appendChild(createLabeledValue("Damage", damageValue));

        const checkValue = document.createElement("span");
        checkValue.innerText = `${support.check} (Threshold ${support.threshold})`;
        container.appendChild(createLabeledValue("Destroy Check", checkValue));

        const specialsValue = document.createElement("span");
        specialsValue.innerText = support.specials.join(", ");
        container.appendChild(createLabeledValue("Specials", specialsValue));

        const baseBspValue = document.createElement("span");
        baseBspValue.innerText = support.baseBSP;
        container.appendChild(createLabeledValue("Base BSP", baseBspValue));

        const adjustedBspValue = document.createElement("span");
        bindElementText(adjustedBspValue, support, "adjustedBSP");
        container.appendChild(createLabeledValue("Adjusted BSP", adjustedBspValue));

    } else if (support.isStrike) {
        const tnValue = document.createElement("span");
        tnValue.innerText = support.tn ? support.tn : "-";
        container.appendChild(createLabeledValue("Target Number", tnValue));

        const damageValue = document.createElement("span");
        damageValue.innerText = support.dmg ? support.dmg : "-";
        container.appendChild(createLabeledValue("Damage Groups", damageValue));

        const damageTypeValue = document.createElement("span");
        damageTypeValue.innerText = support.dmgType ? support.dmgType : "-";
        container.appendChild(createLabeledValue("Damage Type", damageTypeValue));

        const bspValue = document.createElement("span");
        bspValue.innerText = support.baseBSP;
        container.appendChild(createLabeledValue("BSP", bspValue));
    }

    const nicknameLabel = document.createElement("label");
    nicknameLabel.innerText = "Nickname";
    nicknameLabel.htmlFor = "nickname-input";
    container.appendChild(nicknameLabel);

    const nicknameInput = document.createElement("input");
    nicknameInput.type = "text";
    nicknameInput.id = "nickname-input";
    bindPropertyToInput(nicknameInput, support, "nickname", "");
    container.appendChild(nicknameInput);

    if (support.canBeImproved) {
        const skillLabel = document.createElement("label");
        skillLabel.innerText = "Skill";
        skillLabel.htmlFor = "skill-select";
        container.appendChild(skillLabel);

        const skillSelect = document.createElement("select");
        skillSelect.id = "skill-select";

        const baselineOption = document.createElement("option");
        baselineOption.value = "baseline";
        baselineOption.innerText = `Baseline (${support.baseSkill})`;
        skillSelect.appendChild(baselineOption);

        const improvedOption = document.createElement("option");
        improvedOption.value = "improved";
        improvedOption.innerText = `Improved (${support.improvedSkill})`;
        skillSelect.appendChild(improvedOption);

        if (support.improved) {
            skillSelect.value = "improved";
        } else {
            skillSelect.value = "baseline";
        }

        skillSelect.addEventListener("change", () => {
            if (skillSelect.value == "improved") {
                support.improved = true;
            } else {
                support.improved = false;
            }
        });

        container.appendChild(skillSelect);
    }
}

function showNetworks(container, force) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = "C3 Networks";
    container.appendChild(header);

    const addNetworkContainer = document.createElement("div");
    addNetworkContainer.classList.add("adaptive-button-set");

    const addC3LanceButton = document.createElement("button");
    addC3LanceButton.innerText = "Add Lance Network";
    addC3LanceButton.classList.add("secondary");
    addC3LanceButton.disabled = true;
    addC3LanceButton.addEventListener("click", () => showNewNetworkProperties(container, force, "lance"));
    addNetworkContainer.appendChild(addC3LanceButton);

    const addC3CompanyButton = document.createElement("button");
    addC3CompanyButton.innerText = "Add Company Network";
    addC3CompanyButton.classList.add("secondary");
    addC3CompanyButton.disabled = true;
    addC3CompanyButton.addEventListener("click", () => showNewNetworkProperties(container, force, "company"));
    addNetworkContainer.appendChild(addC3CompanyButton);

    const addDualC3CompanyButton = document.createElement("button");
    addDualC3CompanyButton.innerText = "Add Dual C3M Company Network";
    addDualC3CompanyButton.classList.add("secondary");
    addDualC3CompanyButton.disabled = true;
    addDualC3CompanyButton.addEventListener("click", () => showNewNetworkProperties(container, force, "company2"));
    addNetworkContainer.appendChild(addDualC3CompanyButton);

    const addC3iButton = document.createElement("button");
    addC3iButton.innerText = "Add C3i Network";
    addC3iButton.classList.add("secondary");
    addC3iButton.disabled = true;
    addC3iButton.addEventListener("click", () => showNewNetworkProperties(container, force, "improved"));
    addNetworkContainer.appendChild(addC3iButton);

    container.appendChild(addNetworkContainer);

    const networkTable = document.createElement("div");
    networkTable.classList.add("table");

    force.forEachNetwork(network => {
        const networkRow = document.createElement("div");
        networkRow.classList.add("content-and-tools");
        networkRow.style.paddingRight = "0.5rem";
        networkRow.style.paddingLeft = "0.5rem";
        
        const networkSummary = document.createElement("div");

        const networkName = document.createElement("div");
        networkName.innerText = network.name;
        networkSummary.appendChild(networkName);

        const networkInfo = document.createElement("div");
        networkInfo.classList.add("minor");
        networkInfo.innerText = `${network.linkedUnitCount} units • ${(network.isValid ? "Connected" : "Improper Configuration!")}`;
        networkSummary.appendChild(networkInfo);

        networkRow.appendChild(networkSummary);

        const networkCommands = [
            { icon: "edit_note", tooltip: "Network Properties", action: () => showNetworkProperties(container, force, network) },
            { icon: "delete", tooltip: "Delete Network", action: () => showDeleteNetworkConfirmation(container, force, network) }
        ];
        const networkToolbar = createToolbar(networkCommands);
        networkRow.appendChild(networkToolbar);

        networkTable.appendChild(networkRow);
    });
    container.appendChild(networkTable);

    force.forEachFormation(formation => {
        formation.forEachUnit(unit => {
            if (!unit.connectedToNetwork)
            {
                if (unit.hasC3i) {
                    addC3iButton.disabled = false;
                } else if (unit.hasDoubleC3M) {
                    addC3LanceButton.disabled = false;
                    addC3CompanyButton.disabled = false;
                    addDualC3CompanyButton.disabled = false;
                } else if (unit.hasC3M) {
                    addC3LanceButton.disabled = false;
                    addC3CompanyButton.disabled = false;
                }
            }
        });
    });
}

function showNewNetworkProperties(container, force, networkType) {
    const newNetwork = new Network(networkType);
    force.addNetwork(newNetwork);
    showNetworkProperties(container, force, newNetwork);
}

function showNetworkProperties(container, force, network) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    bindElementText(header, network, "name", name => {
        return `${name} Network Properties`;
    });
    container.appendChild(header);

    const networkTypeValue = document.createElement("span");
    networkTypeValue.innerText = network.baseName;
    container.appendChild(createLabeledValue("Type", networkTypeValue));

    const activeNodesValue = document.createElement("span");
    bindElementText(activeNodesValue, network, "linkedUnitCount", count => {
        if (count == 1) {
            return "1 unit";
        }
        return `${count} units`;
    });
    container.appendChild(createLabeledValue("Active Nodes", activeNodesValue));

    const isValidValue = document.createElement("span");
    bindElementText(isValidValue, network, "isValid", valid => {
        return valid ? "Connected" : "Improper Configuration!";
    });
    container.appendChild(createLabeledValue("Status", isValidValue));

    const nicknameLabel = document.createElement("label");
    nicknameLabel.innerText = "Nickname";
    nicknameLabel.htmlFor = "nickname-input";
    container.appendChild(nicknameLabel);

    const nicknameInput = document.createElement("input");
    nicknameInput.type = "text";
    nicknameInput.id = "nickname-input";
    bindPropertyToInput(nicknameInput, network, "nickname", "");
    container.appendChild(nicknameInput);

    const nodesHeader = document.createElement("h4");
    nodesHeader.innerText = "Network Nodes";
    container.appendChild(nodesHeader);

    const slots = network.slots;
    for (let i = 0; i < slots.length; i++) {
        const nodeSelect = createNetworkNodeSelect(i, slots[i].requirement, slots[i].level, force, network);
        container.appendChild(nodeSelect);
    }
}

function createNetworkNodeSelect(index, requirement, level, force, network) {
    const selectContainer = document.createElement("div");
    selectContainer.classList.add("form");
    selectContainer.style.paddingLeft = `${level}rem`;

    const selectLabel = document.createElement("label");
    switch (requirement) {
        case "I": selectLabel.innerText = "C3i Node"; break;
        case "S": selectLabel.innerText = "C3S Node"; break;
        case "M": selectLabel.innerText = "C3M Node"; break;
        case "MM": selectLabel.innerText = "Dual C3M Node"; break;
        default: selectLabel.innerText = "Node"; break;
    }
    selectContainer.appendChild(selectLabel);

    const select = document.createElement("select");
    selectContainer.appendChild(select);

    const unitMapping = [];
    const potentialUnits = [];
    force.forEachFormation(formation => {
        formation.forEachUnit(unit => {
            if (network.unitSatisfiesRequirement(unit, requirement)) {
                let inOtherNetwork = false;
                force.forEachNetwork(net => {
                    if (net != network && net.containsUnit(unit)) {
                        inOtherNetwork = true;
                    }
                });
                if (!inOtherNetwork) {
                    potentialUnits.push(unit);
                }
            }
        });
    });

    function updateUnitOptions() {
        const currentAssignedUnit = network.getNode(index);
        select.innerHTML = "";
        unitMapping.length = 0;

        const defaultOption = document.createElement("option");
        defaultOption.value = "empty";
        defaultOption.innerText = "Unassigned";
        select.appendChild(defaultOption);

        potentialUnits.forEach(potential => {
            if (!network.containsUnit(potential) || currentAssignedUnit == potential) {
                unitMapping.push(potential);
            }
        });

        for (let i = 0; i < unitMapping.length; i++) {
            const unitOption = document.createElement("option");
            unitOption.value = `${i}`;
            unitOption.innerText = unitMapping[i].name;
            if (currentAssignedUnit == unitMapping[i]) {
                unitOption.selected = true;
            }
            select.appendChild(unitOption);
        }
    }

    updateUnitOptions();

    select.addEventListener("change", () => {
        const newSelection = select.value;
        if (newSelection == "empty") {
            network.setNode(index, undefined);
        } else {
            const selectedUnit = unitMapping[Number.parseInt(newSelection)];
            network.setNode(index, selectedUnit);
        }
    });

    network.addPropertyObserver("links", () => {
        updateUnitOptions();
    });

    return selectContainer;
}

function showAddUnitToFormation(container, force, formation) {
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

    const filterDetails = document.createElement("details");
    const filterSummary = document.createElement("summary");
    filterSummary.innerText = "Search Filters";
    filterDetails.appendChild(filterSummary);

    const filterForm = document.createElement("div");
    filterForm.classList.add("form");
    filterDetails.appendChild(filterForm);

    const searchEraLabel = document.createElement("label");
    searchEraLabel.innerText = "Era";
    filterForm.appendChild(searchEraLabel);

    const searchEraSelect = createEraSelect();
    searchEraSelect.value = force.era;
    filterForm.appendChild(searchEraSelect);

    const searchFactionLabel = document.createElement("label");
    searchFactionLabel.innerText = "Faction";
    filterForm.appendChild(searchFactionLabel);

    const searchFactionSelect = createFactionSelect();
    searchFactionSelect.value = force.faction;
    filterForm.appendChild(searchFactionSelect);

    linkEraAndFactionSelects(searchEraSelect, searchFactionSelect);

    container.appendChild(filterDetails);

    const searchResults = document.createElement("div");
    searchResults.classList.add("table");
    container.appendChild(searchResults);

    let searchInProgress = false;
    function search(rawQuery, filters, resumeToken) {
        if (searchInProgress) {
            return;
        }
        const query = rawQuery.toLowerCase().trim();

        let searchParams = new URLSearchParams();
        searchParams.append("type", "bm");
        if (query.length > 0) {
            searchParams.append("name", query);
        }
        if (filters.faction != "any") {
            searchParams.append("faction", filters.faction);
        }
        if (filters.era != "any") {
            searchParams.append("era", filters.era);
        }
        if (resumeToken !== undefined) {
            searchParams.append("r", resumeToken);
        }

        if (resumeToken === undefined) {
            searchResults.innerHTML = "";
            const searchingPlaceholder = document.createElement("p");
            searchingPlaceholder.innerText = "Searching...";
            searchResults.appendChild(searchingPlaceholder);
        }
        searchInProgress = true;

        let searchUri = getSearchServiceUrl();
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
                    if (resumeToken === undefined) {
                        searchResults.innerHTML = "";
                    }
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

                        const unitSummary = document.createElement("div");
                        const unitName = document.createElement("div");
                        unitName.innerText = matchingUnit.name;
                        unitSummary.appendChild(unitName);
                        const unitInfo = document.createElement("div");
                        unitInfo.classList.add("minor");
                        unitInfo.innerText = `${matchingUnit.tonnage} tons • ${matchingUnit.role} • ${matchingUnit.bv.toLocaleString("en-us")} BV`;
                        unitSummary.appendChild(unitInfo);
                        unitRow.appendChild(unitSummary);

                        const searchResultCommands = [
                            { icon: "description", tooltip: "Open Unit Summary", action: () => {
                                const unitUrl = `./unit-digest/${matchingUnit.id}.htm`;
                                window.open(unitUrl, "_blank");
                            }},
                            { icon: "add", tooltip: matchingUnit.core ? "Add Unit" : "Non-Core Unit", disabled: !matchingUnit.core, action: (e) => {
                                const newUnit = new Unit(matchingUnit, force.homingMissileTracker, force.networkTrackerFactory);
                                formation.addUnit(newUnit);
                                showToolbarButtonSuccess(e.button, "add");
                            }}
                        ];
                        const searchResultToolbar = createToolbar(searchResultCommands);
                        unitRow.appendChild(searchResultToolbar);

                        searchResults.appendChild(unitRow);
                    });

                    if (data.resume > 0) {
                        const showMoreRow = document.createElement("div");
                        showMoreRow.style.padding = "0.5rem";
                        const showMoreButton = document.createElement("button");
                        showMoreButton.style.width = "100%";
                        showMoreButton.classList.add("secondary");

                        showMoreButton.innerText = "Show more results";

                        showMoreButton.addEventListener("click", () => {
                            search(rawQuery, filters, data.resume);
                            showMoreRow.remove();
                        });

                        showMoreRow.appendChild(showMoreButton);
                        searchResults.appendChild(showMoreRow);
                    }
                });
            });
    }

    function getSearchFilters() {
        return {
            faction: searchFactionSelect.value,
            era: searchEraSelect.value
        };
    }

    searchButton.addEventListener("click", () => {
        search(searchInput.value, getSearchFilters());
    });
    searchInput.addEventListener("keydown", e => {
        if (e.key == "Enter") {
            search(searchInput.value, getSearchFilters());
        }
    });
}

function showAddSupportStrike(container, force) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = "Add Battlefield Support Strikes";
    container.appendChild(header);

    const searchResults = document.createElement("div");
    searchResults.classList.add("table");
    container.appendChild(searchResults);

    function showAvailableStrikes() {
        const knownStrikes = knownSupportStrikes;

        knownStrikes.forEach((strike) => {
            const strikeRow = document.createElement("div");
            strikeRow.classList.add("content-and-tools");
            strikeRow.style.paddingRight = "0.5rem";
            strikeRow.style.paddingLeft = "0.5rem";

            const strikeSummary = document.createElement("div");
            strikeRow.appendChild(strikeSummary);

            const strikeName = document.createElement("div");
            strikeName.innerText = strike.name;
            strikeSummary.appendChild(strikeName);

            const strikeInfo = document.createElement("div");
            strikeInfo.classList.add("minor");
            strikeInfo.innerText = `${strike.subtype} • ${strike.bsp} BSP`;
            strikeSummary.appendChild(strikeInfo);

            const strikeResultCommands = [
                { icon: "add", tooltip: "Add Strike", action: (e) => {
                    const newStrike = new BattlefieldSupportElement(strike, force.homingMissileTracker);
                    force.addSupport(newStrike);
                    showToolbarButtonSuccess(e.button, "add");
                }}
            ];
            const strikeResultToolbar = createToolbar(strikeResultCommands);
            strikeRow.appendChild(strikeResultToolbar);

            searchResults.appendChild(strikeRow);
        });
    }

    showAvailableStrikes();
}

function showAddSupportAsset(container, force) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = "Add Battlefield Support Assets";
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

    function showAvailableAssets(filter) {
        searchResults.innerHTML = "";
        
        const adjustedFilter = filter ? filter.toLowerCase() : "";
        const matchingAssets = knownSupportAssets.filter(x => x.name.toLocaleLowerCase().indexOf(adjustedFilter) >= 0);

        matchingAssets.forEach((asset) => {
            const assetRow = document.createElement("div");
            assetRow.classList.add("content-and-tools");
            assetRow.style.paddingRight = "0.5rem";
            assetRow.style.paddingLeft = "0.5rem";

            const assetSummary = document.createElement("div");
            assetRow.appendChild(assetSummary);

            const assetName = document.createElement("div");
            assetName.innerText = asset.name;
            assetSummary.appendChild(assetName);

            const assetInfo = document.createElement("div");
            assetInfo.classList.add("minor");
            assetInfo.innerText = `Battlefield Support Asset • ${asset.bsp} BSP`;
            assetSummary.appendChild(assetInfo);

            const assetResultCommands = [
                { icon: "add", tooltip: "Add Asset", action: (e) => {
                    const newAsset = new BattlefieldSupportElement(asset, force.homingMissileTracker);
                    force.addSupport(newAsset);
                    showToolbarButtonSuccess(e.button, "add");
                }}
            ];
            const assetResultToolbar = createToolbar(assetResultCommands);
            assetRow.appendChild(assetResultToolbar);

            searchResults.appendChild(assetRow);
        });
    }

    searchButton.addEventListener("click", () => {
        showAvailableAssets(searchInput.value);
    });
    searchInput.addEventListener("keydown", e => {
        if (e.key == "Enter") {
            showAvailableAssets(searchInput.value);
        }
    });

    showAvailableAssets("");
}

function showClearForceConfirmation(container, force) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = "Clear Force";
    container.appendChild(header);

    const description = document.createElement("p");
    description.innerText = `This will remove all units and support from the force, ${force.name}, and reset all of its properties to the default. This cannot be undone.`;
    container.appendChild(description);

    const description2 = document.createElement("p");
    description2.innerText = "If you want to save the force first, use the Download Force button in the toolbar to save the data file to your device."
    container.appendChild(description2);

    const buttonContainer = document.createElement("div");
    buttonContainer.style.display = "flex";
    buttonContainer.style.gap = "0.5rem";
    
    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Clear";
    deleteButton.style.flex = "1";
    buttonContainer.appendChild(deleteButton);

    deleteButton.addEventListener("click", () => {
        force.cleanup();
        const newForce = createDefaultForce();
        initializeInterface(newForce);
        saveForceToStorage("force-builder.current", newForce);
    });

    const cancelButton = document.createElement("button");
    cancelButton.innerText = "Cancel";
    cancelButton.classList.add("secondary");
    cancelButton.style.flex = "1";
    buttonContainer.appendChild(cancelButton);

    cancelButton.addEventListener("click", () => {
        showForceProperties(container, force);
    });

    container.appendChild(buttonContainer);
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
        formation.cleanup();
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

function showDeleteUnitConfirmation(container, force, formation, unit) {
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
        unit.cleanup();
        showFormationProperties(container, formation);
    });

    const cancelButton = document.createElement("button");
    cancelButton.innerText = "Cancel";
    cancelButton.classList.add("secondary");
    cancelButton.style.flex = "1";
    buttonContainer.appendChild(cancelButton);

    cancelButton.addEventListener("click", () => {
        showUnitProperties(container, force, unit);
    });

    container.appendChild(buttonContainer);
}

function showDeleteSupportConfirmation(container, force, support) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = `Delete ${support.name}`;
    container.appendChild(header);

    const description = document.createElement("p");
    description.innerText = `This will remove the battlefield support element ${support.name} from the force. This cannot be undone.`;
    container.appendChild(description);

    const buttonContainer = document.createElement("div");
    buttonContainer.style.display = "flex";
    buttonContainer.style.gap = "0.5rem";
    
    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.style.flex = "1";
    buttonContainer.appendChild(deleteButton);

    deleteButton.addEventListener("click", () => {
        force.removeSupport(support);
        support.cleanup();
        showForceProperties(container, force);
    });

    const cancelButton = document.createElement("button");
    cancelButton.innerText = "Cancel";
    cancelButton.classList.add("secondary");
    cancelButton.style.flex = "1";
    buttonContainer.appendChild(cancelButton);

    cancelButton.addEventListener("click", () => {
        showSupportProperties(container, support);
    });

    container.appendChild(buttonContainer);
}

function showDeleteNetworkConfirmation(container, force, network) {
    container.innerHTML = "";

    const header = document.createElement("h3");
    header.innerText = `Delete ${network.name}`;
    container.appendChild(header);

    const description = document.createElement("p");
    description.innerText = `This will remove the network, ${network.name}, from the force. This cannot be undone.`;
    container.appendChild(description);

    const buttonContainer = document.createElement("div");
    buttonContainer.style.display = "flex";
    buttonContainer.style.gap = "0.5rem";
    
    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.style.flex = "1";
    buttonContainer.appendChild(deleteButton);

    deleteButton.addEventListener("click", () => {
        force.removeNetwork(network);
        network.cleanup();
        showNetworks(container, force);
    });

    const cancelButton = document.createElement("button");
    cancelButton.innerText = "Cancel";
    cancelButton.classList.add("secondary");
    cancelButton.style.flex = "1";
    buttonContainer.appendChild(cancelButton);

    cancelButton.addEventListener("click", () => {
        showNetworkProperties(container, force, network);
    });

    container.appendChild(buttonContainer);
}

function copyForceAsMarkdown(button, force) {
    let md = `# ${force.name}\n`;
    const forceEraName = force.era == "any" ? "Unspecified Era" : getEraDisplayName(force.era);
    const forceFactionName = force.faction == "any" ? "Unspecified Faction" : getFactionDisplayName(force.faction);
    md += `_${forceEraName}_ • _${forceFactionName}_\n`;

    force.forEachFormation(formation => {
        md += `## ${formation.name}\n`;
        formation.forEachUnit(unit => {
            md += `- **${unit.name}** (Skill ${unit.gunnery}/${unit.piloting}) ${unit.adjustedBV.toLocaleString("en-us")} BV\n`;
            const nonStandardAmmo = [];
            unit.forEachAmmoBin(bin => {
                if (bin.ammoType != "standard") {
                    const weaponInfo = getCoreRulesWeaponInfo(bin.weaponType);
                    const weaponAmmoInfo = getCoreRulesAvailableAmmoTypesForWeaponId(bin.weaponType);
                    const ammoInfo = weaponAmmoInfo.find(x => x.id == bin.ammoType);

                    const existingEntry = nonStandardAmmo.find(x => x.weapon == bin.weaponType);
                    if (existingEntry) {
                        const existingAmmoEntry = existingEntry.bins.find(x => x.ammo == bin.ammoType);
                        if (existingAmmoEntry) {
                            existingAmmoEntry.count = existingAmmoEntry.count + 1;
                        } else {
                            existingEntry.bins.push({ammo: bin.ammoType, ammoName: ammoInfo.name, count: 1});
                        }
                    } else {
                        nonStandardAmmo.push({
                            weapon: bin.weaponType,
                            weaponName: weaponInfo.name,
                            bins: [{ammo: bin.ammoType, ammoName: ammoInfo.name, count: 1}]
                        });
                    }
                }
            });
            nonStandardAmmo.sort((a,b) => a.weaponName.localeCompare(b.weaponName));
            nonStandardAmmo.forEach(weaponBins => {
                weaponBins.bins.sort((a,b) => a.ammoName.localeCompare(b.ammoName));
                const ammoNames = weaponBins.bins.map(x => `${x.ammoName} × ${x.count}`);
                md += `  - ${weaponBins.weaponName} Ammo: ${ammoNames.join(", ")}\n`;
            });
        })
    });
    if (force.supportCount > 0) {
        md += `## Battlefield Support\n`;
        force.forEachSupport(support => {
            if (support.isAsset) {
                md += `- ${support.name} (Skill ${support.skill}) ${support.adjustedBSP.toLocaleString("en-us")} BSP\n`;
            } else {
                md += `- ${support.name} ${support.adjustedBSP.toLocaleString("en-us")} BSP\n`;
            }
        })
    }
    if (force.validNetworkCount > 0) {
        md += `## Networks\n`;
        force.forEachNetwork(net => {
            if (net.isValid) {
                md += `- ${net.name}\n`;
                const slots = net.slots;
                for (let i = 0; i < slots.length; i++) {
                    const node = net.getNode(i);
                    if (node) {
                        const slot = slots[i];
                        let levelMarker = "";
                        if (slot.level == 1) {
                            levelMarker = "├ ";
                        } else if (slot.level == 2) {
                            levelMarker = "┊├ ";
                        }
                        md += `  - ${levelMarker}**${slot.requirement}:** ${node.name}\n`;
                    }
                }
            }
        });
    }
    md += `**Total:** ${force.battleValue.toLocaleString("en-us")} BV`;
    if (force.battlefieldSupportPoints > 0) {
        md += ` & ${force.battlefieldSupportPoints.toLocaleString("en-us")} BSP`;
    }
    md += "\n";

    navigator.clipboard.writeText(md);

    showToolbarButtonSuccess(button, "markdown_copy");
}

function saveForce(button, force) {
    saveForceToStorage("force-builder.current", force);

    showToolbarButtonSuccess(button, "save");
}

function downloadForce(button, force) {
    const saveData = createSaveDataFromForce(force);
    const saveDataString = JSON.stringify(saveData);

    const temp = document.createElement("a");
    temp.download = "force.json";
    temp.href = "data:application/json;charset=utf-8," + encodeURIComponent(saveDataString);
    document.body.appendChild(temp);
    temp.click();
    document.body.removeChild(temp);

    showToolbarButtonSuccess(button, "download");
}

function uploadForce(button) {
    const temp = document.createElement("input");
    temp.type = "file";
    temp.addEventListener("change", changed => {
        const file = changed.target.files[0];
        const reader = new FileReader();

        const appContainer = document.getElementById("app-content");
        appContainer.innerHTML = "Loading";
        const dotsSpan = document.createElement("span");
        appContainer.appendChild(dotsSpan);

        const timer = setInterval(() => {
            if (dotsSpan.innerText == "...") {
                dotsSpan.innerText = "";
            } else {
                dotsSpan.innerText += ".";
            }
        }, 500);

        reader.addEventListener("load", loaded => {
            const fileContent = loaded.target.result;
            const saveData = JSON.parse(fileContent);
            loadForceFromSaveData(saveData, force => {
                clearInterval(timer);
                initializeInterface(force);
            });
        });
        reader.readAsText(file, "UTF-8");
    });

    temp.click();
}

function createSaveDataFromForce(force) {
    const saveData = { version: 1 };
    saveData.name = force.name;
    saveData.era = force.era;
    saveData.faction = force.faction;
    saveData.formations = [];
    saveData.support = [];
    saveData.networks = [];

    force.forEachFormation(formation => {
        const formationData = {};
        formationData.name = formation.name;
        formationData.units = [];
        formation.forEachUnit(unit => {
            const unitData = {};
            unitData.name = unit.nickname;
            unitData.mech = unit.id;
            unitData.gunnery = unit.gunnery;
            unitData.piloting = unit.piloting;
            unitData.ammo = [];
            unit.forEachAmmoBin(bin => {
                const binData = {
                    weapon: bin.weaponType,
                    location: bin.location,
                    ammo: bin.ammoType
                };
                unitData.ammo.push(binData);
            });
            formationData.units.push(unitData);
        });
        saveData.formations.push(formationData);
    });

    force.forEachSupport(support => {
        const supportData = {};
        if (support.isAsset) {
            supportData.asset = support.baseName;
            supportData.improved = support.improved;
        } else if (support.isStrike) {
            supportData.strike = support.baseName;
        }
        supportData.name = support.nickname;
        saveData.support.push(supportData);
    });

    force.forEachNetwork(network => {
        const networkData = {};
        networkData.name = network.nickname;
        networkData.config = network.networkType;
        networkData.links = [];
        const slots = network.slots;
        for (let i = 0; i < slots.length; i++) {
            const unitInSlot = network.getNode(i);
            const unitId = unitInSlot ? force.calculateUnitId(unitInSlot) : "";
            networkData.links.push(unitId);
        }
        saveData.networks.push(networkData);
    });

    return saveData;
}

function saveForceToStorage(key, force) {
    const saveData = createSaveDataFromForce(force);
    const saveDataString = JSON.stringify(saveData);
    localStorage.setItem(key, saveDataString);
}

function loadForceFromStorage(key, loadCompleted) {
    const saveDataString = localStorage.getItem(key);
    if (!saveDataString) {
        loadCompleted(createDefaultForce());
        return;
    }
    const saveData = JSON.parse(saveDataString);
    loadForceFromSaveData(saveData, loadCompleted);
}

function loadForceFromSaveData(saveData, loadCompleted) {
    const unitIds = [];
    saveData.formations.forEach(f => {
        f.units.forEach(u => {
            if (unitIds.indexOf(u.mech) < 0) {
                unitIds.push(u.mech);
            }
        });
    });

    if (unitIds.length > 0) {
        let searchParams = new URLSearchParams();
        searchParams.append("ids", unitIds.join(","));
        let getUri = getGetServiceUrl();
        getUri += searchParams.toString();

        window
            .fetch(getUri)
            .then((response) => {
                if (!response.ok) {
                    const force = createDefaultForce();
                    loadCompleted(force);
                } else {
                    response.json().then(responseData => {
                        const force = createForceFromSaveDataAndKnownProps(saveData, responseData.units);
                        loadCompleted(force);
                    });
                }
            })
    } else {
        const force = createForceFromSaveDataAndKnownProps(saveData, []);
        loadCompleted(force);
    }
}

function createForceFromSaveDataAndKnownProps(saveData, knownUnitProps) {
    const force = new Force();
    force.name = saveData.name;
    force.era = saveData.era;
    force.faction = saveData.faction;

    saveData.formations.forEach(formationData => {
        const formation = new Formation(formationData.name);

        formationData.units.forEach(unitData => {
            const unitProps = knownUnitProps.find(x => x.id == unitData.mech);
            if (unitProps) {
                const unit = new Unit(unitProps, force.homingMissileTracker, force.networkTrackerFactory);
                if (unitData.name) {
                    unit.nickname = unitData.name;
                }
                unit.gunnery = unitData.gunnery;
                unit.piloting = unitData.piloting;

                let i = 0;
                unit.forEachAmmoBin(bin => {
                    bin.ammoType = unitData.ammo[i].ammo;
                    i++;
                });

                formation.addUnit(unit);
            } else {
                console.log(`Unable to load unit with id: ${unitData.mech}`);
            }
        });

        force.addFormation(formation);
    });

    saveData.support.forEach(supportData => {
        if (supportData.asset) {
            const assetProps = knownSupportAssets.find(x => x.name == supportData.asset);
            const asset = new BattlefieldSupportElement(assetProps, force.homingMissileTracker);
            if (supportData.improved) {
                asset.improved = true;
            }
            if (supportData.name) {
                asset.nickname = supportData.name;
            }
            force.addSupport(asset);

        } else if (supportData.strike) {
            const strikeProps = knownSupportStrikes.find(x => x.name == supportData.strike);
            const strike = new BattlefieldSupportElement(strikeProps, force.homingMissileTracker);
            if (supportData.name) {
                strike.nickname = supportData.name;
            }
            force.addSupport(strike);
        }
    });

    if (saveData.networks) {
        saveData.networks.forEach(networkData => {
            const network = new Network(networkData.config);
            network.nickname = networkData.name;
            if (networkData.links) {
                for (let i = 0; i < networkData.links.length; i++) {
                    const link = networkData.links[i];
                    if (link && link.length > 0) {
                        const unitForLink = force.getUnitById(link);
                        network.setNode(i, unitForLink);
                    }
                }
            }
            force.addNetwork(network);
        });
    }

    return force;
}

function createDefaultForce() {
    const force = new Force();

    force.name = "BattleTech Force";
    force.era = "any";
    force.faction = "any";

    const formation1 = new Formation("Formation 1");
    force.addFormation(formation1);
    return force;
}

function getSearchServiceUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const localParam = urlParams.get("local");
    if (localParam == "true") {
        return "http://localhost:7071/api/search?";
    }
    return "https://fwti-unitsearch.azurewebsites.net/api/search?";
}

function getGetServiceUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const localParam = urlParams.get("local");
    if (localParam == "true") {
        return "http://localhost:7071/api/get?";
    }
    return "https://fwti-unitsearch.azurewebsites.net/api/get?";
}

(function () {
    const appContainer = document.getElementById("app-content");
    appContainer.innerHTML = "Loading";
    const dotsSpan = document.createElement("span");
    appContainer.appendChild(dotsSpan);

    const timer = setInterval(() => {
        if (dotsSpan.innerText == "...") {
            dotsSpan.innerText = "";
        } else {
            dotsSpan.innerText += ".";
        }
    }, 500);

    loadForceFromStorage("force-builder.current", force => {
        clearInterval(timer);
        initializeInterface(force);
    });
})();
