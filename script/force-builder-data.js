function getUnitTypeString(abbreviation) {
    if (abbreviation.startsWith("BM")) {
        return "BattleMech";
    } else if (abbreviation.startsWith("IM")) {
        return "IndustrialMech";
    } else if (abbreviation.startsWith("PM")) {
        return "ProtoMech";
    } else if (abbreviation.startsWith("BA")) {
        return "Battle Armor";
    } else if (abbreviation.startsWith("CI")) {
        return "Conventional Infantry";
    } else if (abbreviation.startsWith("CV")) {
        return "Combat Vehicle";
    } else if (abbreviation.startsWith("LAM")) {
        return "Land Air ′Mech";
    } else if (abbreviation.startsWith("QV")) {
        return "QuadVee";
    } else return "Unknown";
}

function getWeaponName(weaponId) {
    const weapon = knownWeapons.find((x) => x.id == weaponId);
    return weapon ? weapon.name : weaponId;
}

function getAmmoName(weaponId, ammoId, count) {
    const weapon = knownWeapons.find((x) => x.id == weaponId);
    const ammo = weapon ? weapon.ammoTypes.find((x) => x.id == ammoId) : undefined;
    if (ammo) {
        let name = ammo.name;
        if (count) {
            let shotCount = count;
            if (ammo.shotMultiplier) {
                shotCount = Math.floor(shotCount * ammo.shotMultiplier);
            }
            name = `${name} (${shotCount})`;
        }
        return name;
    } else {
        return ammoId;
    }
}

function getAmmoAdditionalBV(weaponId, ammoId) {
    const weapon = knownWeapons.find((x) => x.id == weaponId);
    const ammo = weapon ? weapon.ammoTypes.find((x) => x.id == ammoId) : undefined;
    return (ammo && ammo.extraBV) ? ammo.extraBV : 0;
}

function getTAGAdditionalBV(weaponId, ammoId) {
    const weapon = knownWeapons.find((x) => x.id == weaponId);
    const ammo = weapon ? weapon.ammoTypes.find((x) => x.id == ammoId) : undefined;
    return (ammo && ammo.tagBV) ? ammo.tagBV : 0;
}

function getAmmoRulesLevel(weaponId, ammoId) {
    const weapon = knownWeapons.find((x) => x.id == weaponId);
    const ammo = weapon ? weapon.ammoTypes.find((x) => x.id == ammoId) : undefined;
    return (ammo && ammo.level) ? ammo.level : 0;
}

function getAmmoTypes(weaponId) {
    const weapon = knownWeapons.find((x) => x.id == weaponId);
    return weapon ? weapon.ammoTypes : [{id: "standard", name: "Standard"}];
}

function getKnownUnits() {
    return knownUnits;
}

function getKnownUnit(unitId) {
    return knownUnits.find((x) => x.id == unitId);
}

function getRulesLevelString(level) {
    // Replaced this for Core Rulebook era
    // Previously:
    //     0 - Undefined
    //     1 - Introductory
    //     2 - Standard
    //     3 - Advanced
    //     4 - Experimental
    //     5 - Non-Canon
    switch (level) {
        case 2: return "Core";
        case 3: return "Non-Core";
        default: return "Undefined";
    }
}

function getAdjustedRulesLevel(unit) {
    let level = unit.unitProps.level;

    // Check for higher rules level ammo
    unit.unitProps.ammo.forEach((ammoBin, index) => {
        let ammoLevel = getAmmoRulesLevel(ammoBin.type, unit.ammoTypes.get(index));
        if (ammoLevel > level) {
            level = ammoLevel;
        }
    });

    return level;
}

function isAvailabilityMatch(availability, era, faction) {
    if (era == "any" && faction == "any") {
        return true;
    }
    if (!availability) {
        return false;
    }
    for (let i = 0; i < availability.length; i++) {
        if (era == "any" || era == availability[i].era) {
            for (let j = 0; j < availability[i].factions.length; j++) {
                if (faction == "any" || faction == availability[i].factions[j]) {
                    return true;
                }
            }
        }
    }

    return false;
}

function rollD6() {
    return Math.floor(Math.random() * 6) + 1;
}

function roll2D6() {
    return rollD6() + rollD6();
}

function getRandomGreenGunnery() {
    const roll = rollD6();
    switch (roll) {
        case 1:
            return 6;
        case 2:
        case 3:
            return 5;
        case 4:
        case 5:
        case 6:
            return 4;
    }
}

function getRandomGreenPiloting() {
    const roll = rollD6();
    switch (roll) {
        case 1:
            return 7;
        case 2:
        case 3:
        case 4:
        case 5:
            return 6;
        case 6:
            return 5;
    }
}

function getRandomRegularGunnery() {
    const roll = rollD6();
    switch (roll) {
        case 1:
        case 2:
        case 3:
        case 4:
            return 4;
        case 5:
        case 6:
            return 3;
    }
}

function getRandomRegularPiloting() {
    const roll = rollD6();
    switch (roll) {
        case 1:
        case 2:
            return 6;
        case 3:
        case 4:
            return 5;
        case 5:
        case 6:
            return 4;
    }
}

function getRandomVeteranGunnery() {
    const roll = rollD6();
    switch (roll) {
        case 1:
        case 2:
            return 4;
        case 3:
        case 4:
            return 3;
        case 5:
        case 6:
            return 2;
    }
}

function getRandomVeteranPiloting() {
    const roll = rollD6();
    switch (roll) {
        case 1:
        case 2:
            return 5;
        case 3:
        case 4:
            return 4;
        case 5:
        case 6:
            return 3;
    }
}

function getRandomEliteGunnery() {
    const roll = rollD6();
    switch (roll) {
        case 1:
        case 2:
            return 3;
        case 3:
        case 4:
            return 2;
        case 5:
        case 6:
            return 1;
    }
}

function getRandomElitePiloting() {
    const roll = rollD6();
    switch (roll) {
        case 1:
        case 2:
            return 4;
        case 3:
        case 4:
            return 3;
        case 5:
        case 6:
            return 2;
    }
}

let knownUnits = [];

const knownWeapons = [
    {
        id: "nailrivetgun", 
        name: "Nail/Rivet Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (300)"}
        ]
    },
    {
        id: "is:lightmachinegun", 
        name: "Light Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (200)"}
        ]
    },
    {
        id: "is:lightmachinegun:halfton", 
        name: "Light Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (100)"}
        ]
    },
    {
        id: "is:machinegun", 
        name: "Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (200)"}
        ]
    },
    {
        id: "is:machinegun:halfton", 
        name: "Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (100)"}
        ]
    },
    {
        id: "is:heavymachinegun", 
        name: "Heavy Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (100)"}
        ]
    },
    {
        id: "is:heavymachinegun:halfton", 
        name: "Heavy Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (50)"}
        ]
    },
    {
        id: "is:grenadelauncher", 
        name: "Vehicular Grenade Launcher", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "chaff", name: "Chaff"},
            {id: "fragmentation", name: "Fragmentation"},
            {id: "incendiary", name: "Incendiary", extraBV: 7.5},
            {id: "smoke", name: "Smoke"},
        ]
    },
    {
        id: "is:lightrifle", 
        name: "Light Rifle", 
        ammoTypes: [
            {id: "standard", name: "Standard (18)"}
        ]
    },
    {
        id: "is:mediumrifle", 
        name: "Medium Rifle", 
        ammoTypes: [
            {id: "standard", name: "Standard (9)"}
        ]
    },
    {
        id: "is:heavyrifle", 
        name: "Heavy Rifle", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"}
        ]
    },
    {
        id: "is:ac2", 
        name: "AC/2", 
        ammoTypes: [
            {id: "standard", name: "Standard (45)"},
            {id: "ap", name: "Armor-Piercing (36)"},
            {id: "caseless", name: "Caseless (90)"},
            {id: "flak", name: "Flak (45)"},
            {id: "flechette", name: "Flechette (45)", level: 3},
            {id: "precision", name: "Precision (27)"},
            {id: "tracer", name: "Tracer (45)", extraBV: 1.25, level: 3},
        ]
    },
    {
        id: "is:ac5", 
        name: "AC/5", 
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "ap", name: "Armor-Piercing (16)"},
            {id: "caseless", name: "Caseless (40)"},
            {id: "flak", name: "Flak (20)"},
            {id: "flechette", name: "Flechette (20)", level: 3},
            {id: "precision", name: "Precision (12)"},
            {id: "tracer", name: "Tracer (20)", extraBV: 2.25, level: 3},
        ]
    },
    {
        id: "is:ac10", 
        name: "AC/10", 
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "ap", name: "Armor-Piercing (8)"},
            {id: "caseless", name: "Caseless (20)"},
            {id: "flak", name: "Flak (10)"},
            {id: "flechette", name: "Flechette (10)", level: 3},
            {id: "precision", name: "Precision (6)"},
            {id: "tracer", name: "Tracer (10)", extraBV: 3.75, level: 3},
        ]
    },
    {
        id: "is:ac20", 
        name: "AC/20", 
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
            {id: "ap", name: "Armor-Piercing (4)"},
            {id: "caseless", name: "Caseless (10)"},
            {id: "flak", name: "Flak (5)"},
            {id: "flechette", name: "Flechette (5)", level: 3},
            {id: "precision", name: "Precision (3)"},
            {id: "tracer", name: "Tracer (5)", extraBV: 5.5, level: 3},
        ]
    },
    {
        id: "is:lac2", 
        name: "Light AC/2", 
        ammoTypes: [
            {id: "standard", name: "Standard (45)"},
            {id: "ap", name: "Armor-Piercing (36)"},
            {id: "caseless", name: "Caseless (90)"},
            {id: "flak", name: "Flak (45)"},
            {id: "flechette", name: "Flechette (45)", level: 3},
            {id: "precision", name: "Precision (27)"},
            {id: "tracer", name: "Tracer (45)", extraBV: 1, level: 3},
        ]
    },
    {
        id: "is:lac5", 
        name: "Light AC/5", 
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "ap", name: "Armor-Piercing (16)"},
            {id: "caseless", name: "Caseless (40)"},
            {id: "flak", name: "Flak (20)"},
            {id: "flechette", name: "Flechette (20)", level: 3},
            {id: "precision", name: "Precision (12)"},
            {id: "tracer", name: "Tracer (20)", extraBV: 2, level: 3},
        ]
    },
    {
        id: "is:lb2xac",
        name: "LB 2-X AC",
        ammoTypes: [
            {id: "standard", name: "Standard (45)"},
            {id: "cluster", name: "Cluster (45)"}
        ]
    },
    {
        id: "is:lb5xac",
        name: "LB 5-X AC",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "cluster", name: "Cluster (20)"}
        ]
    },
    {
        id: "is:lb10xac",
        name: "LB 10-X AC",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "cluster", name: "Cluster (10)"}
        ]
    },
    {
        id: "is:lb20xac",
        name: "LB 20-X AC",
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
            {id: "cluster", name: "Cluster (5)"}
        ]
    },
    {
        id: "is:ultraac2",
        name: "Ultra AC/2",
        ammoTypes: [
            {id: "standard", name: "Standard (45)"}
        ]
    },
    {
        id: "is:ultraac5",
        name: "Ultra AC/5",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"}
        ]
    },
    {
        id: "is:ultraac10",
        name: "Ultra AC/10",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"}
        ]
    },
    {
        id: "is:ultraac20",
        name: "Ultra AC/20",
        ammoTypes: [
            {id: "standard", name: "Standard (5)"}
        ]
    },
    {
        id: "is:rac2",
        name: "Rotary AC/2",
        ammoTypes: [
            {id: "standard", name: "Standard (45)"},
            {id: "caseless", name: "Caseless (90)"}
        ]
    },
    {
        id: "is:rac5",
        name: "Rotary AC/5",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "caseless", name: "Caseless (40)"}
        ]
    },
    {
        id: "is:hvac2",
        name: "Hyper-Velocity AC/2",
        ammoTypes: [
            {id: "standard", name: "Standard (30)"}
        ]
    },
    {
        id: "is:hvac5",
        name: "Hyper-Velocity AC/5",
        ammoTypes: [
            {id: "standard", name: "Standard (15)"}
        ]
    },
    {
        id: "is:hvac10",
        name: "Hyper-Velocity AC/10",
        ammoTypes: [
            {id: "standard", name: "Standard (8)"}
        ]
    },
    {
        id: "is:primitiveac10", 
        name: "Primitive AC/10", 
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
        ]
    },
    {
        id: "is:lightgaussrifle",
        name: "Light Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (16)"},
        ]
    },
    {
        id: "is:magshot",
        name: "Magshot Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (50)"},
        ]
    },
    {
        id: "is:gaussrifleprototype",
        name: "Prototype Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
        ]
    },
    {
        id: "is:gaussrifle",
        name: "Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
        ]
    },
    {
        id: "is:heavygaussrifle",
        name: "Heavy Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (4)"},
        ]
    },
    {
        id: "is:improvedheavygaussrifle",
        name: "Improved Heavy Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (4)"},
        ]
    },
    {
        id: "is:silverbullet",
        name: "Silver Bullet Gauss",
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
        ]
    },
    {
        id: "is:ba-tubeartillery",
        name: "Tube Artillery",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "smoke", name: "Smoke (1)"},
        ]
    },
    {
        id: "is:thumper",
        name: "Thumper",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "cluster", name: "Cluster (20)"},
            {id: "copperhead", name: "Copperhead (20)", tagBV: 5},
            {id: "flechette", name: "Flechette (20)"},
            {id: "illumination", name: "Illumination (20)"},
            {id: "smoke", name: "Smoke (20)"},
        ]
    },
    {
        id: "is:sniper",
        name: "Sniper",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "cluster", name: "Cluster (10)"},
            {id: "copperhead", name: "Copperhead (10)", tagBV: 11},
            {id: "fascam", name: "FASCAM (10)", extraBV: 160},
            {id: "flechette", name: "Flechette (10)"},
            {id: "illumination", name: "Illumination (10)"},
            {id: "smoke", name: "Smoke (10)"},
        ]
    },
    {
        id: "is:longtom",
        name: "Long Tom",
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
            {id: "cluster", name: "Cluster (5)"},
            {id: "copperhead", name: "Copperhead (5)", tagBV: 46},
            {id: "fascam", name: "FASCAM (5)", extraBV: 100},
            {id: "flechette", name: "Flechette (5)"},
            {id: "illumination", name: "Illumination (5)"},
            {id: "smoke", name: "Smoke (5)"},
        ]
    },
    {
        id: "is:thumpercannon",
        name: "Thumper Cannon",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
        ]
    },
    {
        id: "is:snipercannon",
        name: "Sniper Cannon",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
        ]
    },
    {
        id: "is:longtomcannon",
        name: "Long Tom Cannon",
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
        ]
    },
    {
        id: "is:vehicleflamer",
        name: "Vehicle Flamer",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "coolant", name: "Coolant (20)", level: 3},
            {id: "inferno", name: "Inferno Fuel (20)", extraBV: 2, level: 3},
            {id: "water", name: "Water (20)", level: 3},
        ]
    },
    {
        id: "is:heavyflamer",
        name: "Heavy Flamer",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "coolant", name: "Coolant (10)", level: 3},
            {id: "inferno", name: "Inferno Fuel (10)", extraBV: 4, level: 3},
            {id: "water", name: "Water (10)", level: 3},
        ]
    },
    {
        id: "is:fluidgun",
        name: "Fluid Gun",
        ammoTypes: [
            {id: "standard", name: "Water (20)"},
            {id: "coolant", name: "Coolant (20)"},
            {id: "corrosive", name: "Corrosive (20)", extraBV: 2},
            {id: "flameretardant", name: "Flame-Retardant Foam (20)"},
            {id: "inferno", name: "Inferno Fuel (20)", extraBV: 2},
            {id: "oilslick", name: "Oil Slick (20)"},
            {id: "obscurant", name: "Obscurant (20)"},
        ]
    },
    {
        id: "is:plasmarifle",
        name: "Plasma Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"}
        ]
    },
    {
        id: "is:narc", 
        name: "Narc", 
        ammoTypes: [
            {id: "standard", name: "Homing (6)"},
            {id: "bola", name: "Bola (6)", level: 3},
            {id: "explosive", name: "Explosive (6)"}
        ]
    },
    {
        id: "is:ba-narc", 
        name: "Narc", 
        ammoTypes: [
            {id: "standard", name: "Homing (1)"},
        ]
    },
    {
        id: "is:inarc", 
        name: "iNarc", 
        ammoTypes: [
            {id: "standard", name: "Homing (4)"},
            {id: "ecm", name: "ECM (4)"},
            {id: "explosive", name: "Explosive (4)"},
            {id: "haywire", name: "Haywire (4)"},
            {id: "nemesis", name: "Nemesis (4)"}
        ]
    },
    {
        id: "is:c3remotesensorlauncher",
        name: "C3 Remote Sensor Launcher",
        ammoTypes: [
            {id: "standard", name: "Standard (4)"},
        ]
    },
    {
        id: "is:srm2", 
        name: "SRM 2", 
        ammoTypes: [
            {id: "standard", name: "Standard (50)"},
            {id: "acid", name: "Acid (50)"},
            {id: "arad", name: "Anti-Radiation (50)", extraBV: 0.9, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (50)", requirement:"artemisiv"},
            {id: "fragmentation", name: "Fragmentation (50)", level: 3},
            {id: "harpoon", name: "Harpoon (50)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (25)", extraBV: 1.5, level: 3},
            {id: "inferno", name: "Inferno (50)"},
            {id: "magneticpulse", name: "Magnetic-Pulse (50)", extraBV: 3, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (50)", level: 3},
            {id: "narc", name: "Narc-Equipped (50)"},
            {id: "smoke", name: "Smoke (50)", level: 3},
            {id: "tandem", name: "Tandem-Charge (25)", extraBV: 3, level: 3},
            {id: "teargas", name: "Tear Gas (50)", level: 3},
        ]
    },
    {
        id: "is:srm4", 
        name: "SRM 4", 
        ammoTypes: [
            {id: "standard", name: "Standard (25)"},
            {id: "acid", name: "Acid (25)"},
            {id: "arad", name: "Anti-Radiation (25)", extraBV: 1.5, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (25)", requirement:"artemisiv"},
            {id: "fragmentation", name: "Fragmentation (25)", level: 3},
            {id: "harpoon", name: "Harpoon (25)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (12)", extraBV: 2.5, level: 3},
            {id: "inferno", name: "Inferno (25)"},
            {id: "magneticpulse", name: "Magnetic-Pulse (25)", extraBV: 5, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (25)", level: 3},
            {id: "narc", name: "Narc-Equipped (25)"},
            {id: "smoke", name: "Smoke (25)", level: 3},
            {id: "tandem", name: "Tandem-Charge (12)", extraBV: 5, level: 3},
            {id: "teargas", name: "Tear Gas (25)", level: 3},
        ]
    },
    {
        id: "is:srm6", 
        name: "SRM 6", 
        ammoTypes: [
            {id: "standard", name: "Standard (15)"},
            {id: "acid", name: "Acid (15)"},
            {id: "arad", name: "Anti-Radiation (15)", extraBV: 2.1, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (15)", requirement:"artemisiv"},
            {id: "fragmentation", name: "Fragmentation (15)", level: 3},
            {id: "harpoon", name: "Harpoon (15)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (7)", extraBV: 3.5, level: 3},
            {id: "inferno", name: "Inferno (15)"},
            {id: "magneticpulse", name: "Magnetic-Pulse (15)", extraBV: 7, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (15)", level: 3},
            {id: "narc", name: "Narc-Equipped (15)"},
            {id: "smoke", name: "Smoke (15)", level: 3},
            {id: "tandem", name: "Tandem-Charge (7)", extraBV: 7, level: 3},
            {id: "teargas", name: "Tear Gas (15)", level: 3},
        ]
    },
    {
        id: "is:srm2:os", 
        name: "SRM 2 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "acid", name: "Acid"},
            {id: "arad", name: "Anti-Radiation", extraBV: 1.2, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped", requirement:"artemisiv"},
            {id: "fragmentation", name: "Fragmentation", level: 3},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 2, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "magneticpulse", name: "Magnetic-Pulse", extraBV: 4, level: 3},
            {id: "mineclearance", name: "Mine-Clearance", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "tandem", name: "Tandem-Charge", extraBV: 4, level: 3},
            {id: "teargas", name: "Tear Gas", level: 3},
        ]
    },
    {
        id: "is:srm4:os", 
        name: "SRM 4 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "acid", name: "Acid"},
            {id: "arad", name: "Anti-Radiation", extraBV: 2.4, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped", requirement:"artemisiv"},
            {id: "fragmentation", name: "Fragmentation", level: 3},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 4, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "magneticpulse", name: "Magnetic-Pulse", extraBV: 8, level: 3},
            {id: "mineclearance", name: "Mine-Clearance", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "tandem", name: "Tandem-Charge", extraBV: 8, level: 3},
            {id: "teargas", name: "Tear Gas", level: 3},
        ]
    },
    {
        id: "is:srm6:os", 
        name: "SRM 6 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "acid", name: "Acid"},
            {id: "arad", name: "Anti-Radiation", extraBV: 3.6, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped", requirement:"artemisiv"},
            {id: "fragmentation", name: "Fragmentation", level: 3},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 6, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "magneticpulse", name: "Magnetic-Pulse", extraBV: 12, level: 3},
            {id: "mineclearance", name: "Mine-Clearance", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "tandem", name: "Tandem-Charge", extraBV: 12, level: 3},
            {id: "teargas", name: "Tear Gas", level: 3},
        ]
    },
    {
        id: "is:srt2", 
        name: "SRT 2", 
        ammoTypes: [
            {id: "standard", name: "Standard (50)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (50)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:srt4", 
        name: "SRT 4", 
        ammoTypes: [
            {id: "standard", name: "Standard (25)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (25)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:srt6", 
        name: "SRT 6", 
        ammoTypes: [
            {id: "standard", name: "Standard (15)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (15)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:srt2:os", 
        name: "SRT 2 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "artemisiv", name: "Artemis IV-Equipped", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:srt4:os", 
        name: "SRT 4 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "artemisiv", name: "Artemis IV-Equipped", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:srt6:os", 
        name: "SRT 6 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "artemisiv", name: "Artemis IV-Equipped", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:streaksrm2", 
        name: "Streak SRM 2", 
        ammoTypes: [
            {id: "standard", name: "Standard (50)"}
        ]
    },
    {
        id: "is:streaksrm4", 
        name: "Streak SRM 4", 
        ammoTypes: [
            {id: "standard", name: "Standard (25)"}
        ]
    },
    {
        id: "is:streaksrm6", 
        name: "Streak SRM 6", 
        ammoTypes: [
            {id: "standard", name: "Standard (15)"}
        ]
    },
    {
        id: "is:streaksrm2:os", 
        name: "Streak SRM 2 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:streaksrm4:os", 
        name: "Streak SRM 4 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:streaksrm6:os", 
        name: "Streak SRM 6 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:lrm5", 
        name: "LRM 5", 
        ammoTypes: [
            {id: "standard", name: "Standard (24)"},
            {id: "arad", name: "Anti-Radiation (24)", extraBV: 1.8, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (24)", requirement:"artemisiv"},
            {id: "ftl", name: "Follow-the-Leader (12)", extraBV: 3, level: 3},
            {id: "fragmentation", name: "Fragmentation (24)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (12)", extraBV: 3, level: 3},
            {id: "incendiary", name: "Incendiary (24)", level: 3},
            {id: "magneticpulse", name: "Magnetic-Pulse (24)", extraBV: 6, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (24)", level: 3},
            {id: "narc", name: "Narc-Equipped (24)"},
            {id: "semiguided", name: "Semi-Guided (24)"},
            {id: "smoke", name: "Smoke (24)", level: 3},
            {id: "swarm", name: "Swarm (24)", level: 3},
            {id: "swarmi", name: "Swarm-I (24)", extraBV: 1.2, level: 3},
            {id: "thunder", name: "Thunder (24)"},
            {id: "thunder-active", name: "Thunder-Active (12)", extraBV: 72, level: 3},
            {id: "thunder-augmented", name: "Thunder-Augmented (12)", extraBV: 201.6, level: 3},
            {id: "thunder-inferno", name: "Thunder-Inferno (12)", extraBV: 60, level: 3},
            {id: "thunder-vibra", name: "Thunder-Vibrabomb (12)", extraBV: 60, level: 3},
        ]
    },
    {
        id: "is:lrm10", 
        name: "LRM 10", 
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
            {id: "arad", name: "Anti-Radiation (12)", extraBV: 3.3, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (12)", requirement:"artemisiv"},
            {id: "ftl", name: "Follow-the-Leader (6)", extraBV: 5.5, level: 3},
            {id: "fragmentation", name: "Fragmentation (12)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (6)", extraBV: 5.5, level: 3},
            {id: "incendiary", name: "Incendiary (12)", level: 3},
            {id: "magneticpulse", name: "Magnetic-Pulse (12)", extraBV: 11, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (12)", level: 3},
            {id: "narc", name: "Narc-Equipped (12)"},
            {id: "semiguided", name: "Semi-Guided (12)"},
            {id: "smoke", name: "Smoke (12)", level: 3},
            {id: "swarm", name: "Swarm (12)", level: 3},
            {id: "swarmi", name: "Swarm-I (12)", extraBV: 2.2, level: 3},
            {id: "thunder", name: "Thunder (12)"},
            {id: "thunder-active", name: "Thunder-Active (6)", extraBV: 72, level: 3},
            {id: "thunder-augmented", name: "Thunder-Augmented (6)", extraBV: 168, level: 3},
            {id: "thunder-inferno", name: "Thunder-Inferno (6)", extraBV: 60, level: 3},
            {id: "thunder-vibra", name: "Thunder-Vibrabomb (6)", extraBV: 60, level: 3},
        ]
    },
    {
        id: "is:lrm15", 
        name: "LRM 15", 
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
            {id: "arad", name: "Anti-Radiation (8)", extraBV: 5.1, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (8)", requirement:"artemisiv"},
            {id: "ftl", name: "Follow-the-Leader (4)", extraBV: 8.5, level: 3},
            {id: "fragmentation", name: "Fragmentation (8)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (4)", extraBV: 8.5, level: 3},
            {id: "incendiary", name: "Incendiary (8)", level: 3},
            {id: "magneticpulse", name: "Magnetic-Pulse (8)", extraBV: 17, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (8)", level: 3},
            {id: "narc", name: "Narc-Equipped (8)"},
            {id: "semiguided", name: "Semi-Guided (8)"},
            {id: "smoke", name: "Smoke (8)", level: 3},
            {id: "swarm", name: "Swarm (8)", level: 3},
            {id: "swarmi", name: "Swarm-I (8)", extraBV: 3.4, level: 3},
            {id: "thunder", name: "Thunder (8)"},
            {id: "thunder-active", name: "Thunder-Active (4)", extraBV: 72, level: 3},
            {id: "thunder-augmented", name: "Thunder-Augmented (4)", extraBV: 179.2, level: 3},
            {id: "thunder-inferno", name: "Thunder-Inferno (4)", extraBV: 60, level: 3},
            {id: "thunder-vibra", name: "Thunder-Vibrabomb (4)", extraBV: 60, level: 3},
        ]
    },
    {
        id: "is:lrm20", 
        name: "LRM 20", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
            {id: "arad", name: "Anti-Radiation (6)", extraBV: 6.9, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (6)", requirement:"artemisiv"},
            {id: "ftl", name: "Follow-the-Leader (3)", extraBV: 11.5, level: 3},
            {id: "fragmentation", name: "Fragmentation (6)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (3)", extraBV: 11.5, level: 3},
            {id: "incendiary", name: "Incendiary (6)", level: 3},
            {id: "magneticpulse", name: "Magnetic-Pulse (6)", extraBV: 23, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (6)", level: 3},
            {id: "narc", name: "Narc-Equipped (6)"},
            {id: "semiguided", name: "Semi-Guided (6)"},
            {id: "smoke", name: "Smoke (6)", level: 3},
            {id: "swarm", name: "Swarm (6)", level: 3},
            {id: "swarmi", name: "Swarm-I (6)", extraBV: 4.6, level: 3},
            {id: "thunder", name: "Thunder (6)"},
            {id: "thunder-active", name: "Thunder-Active (3)", extraBV: 72, level: 3},
            {id: "thunder-augmented", name: "Thunder-Augmented (3)", extraBV: 168, level: 3},
            {id: "thunder-inferno", name: "Thunder-Inferno (3)", extraBV: 60, level: 3},
            {id: "thunder-vibra", name: "Thunder-Vibrabomb (3)", extraBV: 60, level: 3},
        ]
    },
    {
        id: "is:lrt5", 
        name: "LRT 5", 
        ammoTypes: [
            {id: "standard", name: "Standard (24)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (24)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:lrt10", 
        name: "LRT 10", 
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (12)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:lrt15", 
        name: "LRT 15", 
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (8)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:lrt20", 
        name: "LRT 20", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (6)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:nlrm5", 
        name: "Enhanced LRM 5", 
        ammoTypes: [
            {id: "standard", name: "Standard (24)"},
            {id: "arad", name: "Anti-Radiation (24)", extraBV: 2.1, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (24)", requirement:"artemisiv"},
            {id: "ftl", name: "Follow-the-Leader (12)", extraBV: 3.5, level: 3},
            {id: "fragmentation", name: "Fragmentation (24)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (12)", extraBV: 3.5, level: 3},
            {id: "incendiary", name: "Incendiary (24)", level: 3},
            {id: "magneticpulse", name: "Magnetic-Pulse (24)", extraBV: 7, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (24)", level: 3},
            {id: "narc", name: "Narc-Equipped (24)"},
            {id: "semiguided", name: "Semi-Guided (24)"},
            {id: "smoke", name: "Smoke (24)", level: 3},
            {id: "swarm", name: "Swarm (24)", level: 3},
            {id: "swarmi", name: "Swarm-I (24)", extraBV: 1.4, level: 3},
            {id: "thunder", name: "Thunder (24)"},
            {id: "thunder-active", name: "Thunder-Active (12)", extraBV: 72, level: 3},
            {id: "thunder-augmented", name: "Thunder-Augmented (12)", extraBV: 201.6, level: 3},
            {id: "thunder-inferno", name: "Thunder-Inferno (12)", extraBV: 60, level: 3},
            {id: "thunder-vibra", name: "Thunder-Vibrabomb (12)", extraBV: 60, level: 3},
        ]
    },
    {
        id: "is:nlrm10", 
        name: "Enhanced LRM 10", 
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
            {id: "arad", name: "Anti-Radiation (12)", extraBV: 3.9, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (12)", requirement:"artemisiv"},
            {id: "ftl", name: "Follow-the-Leader (6)", extraBV: 6.5, level: 3},
            {id: "fragmentation", name: "Fragmentation (12)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (6)", extraBV: 6.5, level: 3},
            {id: "incendiary", name: "Incendiary (12)", level: 3},
            {id: "magneticpulse", name: "Magnetic-Pulse (12)", extraBV: 13, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (12)", level: 3},
            {id: "narc", name: "Narc-Equipped (12)"},
            {id: "semiguided", name: "Semi-Guided (12)"},
            {id: "smoke", name: "Smoke (12)", level: 3},
            {id: "swarm", name: "Swarm (12)", level: 3},
            {id: "swarmi", name: "Swarm-I (12)", extraBV: 2.6, level: 3},
            {id: "thunder", name: "Thunder (12)"},
            {id: "thunder-active", name: "Thunder-Active (6)", extraBV: 72, level: 3},
            {id: "thunder-augmented", name: "Thunder-Augmented (6)", extraBV: 168, level: 3},
            {id: "thunder-inferno", name: "Thunder-Inferno (6)", extraBV: 60, level: 3},
            {id: "thunder-vibra", name: "Thunder-Vibrabomb (6)", extraBV: 60, level: 3},
        ]
    },
    {
        id: "is:nlrm15", 
        name: "Enhanced LRM 15", 
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
            {id: "arad", name: "Anti-Radiation (8)", extraBV: 6, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (8)", requirement:"artemisiv"},
            {id: "ftl", name: "Follow-the-Leader (4)", extraBV: 10, level: 3},
            {id: "fragmentation", name: "Fragmentation (8)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (4)", extraBV: 10, level: 3},
            {id: "incendiary", name: "Incendiary (8)", level: 3},
            {id: "magneticpulse", name: "Magnetic-Pulse (8)", extraBV: 20, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (8)", level: 3},
            {id: "narc", name: "Narc-Equipped (8)"},
            {id: "semiguided", name: "Semi-Guided (8)"},
            {id: "smoke", name: "Smoke (8)", level: 3},
            {id: "swarm", name: "Swarm (8)", level: 3},
            {id: "swarmi", name: "Swarm-I (8)", extraBV: 4, level: 3},
            {id: "thunder", name: "Thunder (8)"},
            {id: "thunder-active", name: "Thunder-Active (4)", extraBV: 72, level: 3},
            {id: "thunder-augmented", name: "Thunder-Augmented (4)", extraBV: 179.2, level: 3},
            {id: "thunder-inferno", name: "Thunder-Inferno (4)", extraBV: 60, level: 3},
            {id: "thunder-vibra", name: "Thunder-Vibrabomb (4)", extraBV: 60, level: 3},
        ]
    },
    {
        id: "is:nlrm20", 
        name: "Enhanced LRM 20", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
            {id: "arad", name: "Anti-Radiation (6)", extraBV: 7.8, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (6)", requirement:"artemisiv"},
            {id: "ftl", name: "Follow-the-Leader (3)", extraBV: 13, level: 3},
            {id: "fragmentation", name: "Fragmentation (6)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (3)", extraBV: 13, level: 3},
            {id: "incendiary", name: "Incendiary (6)", level: 3},
            {id: "magneticpulse", name: "Magnetic-Pulse (6)", extraBV: 26, level: 3},
            {id: "mineclearance", name: "Mine-Clearance (6)", level: 3},
            {id: "narc", name: "Narc-Equipped (6)"},
            {id: "semiguided", name: "Semi-Guided (6)"},
            {id: "smoke", name: "Smoke (6)", level: 3},
            {id: "swarm", name: "Swarm (6)", level: 3},
            {id: "swarmi", name: "Swarm-I (6)", extraBV: 5.2, level: 3},
            {id: "thunder", name: "Thunder (6)"},
            {id: "thunder-active", name: "Thunder-Active (3)", extraBV: 72, level: 3},
            {id: "thunder-augmented", name: "Thunder-Augmented (3)", extraBV: 168, level: 3},
            {id: "thunder-inferno", name: "Thunder-Inferno (3)", extraBV: 60, level: 3},
            {id: "thunder-vibra", name: "Thunder-Vibrabomb (3)", extraBV: 60, level: 3},
        ]
    },
    {
        id: "is:elrm5", 
        name: "ELRM 5", 
        ammoTypes: [
            {id: "standard", name: "Standard (18)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (18)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:elrm10", 
        name: "ELRM 10", 
        ammoTypes: [
            {id: "standard", name: "Standard (9)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (9)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:elrm15", 
        name: "ELRM 15", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (6)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:elrm20", 
        name: "ELRM 20", 
        ammoTypes: [
            {id: "standard", name: "Standard (4)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (4)", requirement:"artemisiv"},
        ]
    },
    {
        id: "is:mechmortar1", 
        name: "’Mech Mortar/1", 
        ammoTypes: [
            {id: "standard", name: "Armor Piercing (24)"},
            {id: "airburst", name: "Airburst (24)"},
            {id: "antipersonnel", name: "Anti-Personnel (24)"},
            {id: "flare", name: "Flare (24)"},
            {id: "semiguided", name: "Semi-Guided (24)"},
            {id: "smoke", name: "Smoke (24)"},
        ]
    },
    {
        id: "is:mechmortar2", 
        name: "’Mech Mortar/2", 
        ammoTypes: [
            {id: "standard", name: "Armor Piercing (12)"},
            {id: "airburst", name: "Airburst (12)"},
            {id: "antipersonnel", name: "Anti-Personnel (12)"},
            {id: "flare", name: "Flare (12)"},
            {id: "semiguided", name: "Semi-Guided (12)"},
            {id: "smoke", name: "Smoke (12)"},
        ]
    },
    {
        id: "is:mechmortar4", 
        name: "’Mech Mortar/4", 
        ammoTypes: [
            {id: "standard", name: "Armor Piercing (6)"},
            {id: "airburst", name: "Airburst (6)"},
            {id: "antipersonnel", name: "Anti-Personnel (6)"},
            {id: "flare", name: "Flare (6)"},
            {id: "semiguided", name: "Semi-Guided (6)"},
            {id: "smoke", name: "Smoke (6)"},
        ]
    },
    {
        id: "is:mechmortar8", 
        name: "’Mech Mortar/8", 
        ammoTypes: [
            {id: "standard", name: "Armor Piercing (4)"},
            {id: "airburst", name: "Airburst (4)"},
            {id: "antipersonnel", name: "Anti-Personnel (4)"},
            {id: "flare", name: "Flare (4)"},
            {id: "semiguided", name: "Semi-Guided (4)"},
            {id: "smoke", name: "Smoke (4)"},
        ]
    },
    {
        id: "is:mrm10",
        name: "MRM 10",
        ammoTypes: [
            {id: "standard", name: "Standard (24)"},
        ]
    },
    {
        id: "is:mrm20",
        name: "MRM 20",
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
        ]
    },
    {
        id: "is:mrm30",
        name: "MRM 30",
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
        ]
    },
    {
        id: "is:mrm40",
        name: "MRM 40",
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
        ]
    },
    {
        id: "is:mml3",
        name: "MML 3",
        ammoTypes: [
            {id: "lrm", name: "LRM (40)"},
            {id: "lrm-arad", name: "Anti-Radiation LRM (40)", extraBV: 1.2, level: 3},
            {id: "lrm-artemisiv", name: "Artemis IV-Equipped LRM (40)", requirement:"artemisiv"},
            {id: "lrm-ftl", name: "Follow-the-Leader LRM (20)", extraBV: 2, level: 3},
            {id: "lrm-fragmentation", name: "Fragmentation LRM (40)", level: 3},
            {id: "lrm-heatseeking", name: "Heat-Seeking LRM (20)", extraBV: 2, level: 3},
            {id: "lrm-incendiary", name: "Incendiary LRM (40)", level: 3},
            {id: "lrm-magneticpulse", name: "Magnetic-Pulse LRM (40)", extraBV: 4, level: 3},
            {id: "lrm-mineclearance", name: "Mine-Clearance LRM (40)", level: 3},
            {id: "lrm-narc", name: "Narc-Equipped LRM (40)"},
            {id: "lrm-semiguided", name: "Semi-Guided LRM (40)"},
            {id: "lrm-smoke", name: "Smoke LRM (40)", level: 3},
            {id: "lrm-swarm", name: "Swarm LRM (40)", level: 3},
            {id: "lrm-swarmi", name: "Swarm-I LRM (40)", extraBV: 0.8, level: 3},
            {id: "lrm-thunder", name: "Thunder LRM (40)"},
            {id: "lrm-thunder-active", name: "Thunder-Active LRM (20)", extraBV: 72, level: 3},
            {id: "lrm-thunder-augmented", name: "Thunder-Augmented LRM (20)", extraBV: 224, level: 3},
            {id: "lrm-thunder-inferno", name: "Thunder-Inferno LRM (20)", extraBV: 60, level: 3},
            {id: "lrm-thunder-vibra", name: "Thunder-Vibrabomb LRM (20)", extraBV: 60, level: 3},
            {id: "srm", name: "SRM (33)"},
            {id: "srm-acid", name: "Acid SRM (33)"},
            {id: "srm-arad", name: "Anti-Radiation SRM (33)", extraBV: 1.2, level: 3},
            {id: "srm-artemisiv", name: "Artemis IV-Equipped SRM (33)", requirement:"artemisiv"},
            {id: "srm-fragmentation", name: "Fragmentation SRM (33)", level: 3},
            {id: "srm-harpoon", name: "Harpoon SRM (33)", level: 3},
            {id: "srm-heatseeking", name: "Heat-Seeking SRM (16)", extraBV: 2, level: 3},
            {id: "srm-inferno", name: "Inferno SRM (33)"},
            {id: "srm-magneticpulse", name: "Magnetic-Pulse SRM (33)", extraBV: 4, level: 3},
            {id: "srm-mineclearance", name: "Mine-Clearance SRM (33)", level: 3},
            {id: "srm-narc", name: "Narc-Equipped SRM (33)"},
            {id: "srm-smoke", name: "Smoke SRM (33)", level: 3},
            {id: "srm-tandem", name: "Tandem-Charge SRM (16)", extraBV: 4, level: 3},
            {id: "srm-teargas", name: "Tear Gas SRM (33)", level: 3},
        ]
    },
    {
        id: "is:mml5",
        name: "MML 5",
        ammoTypes: [
            {id: "lrm", name: "LRM (24)"},
            {id: "lrm-arad", name: "Anti-Radiation LRM (24)", extraBV: 1.8, level: 3},
            {id: "lrm-artemisiv", name: "Artemis IV-Equipped LRM (24)", requirement:"artemisiv"},
            {id: "lrm-ftl", name: "Follow-the-Leader LRM (12)", extraBV: 3, level: 3},
            {id: "lrm-fragmentation", name: "Fragmentation LRM (24)", level: 3},
            {id: "lrm-heatseeking", name: "Heat-Seeking LRM (12)", extraBV: 3, level: 3},
            {id: "lrm-incendiary", name: "Incendiary LRM (24)", level: 3},
            {id: "lrm-magneticpulse", name: "Magnetic-Pulse LRM (24)", extraBV: 6, level: 3},
            {id: "lrm-mineclearance", name: "Mine-Clearance LRM (24)", level: 3},
            {id: "lrm-narc", name: "Narc-Equipped LRM (24)"},
            {id: "lrm-semiguided", name: "Semi-Guided LRM (24)"},
            {id: "lrm-smoke", name: "Smoke LRM (24)", level: 3},
            {id: "lrm-swarm", name: "Swarm LRM (24)", level: 3},
            {id: "lrm-swarmi", name: "Swarm-I LRM (24)", extraBV: 1.2, level: 3},
            {id: "lrm-thunder", name: "Thunder LRM (24)"},
            {id: "lrm-thunder-active", name: "Thunder-Active LRM (12)", extraBV: 72, level: 3},
            {id: "lrm-thunder-augmented", name: "Thunder-Augmented LRM (12)", extraBV: 201.6, level: 3},
            {id: "lrm-thunder-inferno", name: "Thunder-Inferno LRM (12)", extraBV: 60, level: 3},
            {id: "lrm-thunder-vibra", name: "Thunder-Vibrabomb LRM (12)", extraBV:60, level: 3},
            {id: "srm", name: "SRM (20)"},
            {id: "srm-acid", name: "Acid SRM (20)"},
            {id: "srm-arad", name: "Anti-Radiation SRM (20)", extraBV: 1.8, level: 3},
            {id: "srm-artemisiv", name: "Artemis IV-Equipped SRM (20)", requirement:"artemisiv"},
            {id: "srm-fragmentation", name: "Fragmentation SRM (20)", level: 3},
            {id: "srm-harpoon", name: "Harpoon SRM (20)", level: 3},
            {id: "srm-heatseeking", name: "Heat-Seeking SRM (10)", extraBV: 3, level: 3},
            {id: "srm-inferno", name: "Inferno SRM (20)"},
            {id: "srm-magneticpulse", name: "Magnetic-Pulse SRM (20)", extraBV: 6, level: 3},
            {id: "srm-mineclearance", name: "Mine-Clearance SRM (20)", level: 3},
            {id: "srm-narc", name: "Narc-Equipped SRM (20)"},
            {id: "srm-smoke", name: "Smoke SRM (20)", level: 3},
            {id: "srm-tandem", name: "Tandem-Charge SRM (10)", extraBV: 6, level: 3},
            {id: "srm-teargas", name: "Tear Gas SRM (20)", level: 3},
        ]
    },
    {
        id: "is:mml7",
        name: "MML 7",
        ammoTypes: [
            {id: "lrm", name: "LRM (17)"},
            {id: "lrm-arad", name: "Anti-Radiation LRM (17)", extraBV: 2.4, level: 3},
            {id: "lrm-artemisiv", name: "Artemis IV-Equipped LRM (17)", requirement:"artemisiv"},
            {id: "lrm-ftl", name: "Follow-the-Leader LRM (8)", extraBV: 4, level: 3},
            {id: "lrm-fragmentation", name: "Fragmentation LRM (17)", level: 3},
            {id: "lrm-heatseeking", name: "Heat-Seeking LRM (8)", extraBV: 4, level: 3},
            {id: "lrm-incendiary", name: "Incendiary LRM (17)", level: 3},
            {id: "lrm-magneticpulse", name: "Magnetic-Pulse LRM (17)", extraBV: 8, level: 3},
            {id: "lrm-mineclearance", name: "Mine-Clearance LRM (17)", level: 3},
            {id: "lrm-narc", name: "Narc-Equipped LRM (17)"},
            {id: "lrm-semiguided", name: "Semi-Guided LRM (17)"},
            {id: "lrm-smoke", name: "Smoke LRM (17)", level: 3},
            {id: "lrm-swarm", name: "Swarm LRM (17)", level: 3},
            {id: "lrm-swarmi", name: "Swarm-I LRM (17)", extraBV: 1.6, level: 3},
            {id: "lrm-thunder", name: "Thunder LRM (17)"},
            {id: "lrm-thunder-active", name: "Thunder-Active LRM (8)", extraBV: 67.2, level: 3},
            {id: "lrm-thunder-augmented", name: "Thunder-Augmented LRM (8)", extraBV: 179.2, level: 3},
            {id: "lrm-thunder-inferno", name: "Thunder-Inferno LRM (8)", extraBV: 56, level: 3},
            {id: "lrm-thunder-vibra", name: "Thunder-Vibrabomb LRM (8)", extraBV: 56, level: 3},
            {id: "srm", name: "SRM (14)"},
            {id: "srm-acid", name: "Acid SRM (14)"},
            {id: "srm-arad", name: "Anti-Radiation SRM (14)", extraBV: 2.4, level: 3},
            {id: "srm-artemisiv", name: "Artemis IV-Equipped SRM (14)", requirement:"artemisiv"},
            {id: "srm-fragmentation", name: "Fragmentation SRM (14)", level: 3},
            {id: "srm-harpoon", name: "Harpoon SRM (14)", level: 3},
            {id: "srm-heatseeking", name: "Heat-Seeking SRM (7)", extraBV: 4, level: 3},
            {id: "srm-inferno", name: "Inferno SRM (14)"},
            {id: "srm-magneticpulse", name: "Magnetic-Pulse SRM (14)", extraBV: 8, level: 3},
            {id: "srm-mineclearance", name: "Mine-Clearance SRM (14)", level: 3},
            {id: "srm-narc", name: "Narc-Equipped SRM (14)"},
            {id: "srm-smoke", name: "Smoke SRM (14)", level: 3},
            {id: "srm-tandem", name: "Tandem-Charge SRM (7)", extraBV: 8, level: 3},
            {id: "srm-teargas", name: "Tear Gas SRM (14)", level: 3},
        ]
    },
    {
        id: "is:mml9",
        name: "MML 9",
        ammoTypes: [
            {id: "lrm", name: "LRM (13)"},
            {id: "lrm-arad", name: "Anti-Radiation LRM (13)", extraBV: 3.3, level: 3},
            {id: "lrm-artemisiv", name: "Artemis IV-Equipped LRM (13)", requirement:"artemisiv"},
            {id: "lrm-ftl", name: "Follow-the-Leader LRM (6)", extraBV: 5.5, level: 3},
            {id: "lrm-fragmentation", name: "Fragmentation LRM (13)", level: 3},
            {id: "lrm-heatseeking", name: "Heat-Seeking LRM (6)", extraBV: 5.5, level: 3},
            {id: "lrm-incendiary", name: "Incendiary LRM (13)", level: 3},
            {id: "lrm-magneticpulse", name: "Magnetic-Pulse LRM (13)", extraBV: 11, level: 3},
            {id: "lrm-mineclearance", name: "Mine-Clearance LRM (13)", level: 3},
            {id: "lrm-narc", name: "Narc-Equipped LRM (13)"},
            {id: "lrm-semiguided", name: "Semi-Guided LRM (13)"},
            {id: "lrm-smoke", name: "Smoke LRM (13)", level: 3},
            {id: "lrm-swarm", name: "Swarm LRM (13)", level: 3},
            {id: "lrm-swarmi", name: "Swarm-I LRM (13)", extraBV: 2.2, level: 3},
            {id: "lrm-thunder", name: "Thunder LRM (13)"},
            {id: "lrm-thunder-active", name: "Thunder-Active LRM (6)", extraBV: 64.8, level: 3},
            {id: "lrm-thunder-augmented", name: "Thunder-Augmented LRM (6)", extraBV: 168, level: 3},
            {id: "lrm-thunder-inferno", name: "Thunder-Inferno LRM (6)", extraBV: 54, level: 3},
            {id: "lrm-thunder-vibra", name: "Thunder-Vibrabomb LRM (6)", extraBV: 54, level: 3},
            {id: "srm", name: "SRM (11)"},
            {id: "srm-acid", name: "Acid SRM (11)"},
            {id: "srm-arad", name: "Anti-Radiation SRM (11)", extraBV: 3.3, level: 3},
            {id: "srm-artemisiv", name: "Artemis IV-Equipped SRM (11)", requirement:"artemisiv"},
            {id: "srm-fragmentation", name: "Fragmentation SRM (11)", level: 3},
            {id: "srm-harpoon", name: "Harpoon SRM (11)", level: 3},
            {id: "srm-heatseeking", name: "Heat-Seeking SRM (5)", extraBV: 5.5, level: 3},
            {id: "srm-inferno", name: "Inferno SRM (11)"},
            {id: "srm-magneticpulse", name: "Magnetic-Pulse SRM (11)", extraBV: 11, level: 3},
            {id: "srm-mineclearance", name: "Mine-Clearance SRM (11)", level: 3},
            {id: "srm-narc", name: "Narc-Equipped SRM (11)"},
            {id: "srm-smoke", name: "Smoke SRM (11)", level: 3},
            {id: "srm-tandem", name: "Tandem-Charge SRM (5)", extraBV: 11, level: 3},
            {id: "srm-teargas", name: "Tear Gas SRM (11)", level: 3},
        ]
    },
    {
        id: "is:thunderbolt5", 
        name: "Thunderbolt 5", 
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
            {id: "narc", name: "Narc-Equipped (12)"},
            {id: "semiguided", name: "Semi-Guided (12)"},
            {id: "thunder", name: "Thunder (12)"},
        ]
    },
    {
        id: "is:thunderbolt10", 
        name: "Thunderbolt 10", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
            {id: "narc", name: "Narc-Equipped (6)"},
            {id: "semiguided", name: "Semi-Guided (6)"},
            {id: "thunder", name: "Thunder (6)"},
        ]
    },
    {
        id: "is:thunderbolt15", 
        name: "Thunderbolt 15", 
        ammoTypes: [
            {id: "standard", name: "Standard (4)"},
            {id: "narc", name: "Narc-Equipped (4)"},
            {id: "semiguided", name: "Semi-Guided (4)"},
            {id: "thunder", name: "Thunder (4)"},
        ]
    },
    {
        id: "is:thunderbolt20", 
        name: "Thunderbolt 20", 
        ammoTypes: [
            {id: "standard", name: "Standard (3)"},
            {id: "narc", name: "Narc-Equipped (3)"},
            {id: "semiguided", name: "Semi-Guided (3)"},
            {id: "thunder", name: "Thunder (3)"},
        ]
    },
    {
        id: "is:arrowiv", 
        name: "Arrow IV", 
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
            {id: "airdefense", name: "Air-Defense (5)", level: 3},
            {id: "cluster", name: "Cluster (5)", level: 3},
            {id: "homing", name: "Homing (5)", tagBV: 50},
            {id: "illumination", name: "Illumination (5)", level: 3},
            {id: "inferno", name: "Inferno (5)"},
            {id: "laserinhibiting", name: "Laser-Inhibiting (2)", level: 3},
            {id: "smoke", name: "Smoke (5)"},
            {id: "thunder", name: "Thunder (5)"},
            {id: "thunder-active", name: "Thunder-Active (5)", extraBV: 120, level: 3},
            {id: "thunder-vibra", name: "Thunder-Vibrabomb (5)", extraBV: 100, level: 3},
        ]
    },
    {
        id: "is:cruisemissile50", 
        name: "Cruise Missile/50", 
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
        ]
    },
    {
        id: "is:antimissilesystem",
        name: "AMS",
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
        ]
    },
    {
        id: "is:apds",
        name: "APDS",
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
        ]
    },
    {
        id: "is:mechtaser",
        name: "BattleMech Taser",
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
        ]
    },
    {
        id: "clan:lightmachinegun", 
        name: "Light Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (200)"}
        ]
    },
    {
        id: "clan:lightmachinegun:halfton", 
        name: "Light Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (100)"}
        ]
    },
    {
        id: "clan:machinegun", 
        name: "Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (200)"}
        ]
    },
    {
        id: "clan:machinegun:halfton", 
        name: "Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (100)"}
        ]
    },
    {
        id: "clan:heavymachinegun", 
        name: "Heavy Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (100)"}
        ]
    },
    {
        id: "clan:heavymachinegun:halfton", 
        name: "Heavy Machine Gun", 
        ammoTypes: [
            {id: "standard", name: "Standard (50)"}
        ]
    },
    {
        id: "clan:lb2xac",
        name: "LB 2-X AC",
        ammoTypes: [
            {id: "standard", name: "Standard (45)"},
            {id: "cluster", name: "Cluster (45)"}
        ]
    },
    {
        id: "clan:pm-lb2xac",
        name: "LB 2-X AC",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "cluster", name: "Cluster"}
        ]
    },
    {
        id: "clan:lb5xac",
        name: "LB 5-X AC",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "cluster", name: "Cluster (20)"}
        ]
    },
    {
        id: "clan:lb10xac",
        name: "LB 10-X AC",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "cluster", name: "Cluster (10)"}
        ]
    },
    {
        id: "clan:lb20xac",
        name: "LB 20-X AC",
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
            {id: "cluster", name: "Cluster (5)"}
        ]
    },
    {
        id: "clan:ultraac2",
        name: "Ultra AC/2",
        ammoTypes: [
            {id: "standard", name: "Standard (45)"}
        ]
    },
    {
        id: "clan:ultraac5",
        name: "Ultra AC/5",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"}
        ]
    },
    {
        id: "clan:ultraac10",
        name: "Ultra AC/10",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"}
        ]
    },
    {
        id: "clan:ultraac20",
        name: "Ultra AC/20",
        ammoTypes: [
            {id: "standard", name: "Standard (5)"}
        ]
    },
    {
        id: "clan:rac2",
        name: "Rotary AC/2",
        ammoTypes: [
            {id: "standard", name: "Standard (45)"}
        ]
    },
    {
        id: "clan:rac5",
        name: "Rotary AC/5",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"}
        ]
    },
    {
        id: "clan:protomechac2",
        name: "ProtoMech AC/2",
        ammoTypes: [
            {id: "standard", name: "Standard (40)"},
            {id: "ap", name: "Armor-Piercing (32)"},
            {id: "flak", name: "Flak (40)"},
            {id: "flechette", name: "Flechette (40)", level: 3},
            {id: "tracer", name: "Tracer (40)", extraBV: 1, level: 3},
        ]
    },
    {
        id: "clan:pm-protomechac2",
        name: "ProtoMech AC/2",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "ap", name: "Armor-Piercing", shotMultiplier: 0.8},
            {id: "flak", name: "Flak"},
            {id: "flechette", name: "Flechette", level: 3},
            {id: "tracer", name: "Tracer", extraBV: 0.025, level: 3},
        ]
    },
    {
        id: "clan:protomechac4",
        name: "ProtoMech AC/4",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "ap", name: "Armor-Piercing (16)"},
            {id: "flak", name: "Flak (20)"},
            {id: "flechette", name: "Flechette (20)", level: 3},
            {id: "tracer", name: "Tracer (20)", extraBV: 1.5, level: 3},
        ]
    },
    {
        id: "clan:protomechac8",
        name: "ProtoMech AC/8",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "ap", name: "Armor-Piercing (8)"},
            {id: "flak", name: "Flak (10)"},
            {id: "flechette", name: "Flechette (10)", level: 3},
            {id: "tracer", name: "Tracer (10)", extraBV: 2, level: 3},
        ]
    },
    {
        id: "clan:gaussrifle",
        name: "Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
        ]
    },
    {
        id: "clan:improvedgaussrifle",
        name: "Improved Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
        ]
    },
    {
        id: "clan:hag20",
        name: "HAG 20",
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
        ]
    },
    {
        id: "clan:hag30",
        name: "HAG 30",
        ammoTypes: [
            {id: "standard", name: "Standard (4)"},
        ]
    },
    {
        id: "clan:hag40",
        name: "HAG 40",
        ammoTypes: [
            {id: "standard", name: "Standard (3)"},
        ]
    },
    {
        id: "clan:thumper",
        name: "Thumper",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "cluster", name: "Cluster (20)"},
            {id: "copperhead", name: "Copperhead (20)", tagBV: 5},
            {id: "fascam", name: "FASCAM (20)", extraBV: 240},
            {id: "flechette", name: "Flechette (20)"},
            {id: "illumination", name: "Illumination (20)"},
            {id: "smoke", name: "Smoke (20)"},
        ]
    },
    {
        id: "clan:sniper",
        name: "Sniper",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "cluster", name: "Cluster (10)"},
            {id: "copperhead", name: "Copperhead (10)", tagBV: 11},
            {id: "fascam", name: "FASCAM (10)", extraBV: 160},
            {id: "flechette", name: "Flechette (10)"},
            {id: "illumination", name: "Illumination (10)"},
            {id: "smoke", name: "Smoke (10)"},
        ]
    },
    {
        id: "clan:longtom",
        name: "Long Tom",
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
            {id: "cluster", name: "Cluster (5)"},
            {id: "copperhead", name: "Copperhead (5)", tagBV: 46},
            {id: "fascam", name: "FASCAM (5)", extraBV: 100},
            {id: "flechette", name: "Flechette (5)"},
            {id: "illumination", name: "Illumination (5)"},
            {id: "smoke", name: "Smoke (5)"},
        ]
    },
    {
        id: "clan:thumpercannon",
        name: "Thumper Cannon",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
        ]
    },
    {
        id: "clan:snipercannon",
        name: "Sniper Cannon",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
        ]
    },
    {
        id: "clan:longtomcannon",
        name: "Long Tom Cannon",
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
        ]
    },
    {
        id: "clan:apgaussrifle",
        name: "AP Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard (40)"},
        ]
    },
    {
        id: "clan:vehicleflamer",
        name: "Vehicle Flamer",
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "coolant", name: "Coolant (20)", level: 3},
            {id: "inferno", name: "Inferno Fuel (20)", extraBV: 2, level: 3},
            {id: "water", name: "Water (20)", level: 3},
        ]
    },
    {
        id: "clan:heavyflamer",
        name: "Heavy Flamer",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "coolant", name: "Coolant (10)", level: 3},
            {id: "inferno", name: "Inferno Fuel (10)", extraBV: 4, level: 3},
            {id: "water", name: "Water (10)", level: 3},
        ]
    },
    {
        id: "clan:smallchemlaser",
        name: "Small Chemical Laser",
        ammoTypes: [
            {id: "standard", name: "Standard (60)"},
        ]
    },
    {
        id: "clan:mediumchemlaser",
        name: "Medium Chemical Laser",
        ammoTypes: [
            {id: "standard", name: "Standard (30)"},
        ]
    },
    {
        id: "clan:largechemlaser",
        name: "Large Chemical Laser",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
        ]
    },
    {
        id: "clan:plasmacannon",
        name: "Plasma Cannon",
        ammoTypes: [
            {id: "standard", name: "Standard (10)"}
        ]
    },
    {
        id: "clan:narc", 
        name: "Narc", 
        ammoTypes: [
            {id: "standard", name: "Homing (6)"},
        ]
    },
    {
        id: "clan:narc:os", 
        name: "Narc (OS)", 
        ammoTypes: [
            {id: "standard", name: "Homing"},
        ]
    },
    {
        id: "clan:atm3", 
        name: "ATM 3", 
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "er", name: "Extended-Range (20)"},
            {id: "he", name: "High-Explosive (20)"},
        ]
    },
    {
        id: "clan:atm6", 
        name: "ATM 6", 
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "er", name: "Extended-Range (10)"},
            {id: "he", name: "High-Explosive (10)"},
        ]
    },
    {
        id: "clan:atm9", 
        name: "ATM 9", 
        ammoTypes: [
            {id: "standard", name: "Standard (7)"},
            {id: "er", name: "Extended-Range (7)"},
            {id: "he", name: "High-Explosive (7)"},
        ]
    },
    {
        id: "clan:atm12", 
        name: "ATM 12", 
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
            {id: "er", name: "Extended-Range (5)"},
            {id: "he", name: "High-Explosive (5)"},
        ]
    },
    {
        id: "clan:iatm3", 
        name: "Improved ATM 3", 
        ammoTypes: [
            {id: "standard", name: "Standard (20)"},
            {id: "er", name: "Extended-Range (20)"},
            {id: "he", name: "High-Explosive (20)"},
            {id: "imp", name: "Improved Magnetic Pulse (20)", extraBV: 21},
            {id: "iiw", name: "Improved Inferno (20)", extraBV: 6.3},
        ]
    },
    {
        id: "clan:iatm6", 
        name: "Improved ATM 6", 
        ammoTypes: [
            {id: "standard", name: "Standard (10)"},
            {id: "er", name: "Extended-Range (10)"},
            {id: "he", name: "High-Explosive (10)"},
            {id: "imp", name: "Improved Magnetic Pulse (10)", extraBV: 39},
            {id: "iiw", name: "Improved Inferno (10)", extraBV: 11.7},
        ]
    },
    {
        id: "clan:iatm9", 
        name: "Improved ATM 9", 
        ammoTypes: [
            {id: "standard", name: "Standard (7)"},
            {id: "er", name: "Extended-Range (7)"},
            {id: "he", name: "High-Explosive (7)"},
            {id: "imp", name: "Improved Magnetic Pulse (7)", extraBV: 54},
            {id: "iiw", name: "Improved Inferno (7)", extraBV: 16.2},
        ]
    },
    {
        id: "clan:iatm12", 
        name: "Improved ATM 12", 
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
            {id: "er", name: "Extended-Range (5)"},
            {id: "he", name: "High-Explosive (5)"},
            {id: "imp", name: "Improved Magnetic Pulse (5)", extraBV: 78},
            {id: "iiw", name: "Improved Inferno (5)", extraBV: 23.4},
        ]
    },
    {
        id: "clan:fusillade", 
        name: "Fusillade", 
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "er", name: "Extended-Range (1)"},
            {id: "he", name: "High-Explosive (1)"},
            {id: "imp", name: "Improved Magnetic Pulse (1)", extraBV: 5.5},
            {id: "iiw", name: "Improved Inferno (1)", extraBV: 1.65},
        ]
    },
    {
        id: "clan:srm2", 
        name: "SRM 2", 
        ammoTypes: [
            {id: "standard", name: "Standard (50)"},
            {id: "arad", name: "Anti-Radiation (50)", extraBV: 0.9, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (50)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (50)", requirement:"artemisv"},
            {id: "harpoon", name: "Harpoon (50)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (25)", extraBV: 1.5, level: 3},
            {id: "inferno", name: "Inferno (50)"},
            {id: "narc", name: "Narc-Equipped (50)"},
            {id: "smoke", name: "Smoke (50)", level: 3},
        ]
    },
    {
        id: "clan:srm4", 
        name: "SRM 4", 
        ammoTypes: [
            {id: "standard", name: "Standard (25)"},
            {id: "arad", name: "Anti-Radiation (25)", extraBV: 1.5, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (25)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (25)", requirement:"artemisv"},
            {id: "harpoon", name: "Harpoon (25)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (12)", extraBV: 2.5, level: 3},
            {id: "inferno", name: "Inferno (25)"},
            {id: "narc", name: "Narc-Equipped (25)"},
            {id: "smoke", name: "Smoke (25)", level: 3},
        ]
    },
    {
        id: "clan:srm6", 
        name: "SRM 6", 
        ammoTypes: [
            {id: "standard", name: "Standard (15)"},
            {id: "arad", name: "Anti-Radiation (15)", extraBV: 2.1, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (15)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (15)", requirement:"artemisv"},
            {id: "harpoon", name: "Harpoon (15)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (7)", extraBV: 3.5, level: 3},
            {id: "inferno", name: "Inferno (15)"},
            {id: "narc", name: "Narc-Equipped (15)"},
            {id: "smoke", name: "Smoke (15)", level: 3},
        ]
    },
    {
        id: "clan:improvedsrm2", 
        name: "Improved SRM 2", 
        ammoTypes: [
            {id: "standard", name: "Standard (50)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (50)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (50)", requirement:"artemisv"},
            {id: "harpoon", name: "Harpoon (50)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (25)", extraBV: 2, level: 3},
            {id: "inferno", name: "Inferno (50)"},
            {id: "narc", name: "Narc-Equipped (50)"},
            {id: "smoke", name: "Smoke (50)", level: 3},
        ]
    },
    {
        id: "clan:improvedsrm4", 
        name: "Improved SRM 4", 
        ammoTypes: [
            {id: "standard", name: "Standard (25)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (25)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (25)", requirement:"artemisv"},
            {id: "harpoon", name: "Harpoon (25)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (15)", extraBV: 3.5, level: 3},
            {id: "inferno", name: "Inferno (25)"},
            {id: "narc", name: "Narc-Equipped (25)"},
            {id: "smoke", name: "Smoke (25)", level: 3},
        ]
    },
    {
        id: "clan:improvedsrm6", 
        name: "Improved SRM 6", 
        ammoTypes: [
            {id: "standard", name: "Standard (15)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (15)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (15)", requirement:"artemisv"},
            {id: "harpoon", name: "Harpoon (15)", level: 3},
            {id: "heatseeking", name: "Heat-Seeking (7)", extraBV: 5, level: 3},
            {id: "inferno", name: "Inferno (15)"},
            {id: "narc", name: "Narc-Equipped (15)"},
            {id: "smoke", name: "Smoke (15)", level: 3},
        ]
    },
    {
        id: "clan:srm2:os", 
        name: "SRM 2 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "artemisiv", name: "Artemis IV-Equipped", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped", requirement:"artemisv"},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 2, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
        ]
    },
    {
        id: "clan:srm4:os", 
        name: "SRM 4 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "artemisiv", name: "Artemis IV-Equipped", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped", requirement:"artemisv"},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 8, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
        ]
    },
    {
        id: "clan:srm6:os", 
        name: "SRM 6 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "artemisiv", name: "Artemis IV-Equipped", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped", requirement:"artemisv"},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 12, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
        ]
    },
    { 
        id: "clan:srt2", 
        name: "SRT 2", 
        ammoTypes: [
            {id: "standard", name: "Standard (50)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (50)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (50)", requirement:"artemisv"},
        ]
    },
    {
        id: "clan:srt4", 
        name: "SRT 4", 
        ammoTypes: [
            {id: "standard", name: "Standard (25)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (25)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (25)", requirement:"artemisv"},
        ]
    },
    {
        id: "clan:srt6", 
        name: "SRT 6", 
        ammoTypes: [
            {id: "standard", name: "Standard (15)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (15)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (15)", requirement:"artemisv"},
        ]
    },
    {
        id: "clan:streaksrm2", 
        name: "Streak SRM 2", 
        ammoTypes: [
            {id: "standard", name: "Standard (50)"}
        ]
    },
    {
        id: "clan:streaksrm4", 
        name: "Streak SRM 4", 
        ammoTypes: [
            {id: "standard", name: "Standard (25)"}
        ]
    },
    {
        id: "clan:streaksrm6", 
        name: "Streak SRM 6", 
        ammoTypes: [
            {id: "standard", name: "Standard (15)"}
        ]
    },
    {
        id: "clan:streaksrm2:os", 
        name: "Streak SRM 2 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "clan:streaksrm4:os", 
        name: "Streak SRM 4 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "clan:streaksrm6:os", 
        name: "Streak SRM 6 (OS)", 
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "clan:streaklrm5", 
        name: "Streak LRM 5", 
        ammoTypes: [
            {id: "standard", name: "Standard (24)"}
        ]
    },
    {
        id: "clan:streaklrm10", 
        name: "Streak LRM 10", 
        ammoTypes: [
            {id: "standard", name: "Standard (12)"}
        ]
    },
    {
        id: "clan:streaklrm15", 
        name: "Streak LRM 15", 
        ammoTypes: [
            {id: "standard", name: "Standard (8)"}
        ]
    },
    {
        id: "clan:streaklrm20", 
        name: "Streak LRM 20", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"}
        ]
    },
    {
        id: "clan:lrm5", 
        name: "LRM 5", 
        ammoTypes: [
            {id: "standard", name: "Standard (24)"},
            {id: "arad", name: "Anti-Radiation (24)", extraBV: 2.1, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (24)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (24)", requirement:"artemisv"},
            {id: "ftl", name: "Follow-the-Leader (12)", extraBV: 3.5, level: 3},
            {id: "heatseeking", name: "Heat-Seeking (12)", extraBV: 3.5, level: 3},
            {id: "incendiary", name: "Incendiary (24)", level: 3},
            {id: "narc", name: "Narc-Equipped (24)"},
            {id: "smoke", name: "Smoke (24)", level: 3},
            {id: "swarm", name: "Swarm (24)", level: 3},
            {id: "thunder", name: "Thunder (24)"},
        ]
    },
    {
        id: "clan:lrm10", 
        name: "LRM 10", 
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
            {id: "arad", name: "Anti-Radiation (12)", extraBV: 4.2, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (12)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (12)", requirement:"artemisv"},
            {id: "ftl", name: "Follow-the-Leader (6)", extraBV: 7, level: 3},
            {id: "heatseeking", name: "Heat-Seeking (6)", extraBV: 7, level: 3},
            {id: "incendiary", name: "Incendiary (12)", level: 3},
            {id: "narc", name: "Narc-Equipped (12)"},
            {id: "smoke", name: "Smoke (12)", level: 3},
            {id: "swarm", name: "Swarm (12)", level: 3},
            {id: "thunder", name: "Thunder (12)"},
        ]
    },
    {
        id: "clan:lrm15", 
        name: "LRM 15", 
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
            {id: "arad", name: "Anti-Radiation (8)", extraBV: 6.3, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (8)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (8)", requirement:"artemisv"},
            {id: "ftl", name: "Follow-the-Leader (4)", extraBV: 10.5, level: 3},
            {id: "heatseeking", name: "Heat-Seeking (4)", extraBV: 10.5, level: 3},
            {id: "incendiary", name: "Incendiary (8)", level: 3},
            {id: "narc", name: "Narc-Equipped (8)"},
            {id: "smoke", name: "Smoke (8)", level: 3},
            {id: "swarm", name: "Swarm (8)", level: 3},
            {id: "thunder", name: "Thunder (8)"},
        ]
    },
    {
        id: "clan:lrm20", 
        name: "LRM 20", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
            {id: "arad", name: "Anti-Radiation (6)", extraBV: 8.1, level: 3},
            {id: "artemisiv", name: "Artemis IV-Equipped (6)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (6)", requirement:"artemisv"},
            {id: "ftl", name: "Follow-the-Leader (3)", extraBV: 13.5, level: 3},
            {id: "heatseeking", name: "Heat-Seeking (3)", extraBV: 13.5, level: 3},
            {id: "incendiary", name: "Incendiary (6)", level: 3},
            {id: "narc", name: "Narc-Equipped (6)"},
            {id: "smoke", name: "Smoke (6)", level: 3},
            {id: "swarm", name: "Swarm (6)", level: 3},
            {id: "thunder", name: "Thunder (6)"},
        ]
    },
    {
        id: "clan:improvedlrm5", 
        name: "Improved LRM 5", 
        ammoTypes: [
            {id: "standard", name: "Standard (24)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (24)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (24)", requirement:"artemisv"},
            {id: "heatseeking", name: "Heat-Seeking (12)", extraBV: 3, level: 3},
            {id: "incendiary", name: "Incendiary (24)", level: 3},
            {id: "narc", name: "Narc-Equipped (24)"},
            {id: "smoke", name: "Smoke (24)", level: 3},
            {id: "swarm", name: "Swarm (24)", level: 3},
            {id: "thunder", name: "Thunder (24)"},
        ]
    },
    {
        id: "clan:improvedlrm10", 
        name: "Improved LRM 10", 
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (12)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (12)", requirement:"artemisv"},
            {id: "heatseeking", name: "Heat-Seeking (6)", extraBV: 5.5, level: 3},
            {id: "incendiary", name: "Incendiary (12)", level: 3},
            {id: "narc", name: "Narc-Equipped (12)"},
            {id: "smoke", name: "Smoke (12)", level: 3},
            {id: "swarm", name: "Swarm (12)", level: 3},
            {id: "thunder", name: "Thunder (12)"},
        ]
    },
    {
        id: "clan:improvedlrm15", 
        name: "Improved LRM 15", 
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (8)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (8)", requirement:"artemisv"},
            {id: "heatseeking", name: "Heat-Seeking (4)", extraBV: 8.5, level: 3},
            {id: "incendiary", name: "Incendiary (8)", level: 3},
            {id: "narc", name: "Narc-Equipped (8)"},
            {id: "smoke", name: "Smoke (8)", level: 3},
            {id: "swarm", name: "Swarm (8)", level: 3},
            {id: "thunder", name: "Thunder (8)"},
        ]
    },
    {
        id: "clan:improvedlrm20", 
        name: "Improved LRM 20", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (6)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (6)", requirement:"artemisv"},
            {id: "heatseeking", name: "Heat-Seeking (3)", extraBV: 11.5, level: 3},
            {id: "incendiary", name: "Incendiary (6)", level: 3},
            {id: "narc", name: "Narc-Equipped (6)"},
            {id: "smoke", name: "Smoke (6)", level: 3},
            {id: "swarm", name: "Swarm (6)", level: 3},
            {id: "thunder", name: "Thunder (6)"},
        ]
    },
    {
        id: "clan:lrt5", 
        name: "LRT 5", 
        ammoTypes: [
            {id: "standard", name: "Standard (24)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (24)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (24)", requirement:"artemisv"},
        ]
    },
    {
        id: "clan:lrt10", 
        name: "LRT 10", 
        ammoTypes: [
            {id: "standard", name: "Standard (12)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (12)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (12)", requirement:"artemisv"},
        ]
    },
    {
        id: "clan:lrt15", 
        name: "LRT 15", 
        ammoTypes: [
            {id: "standard", name: "Standard (8)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (8)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (8)", requirement:"artemisv"},
        ]
    },
    {
        id: "clan:lrt20", 
        name: "LRT 20", 
        ammoTypes: [
            {id: "standard", name: "Standard (6)"},
            {id: "artemisiv", name: "Artemis IV-Equipped (6)", requirement:"artemisiv"},
            {id: "artemisv", name: "Artemis V-Equipped (6)", requirement:"artemisv"},
        ]
    },
    {
        id: "clan:mechmortar1", 
        name: "’Mech Mortar/1", 
        ammoTypes: [
            {id: "standard", name: "Armor Piercing (24)"},
            {id: "airburst", name: "Airburst (24)"},
            {id: "antipersonnel", name: "Anti-Personnel (24)"},
            {id: "flare", name: "Flare (24)"},
            {id: "smoke", name: "Smoke (24)"},
        ]
    },
    {
        id: "clan:mechmortar2", 
        name: "’Mech Mortar/2", 
        ammoTypes: [
            {id: "standard", name: "Armor Piercing (12)"},
            {id: "airburst", name: "Airburst (12)"},
            {id: "antipersonnel", name: "Anti-Personnel (12)"},
            {id: "flare", name: "Flare (12)"},
            {id: "smoke", name: "Smoke (12)"},
        ]
    },
    {
        id: "clan:mechmortar4", 
        name: "’Mech Mortar/4", 
        ammoTypes: [
            {id: "standard", name: "Armor Piercing (6)"},
            {id: "airburst", name: "Airburst (6)"},
            {id: "antipersonnel", name: "Anti-Personnel (6)"},
            {id: "flare", name: "Flare (6)"},
            {id: "smoke", name: "Smoke (6)"},
        ]
    },
    {
        id: "clan:mechmortar8", 
        name: "’Mech Mortar/8", 
        ammoTypes: [
            {id: "standard", name: "Armor Piercing (4)"},
            {id: "airburst", name: "Airburst (4)"},
            {id: "antipersonnel", name: "Anti-Personnel (4)"},
            {id: "flare", name: "Flare (4)"},
            {id: "smoke", name: "Smoke (4)"},
        ]
    },
    {
        id: "clan:arrowiv", 
        name: "Arrow IV", 
        ammoTypes: [
            {id: "standard", name: "Standard (5)"},
            {id: "cluster", name: "Cluster (5)", level: 3},
            {id: "homing", name: "Homing (5)", tagBV: 50},
            {id: "illumination", name: "Illumination (5)", level: 3},
            {id: "inferno", name: "Inferno (5)"},
            {id: "smoke", name: "Smoke (5)"},
            {id: "thunder", name: "Thunder (5)"},
        ]
    },
    {
        id: "clan:antimissilesystem",
        name: "AMS",
        ammoTypes: [
            {id: "standard", name: "Standard (24)"},
        ]
    },
    {
        id: "is:ba-lrm1",
        name: "LRM 1",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-lrm2",
        name: "LRM 2",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-lrm3",
        name: "LRM 3",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-lrm4",
        name: "LRM 4",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-lrm5",
        name: "LRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-lrm1:os",
        name: "LRM 1 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-lrm2:os",
        name: "LRM 2 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-lrm3:os",
        name: "LRM 3 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-lrm4:os",
        name: "LRM 4 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-lrm5:os",
        name: "LRM 5 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-mrm1",
        name: "MRM 1",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"}
        ]
    },
    {
        id: "is:ba-mrm2",
        name: "MRM 2",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"}
        ]
    },
    {
        id: "is:ba-mrm3",
        name: "MRM 3",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"}
        ]
    },
    {
        id: "is:ba-mrm4",
        name: "MRM 4",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"}
        ]
    },
    {
        id: "is:ba-mrm5",
        name: "MRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"}
        ]
    },
    {
        id: "is:ba-mrm1:os",
        name: "MRM 1 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-mrm2:os",
        name: "MRM 2 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-mrm3:os",
        name: "MRM 3 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-mrm4:os",
        name: "MRM 4 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-mrm5:os",
        name: "MRM 5 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-rl1",
        name: "RL 1",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-rl2",
        name: "RL 2",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-rl3",
        name: "RL 3",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-rl4",
        name: "RL 4",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-rl5",
        name: "RL 5",
        ammoTypes: [
            {id: "standard", name: "Standard"}
        ]
    },
    {
        id: "is:ba-srm1",
        name: "SRM 1",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm2",
        name: "SRM 2",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm3",
        name: "SRM 3",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm4",
        name: "SRM 4",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm5",
        name: "SRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm6",
        name: "SRM 6",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm1:os",
        name: "SRM 1 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm2:os",
        name: "SRM 2 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm3:os",
        name: "SRM 3 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm4:os",
        name: "SRM 4 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm5:os",
        name: "SRM 5 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "is:ba-srm6:os",
        name: "SRM 6 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm1",
        name: "LRM 1",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "multipurpose", name: "Multi-Purpose (1)", requirement:"umu"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm2",
        name: "LRM 2",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "multipurpose", name: "Multi-Purpose (1)", requirement:"umu"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm3",
        name: "LRM 3",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "multipurpose", name: "Multi-Purpose (1)", requirement:"umu"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm4",
        name: "LRM 4",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "multipurpose", name: "Multi-Purpose (1)", requirement:"umu"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm5",
        name: "LRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "multipurpose", name: "Multi-Purpose (1)", requirement:"umu"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm1:os",
        name: "LRM 1 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "multipurpose", name: "Multi-Purpose", requirement:"umu"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm2:os",
        name: "LRM 2 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "multipurpose", name: "Multi-Purpose", requirement:"umu"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm3:os",
        name: "LRM 3 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "multipurpose", name: "Multi-Purpose", requirement:"umu"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm4:os",
        name: "LRM 4 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "multipurpose", name: "Multi-Purpose", requirement:"umu"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-lrm5:os",
        name: "LRM 5 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "multipurpose", name: "Multi-Purpose", requirement:"umu"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm1",
        name: "SRM 1",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm2",
        name: "SRM 2",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm3",
        name: "SRM 3",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm4",
        name: "SRM 4",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm5",
        name: "SRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm6",
        name: "SRM 6",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
            {id: "inferno", name: "Inferno (1)"},
            {id: "torpedo", name: "Torpedo (1)", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm1:os",
        name: "SRM 1 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm2:os",
        name: "SRM 2 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm3:os",
        name: "SRM 3 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm4:os",
        name: "SRM 4 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm5:os",
        name: "SRM 5 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-srm6:os",
        name: "SRM 6 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "inferno", name: "Inferno"},
            {id: "torpedo", name: "Torpedo", requirement:"umu"}
        ]
    },
    {
        id: "clan:ba-advancedsrm1",
        name: "Advanced SRM 1",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
        ]
    },
    {
        id: "clan:ba-advancedsrm2",
        name: "Advanced SRM 2",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
        ]
    },
    {
        id: "clan:ba-advancedsrm3",
        name: "Advanced SRM 3",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
        ]
    },
    {
        id: "clan:ba-advancedsrm4",
        name: "Advanced SRM 4",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
        ]
    },
    {
        id: "clan:ba-advancedsrm5",
        name: "Advanced SRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
        ]
    },
    {
        id: "clan:ba-advancedsrm6",
        name: "Advanced SRM 6",
        ammoTypes: [
            {id: "standard", name: "Standard (1)"},
        ]
    },
    {
        id: "clan:ba-advancedsrm1:os",
        name: "Advanced SRM 1 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:ba-advancedsrm2:os",
        name: "Advanced SRM 2 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:ba-advancedsrm3:os",
        name: "Advanced SRM 3 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:ba-advancedsrm4:os",
        name: "Advanced SRM 4 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:ba-advancedsrm5:os",
        name: "Advanced SRM 5 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:ba-advancedsrm6:os",
        name: "Advanced SRM 6 (OS)",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-machinegun",
        name: "Machine Gun",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-lightmachinegun",
        name: "Light Machine Gun",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-apgaussrifle",
        name: "AP Gauss Rifle",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-mediumchemlaser",
        name: "Medium Chemical Laser",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-plasmacannon",
        name: "Plasma Cannon",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-lrm1",
        name: "LRM 1",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.005, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.008, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.008, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm2",
        name: "LRM 2",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.015, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.025, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.025, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm3",
        name: "LRM 3",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.0225, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.038, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.038, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm4",
        name: "LRM 4",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.06, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.1, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.1, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm5",
        name: "LRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.0875, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.146, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.146, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm6",
        name: "LRM 6",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.135, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.225, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.225, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm7",
        name: "LRM 7",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.175, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.292, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.292, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm8",
        name: "LRM 8",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.22, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.367, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.367, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm9",
        name: "LRM 9",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.27, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.450, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.450, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm10",
        name: "LRM 10",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.35, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.583, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.583, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm11",
        name: "LRM 11",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.44, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.733, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.733, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm12",
        name: "LRM 12",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.54, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 0.900, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 0.900, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm13",
        name: "LRM 13",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.617, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 1.029, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 1.029, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm14",
        name: "LRM 14",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.70, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 1.166, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 1.166, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-lrm15",
        name: "LRM 15",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.787, level: 3},
            {id: "ftl", name: "Follow-the-Leader", shotMultiplier: 0.5, extraBV: 1.312, level: 3},
            {id: "heatseeking", name: "Heat-Seeking", shotMultiplier: 0.5, extraBV: 1.312, level: 3},
            {id: "incendiary", name: "Incendiary", level: 3},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
            {id: "swarm", name: "Swarm", level: 3},
            {id: "thunder", name: "Thunder"},
        ]
    },
    {
        id: "clan:pm-streaklrm5",
        name: "Streak LRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-srm1",
        name: "SRM 1",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.006, level: 3},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 0.01, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
        ]
    },
    {
        id: "clan:pm-srm2",
        name: "SRM 2",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.018, level: 3},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 0.03, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
        ]
    },
    {
        id: "clan:pm-srm3",
        name: "SRM 3",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.036, level: 3},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 0.06, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
        ]
    },
    {
        id: "clan:pm-srm4",
        name: "SRM 4",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.06, level: 3},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 0.1, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
        ]
    },
    {
        id: "clan:pm-srm5",
        name: "SRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.09, level: 3},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 0.15, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
        ]
    },
    {
        id: "clan:pm-srm6",
        name: "SRM 6",
        ammoTypes: [
            {id: "standard", name: "Standard"},
            {id: "arad", name: "Anti-Radiation", extraBV: 0.126, level: 3},
            {id: "harpoon", name: "Harpoon", level: 3},
            {id: "heatseeking", name: "Heat-Seeking", extraBV: 0.21, level: 3},
            {id: "inferno", name: "Inferno"},
            {id: "narc", name: "Narc-Equipped"},
            {id: "smoke", name: "Smoke", level: 3},
        ]
    },
    {
        id: "clan:pm-streaksrm1",
        name: "Streak SRM 1",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-streaksrm2",
        name: "Streak SRM 2",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-streaksrm3",
        name: "Streak SRM 3",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-streaksrm4",
        name: "Streak SRM 4",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-streaksrm5",
        name: "Streak SRM 5",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "clan:pm-streaksrm6",
        name: "Streak SRM 6",
        ammoTypes: [
            {id: "standard", name: "Standard"},
        ]
    },
    {
        id: "minedispenser",
        name: "Mine Dispenser",
        ammoTypes: [
            {id: "standard", name: "Standard (2)"},
        ]
    },
    {
        id: "ba-minedispenser",
        name: "Mine Dispenser",
        ammoTypes: [
            {id: "standard", name: "Standard (2)"},
        ]
    }
];

function getSkillMultiplier(gunnery, piloting) {
    switch (gunnery) {
        case 0:
            switch (piloting) {
                case 0:
                    return 2.42;
                case 1:
                    return 2.31;
                case 2:
                    return 2.21;
                case 3:
                    return 2.1;
                case 4:
                    return 1.93;
                case 5:
                    return 1.75;
                case 6:
                    return 1.68;
                case 7:
                    return 1.59;
                case 8:
                    return 1.5;
                default:
                    return 1;
            }
            break;
        case 1:
            switch (piloting) {
                case 0:
                    return 2.21;
                case 1:
                    return 2.11;
                case 2:
                    return 2.02;
                case 3:
                    return 1.92;
                case 4:
                    return 1.76;
                case 5:
                    return 1.6;
                case 6:
                    return 1.54;
                case 7:
                    return 1.46;
                case 8:
                    return 1.38;
                default:
                    return 1;
            }
            break;
        case 2:
            switch (piloting) {
                case 0:
                    return 1.93;
                case 1:
                    return 1.85;
                case 2:
                    return 1.76;
                case 3:
                    return 1.68;
                case 4:
                    return 1.54;
                case 5:
                    return 1.4;
                case 6:
                    return 1.35;
                case 7:
                    return 1.28;
                case 8:
                    return 1.21;
                default:
                    return 1;
            }
            break;
        case 3:
            switch (piloting) {
                case 0:
                    return 1.66;
                case 1:
                    return 1.58;
                case 2:
                    return 1.51;
                case 3:
                    return 1.44;
                case 4:
                    return 1.32;
                case 5:
                    return 1.2;
                case 6:
                    return 1.16;
                case 7:
                    return 1.1;
                case 8:
                    return 1.04;
                default:
                    return 1;
            }
            break;
        case 4:
            switch (piloting) {
                case 0:
                    return 1.38;
                case 1:
                    return 1.32;
                case 2:
                    return 1.26;
                case 3:
                    return 1.2;
                case 4:
                    return 1.1;
                case 5:
                    return 1;
                case 6:
                    return 0.95;
                case 7:
                    return 0.9;
                case 8:
                    return 0.85;
                default:
                    return 1;
            }
            break;
        case 5:
            switch (piloting) {
                case 0:
                    return 1.31;
                case 1:
                    return 1.19;
                case 2:
                    return 1.13;
                case 3:
                    return 1.08;
                case 4:
                    return 0.99;
                case 5:
                    return 0.9;
                case 6:
                    return 0.86;
                case 7:
                    return 0.81;
                case 8:
                    return 0.77;
                default:
                    return 1;
            }
            break;
        case 6:
            switch (piloting) {
                case 0:
                    return 1.24;
                case 1:
                    return 1.12;
                case 2:
                    return 1.07;
                case 3:
                    return 1.02;
                case 4:
                    return 0.94;
                case 5:
                    return 0.85;
                case 6:
                    return 0.81;
                case 7:
                    return 0.77;
                case 8:
                    return 0.72;
                default:
                    return 1;
            }
            break;
        case 7:
            switch (piloting) {
                case 0:
                    return 1.17;
                case 1:
                    return 1.06;
                case 2:
                    return 1.01;
                case 3:
                    return 0.96;
                case 4:
                    return 0.88;
                case 5:
                    return 0.8;
                case 6:
                    return 0.76;
                case 7:
                    return 0.72;
                case 8:
                    return 0.68;
                default:
                    return 1;
            }
            break;
        case 8:
            switch (piloting) {
                case 0:
                    return 1.1;
                case 1:
                    return 0.99;
                case 2:
                    return 0.95;
                case 3:
                    return 0.9;
                case 4:
                    return 0.83;
                case 5:
                    return 0.75;
                case 6:
                    return 0.71;
                case 7:
                    return 0.68;
                case 8:
                    return 0.64;
                default:
                    return 1;
            }
            break;
        default:
            return 1;
    }
}

function getEraDisplayName(eraId) {
    switch (eraId) {
        case "age-of-war": return "Age of War";
        case "star-league": return "Star League";
        case "early-succession-wars": return "Early Succession Wars";
        case "lostech": return "LosTech";
        case "renaissance": return "Renaissance";
        case "clan-invasion": return "Clan Invasion";
        case "civil-war": return "Civil War";
        case "jihad": return "Jihad";
        case "early-republic": return "Early Republic";
        case "late-republic": return "Late Republic";
        case "dark-ages": return "Dark Age";
        case "ilclan": return "ilClan";
        default: return "Unknown Era";
    }
}

function getErasInOrder()
{
    return [
        "age-of-war",
        "star-league",
        "early-succession-wars",
        "lostech",
        "renaissance",
        "clan-invasion",
        "civil-war",
        "jihad",
        "early-republic",
        "late-republic",
        "dark-ages",
        "ilclan"
    ];
}

function getFactionsInOrder() {
    return [
        "alyina-mercantile-league",
        "calderon-protectorate",
        "capellan-confederation",
        "circinus-federation",
        "clan-blood-spirit",
        "clan-burrock",
        "clan-cloud-cobra",
        "clan-coyote",
        "clan-diamond-shark",
        "clan-fire-mandrill",
        "clan-ghost-bear",
        "clan-goliath-scorpion",
        "clan-hells-horses",
        "clan-ice-hellion",
        "clan-jade-falcon",
        "clan-mongoose",
        "clan-nova-cat",
        "clan-protectorate",
        "clan-sea-fox",
        "clan-smoke-jaguar",
        "clan-snow-raven",
        "clan-star-adder",
        "clan-steel-viper",
        "clan-stone-lion",
        "clan-widowmaker",
        "clan-wolf",
        "clan-wolf-in-exile",
        "clan-wolverine",
        "comstar",
        "draconis-combine",
        "duchy-of-andurien",
        "duchy-of-tamarind-abbey",
        //"escorpion-imperio",
        "federated-commonwealth",
        "federated-suns",
        "filtvelt-coalition",
        "free-rasalhague-republic",
        "free-worlds-league",
        "free-worlds-league-non-aligned-worlds",
        "fronc-reaches",
        "ilclan-wolf",
        "jade-falcon-remnant",
        "kell-hounds",
        "lyran-alliance",
        "lyran-commonwealth",
        "magistracy-of-canopus",
        "marian-hegemony",
        "marik-stewart-commonwealth",
        "mercenary",
        "oriente-protectorate",
        "outworlds-alliance",
        "pirate",
        "rasalhague-dominion",
        "raven-alliance",
        "regulan-fiefs",
        "republic-of-the-sphere",
        "rim-commonality",
        "rim-worlds-republic",
        //"rim-worlds-republic-terran-corps",
        "scorpion-empire",
        "second-star-league",
        "society",
        "solaris-7",
        "st-ives-compact",
        "star-league",
        //"star-league-jade-falcon",
        //"star-league-smoke-jaguar",
        //"star-league-wolf",
        //"star-league-royal-divisions",
        "star-league-in-exile",
        "tamar-pact",
        "taurian-concordat",
        "terran-hegemony",
        "vesper-marches",
        "wolf-empire",
        "wolfs-dragoons",
        "word-of-blake"
    ];
}

function getFilteredErasInOrder(factionId) {
    let rv = [];
    getErasInOrder().forEach((eraId) => {
        if (factionExistsInEra(factionId, eraId)) {
            rv.push(eraId);
        }
    });
    return rv;
}

function getFilteredFactionsInOrder(eraId) {
    let rv = [];
    getFactionsInOrder().forEach((factionId) => {
        if (factionExistsInEra(factionId, eraId)) {
            rv.push(factionId);
        }
    });
    return rv;
}

function getFactionDisplayName(factionId) {
    switch (factionId) {
        case "alyina-mercantile-league": return "Alyina Mercantile League";
        case "calderon-protectorate": return "Calderon Protectorate";
        case "capellan-confederation": return "Capellan Confederation";
        case "circinus-federation": return "Circinus Federation";
        case "clan-blood-spirit": return "Clan Blood Spirit";
        case "clan-burrock": return "Clan Burrock";
        case "clan-cloud-cobra": return "Clan Cloud Cobra";
        case "clan-coyote": return "Clan Coyote";
        case "clan-diamond-shark": return "Clan Diamond Shark";
        case "clan-fire-mandrill": return "Clan Fire Mandrill";
        case "clan-ghost-bear": return "Clan Ghost Bear";
        case "clan-goliath-scorpion": return "Clan Goliath Scorpion";
        case "clan-hells-horses": return "Clan Hell's Horses";
        case "clan-ice-hellion": return "Clan Ice Hellion";
        case "clan-jade-falcon": return "Clan Jade Falcon";
        case "clan-mongoose": return "Clan Mongoose";
        case "clan-nova-cat": return "Clan Nova Cat";
        case "clan-protectorate": return "Clan Protectorate";
        case "clan-sea-fox": return "Clan Sea Fox";
        case "clan-smoke-jaguar": return "Clan Smoke Jaguar";
        case "clan-snow-raven": return "Clan Snow Raven";
        case "clan-star-adder": return "Clan Star Adder";
        case "clan-steel-viper": return "Clan Steel Viper";
        case "clan-stone-lion": return "Clan Stone Lion";
        case "clan-widowmaker": return "Clan Widowmaker";
        case "clan-wolf": return "Clan Wolf";
        case "clan-wolf-in-exile": return "Clan Wolf-in-Exile";
        case "clan-wolverine": return "Clan Wolverine";
        case "comstar": return "ComStar";
        case "draconis-combine": return "Draconis Combine";
        case "duchy-of-andurien": return "Duchy of Andurien";
        case "duchy-of-tamarind-abbey": return "Duchy of Tamarind-Abbey";
        case "escorpion-imperio": return "Escorpión Imperio";
        case "federated-commonwealth": return "Federated Commonwealth";
        case "federated-suns": return "Federated Suns";
        case "filtvelt-coalition": return "Filtvelt Coalition";
        case "free-rasalhague-republic": return "Free Rasalhague Republic";
        case "free-worlds-league": return "Free Worlds League";
        case "free-worlds-league-non-aligned-worlds": return "Free Worlds League - Non-Aligned Worlds";
        case "fronc-reaches": return "Fronc Reaches";
        case "ilclan-wolf": return "ilClan Wolf";
        case "jade-falcon-remnant": return "Jade Falcon Remnant";
        case "kell-hounds": return "Kell Hounds";
        case "lyran-alliance": return "Lyran Alliance";
        case "lyran-commonwealth": return "Lyran Commonwealth";
        case "magistracy-of-canopus": return "Magistracy of Canopus";
        case "marian-hegemony": return "Marian Hegemony";
        case "marik-stewart-commonwealth": return "Marik Stewart Commonwealth";
        case "mercenary": return "Mercenary";
        case "oriente-protectorate": return "Oriente Protectorate";
        case "outworlds-alliance": return "Outworlds Alliance";
        case "pirate": return "Pirate";
        case "rasalhague-dominion": return "Rasalhague Dominion";
        case "raven-alliance": return "Raven Alliance";
        case "regulan-fiefs": return "Regulan Fiefs";
        case "republic-of-the-sphere": return "Republic of the Sphere";
        case "rim-commonality": return "Rim Commonality";
        case "rim-worlds-republic": return "Rim Worlds Republic";
        case "rim-worlds-republic-terran-corps": return "Rim Worlds Republic - Terran Corps";
        case "scorpion-empire": return "Scorpion Empire";
        case "second-star-league": return "Second Star League";
        case "society": return "Society";
        case "solaris-7": return "Solaris 7";
        case "st-ives-compact": return "St. Ives Compact";
        case "star-league": return "Star League";
        case "star-league-jade-falcon": return "Star League - Jade Falcon";
        case "star-league-smoke-jaguar": return "Star League - Smoke Jaguar";
        case "star-league-wolf": return "Star League - Wolf";
        case "star-league-royal-divisions": return "Star League - Royal Divisions";
        case "star-league-in-exile": return "Star League-in-Exile";
        case "tamar-pact": return "Tamar Pact";
        case "taurian-concordat": return "Taurian Concordat";
        case "terran-hegemony": return "Terran Hegemony";
        case "vesper-marches": return "Vesper Marches";
        case "wolf-empire": return "Wolf Empire";
        case "wolfs-dragoons": return "Wolf's Dragoons";
        case "word-of-blake": return "Word of Blake";
    }
}

function factionExistsInEra(factionId, eraId) {
    if (eraId == "any") {
        return true;
    }

    switch (factionId) {
        case "any": return true;
        case "alyina-mercantile-league": return eraId == "ilclan";
        case "calderon-protectorate": return ["jihad", "early-republic", "late-republic", "dark-ages", "ilclan"].indexOf(eraId) != -1;
        case "capellan-confederation": return true;
        case "circinus-federation": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-blood-spirit": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-burrock": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "jihad"].indexOf(eraId) != -1;
        case "clan-cloud-cobra": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-coyote": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-diamond-shark": return ["lostech", "renaissance", "clan-invasion", "civil-war", "jihad", "early-republic"].indexOf(eraId) != -1;
        case "clan-fire-mandrill": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-ghost-bear": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-goliath-scorpion": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-hells-horses": return eraId != "star-league" && eraId != "age-of-war";
        case "clan-ice-hellion": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-jade-falcon": return eraId != "star-league" && eraId != "age-of-war";
        case "clan-mongoose": return eraId == "early-succession-wars";
        case "clan-nova-cat": return eraId != "star-league" && eraId != "ilclan" && eraId != "age-of-war";
        case "clan-protectorate": return eraId == "ilclan";
        case "clan-sea-fox": return ["early-succession-wars", "lostech", "late-republic", "dark-ages", "ilclan"].indexOf(eraId) != -1;
        case "clan-smoke-jaguar": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "ilclan"].indexOf(eraId) != -1;
        case "clan-snow-raven": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-star-adder": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-steel-viper": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "clan-stone-lion": return eraId == "jihad";
        case "clan-widowmaker": return eraId == "early-succession-wars";
        case "clan-wolf": return eraId != "star-league" && eraId != "ilclan" && eraId != "age-of-war";
        case "clan-wolf-in-exile": return ["clan-invasion", "civil-war", "jihad", "early-republic", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        case "clan-wolverine": return eraId == "early-succession-wars"
        case "comstar": return ["early-succession-wars", "lostech", "renaissance", "clan-invasion", "civil-war", "jihad", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        case "draconis-combine": return true;
        case "duchy-of-andurien": return ["early-republic", "late-republic", "dark-ages", "ilclan"].indexOf(eraId) != -1;
        case "duchy-of-tamarind-abbey": return ["early-republic", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        //case "escorpion-imperio": return ["jihad", "early-republic", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        case "federated-commonwealth": return ["clan-invasion", "civil-war"].indexOf(eraId) != -1;
        case "federated-suns": return true;
        case "filtvelt-coalition": return ["jihad", "early-republic", "late-republic", "dark-ages", "ilclan"].indexOf(eraId) != -1;
        case "free-rasalhague-republic": return ["renaissance", "clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "free-worlds-league": return eraId != "early-republic" && eraId != "late-republic";
        case "free-worlds-league-non-aligned-worlds": return ["early-republic", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        case "fronc-reaches": return ["jihad", "early-republic", "late-republic", "dark-ages", "ilclan"].indexOf(eraId) != -1;
        case "ilclan-wolf": return eraId == "ilclan";
        case "jade-falcon-remnant": return eraId == "ilclan";
        case "kell-hounds": return eraId != "age-of-war" && eraId != "star-league" && eraId != "early-succession-wars";
        case "lyran-alliance": return ["clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
        case "lyran-commonwealth": return eraId != "civil-war" && eraId != "jihad";
        case "magistracy-of-canopus": return true;
        case "marian-hegemony": return eraId != "age-of-war" && eraId != "star-league" && eraId != "early-succession-wars";
        case "marik-stewart-commonwealth": return ["early-republic", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        case "mercenary": return true;
        case "oriente-protectorate": return ["early-republic", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        case "outworlds-alliance": return eraId != "late-republic" && eraId != "dark-ages" && eraId != "ilclan";
        case "pirate": return true;
        case "rasalhague-dominion": return ["early-republic", "late-republic", "dark-ages", "ilclan"].indexOf(eraId) != -1;
        case "raven-alliance": return ["early-republic", "late-republic", "dark-ages", "ilclan"].indexOf(eraId) != -1;
        case "regulan-fiefs": return ["early-republic", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        case "republic-of-the-sphere": return ["early-republic", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        case "rim-commonality": return ["early-republic", "late-republic", "dark-ages"].indexOf(eraId) != -1;
        case "rim-worlds-republic": return eraId == "age-of-war" || eraId == "star-league";
        //case "rim-worlds-republic-terran-corps": return eraId == "star-league";
        case "scorpion-empire": return ["jihad", "early-republic", "late-republic", "dark-ages", "ilclan"].indexOf(eraId) != -1;
        case "second-star-league": return ["clan-invasion", "civil-war"].indexOf(eraId) != -1;
        case "society": return eraId == "jihad";
        case "solaris-7": return eraId != "age-of-war" && eraId != "star-league" && eraId != "early-succession-wars";
        case "st-ives-compact": return ["renaissance", "clan-invasion", "civil-war"].indexOf(eraId) != -1;
        case "star-league": return eraId == "star-league";
        //case "star-league-jade-falcon": return eraId == "ilclan";
        //case "star-league-smoke-jaguar": return eraId == "ilclan";
        //case "star-league-wolf": return eraId == "ilclan";
        //case "star-league-royal-divisions": return eraId == "star-league";
        case "star-league-in-exile": return eraId == "early-succession-wars";
        case "tamar-pact": return eraId == "ilclan";
        case "taurian-concordat": return true;
        case "terran-hegemony": return eraId == "star-league" || eraId == "age-of-war";
        case "vesper-marches": return eraId == "ilclan";
        case "wolf-empire": return eraId == "ilclan" || eraId == "dark-ages";
        case "wolfs-dragoons": return eraId != "age-of-war" && eraId != "star-league" && eraId != "early-succession-wars";
        case "word-of-blake": return ["clan-invasion", "civil-war", "jihad"].indexOf(eraId) != -1;
    }
}

function getSupportStrikes() {
    return [
        { name: "Bluff", points: 5, type: "strike", category: "Offensive Air Support" },
        { name: "Light Air Strike", points: 10, type: "strike", category: "Offensive Air Support" },
        { name: "Light Bombing", points: 13, type: "strike", category: "Offensive Air Support" },
        { name: "Heavy Air Strike", points: 16, type: "strike", category: "Offensive Air Support" },
        { name: "Heavy Bombing", points: 18, type: "strike", category: "Offensive Air Support" },
        { name: "Strafing", points: 22, type: "strike", category: "Offensive Air Support" },
        { name: "Light Air Cover", points: 5, type: "strike", category: "Defensive Air Support" },
        { name: "Heavy Air Cover", points: 8, type: "strike", category: "Defensive Air Support" },
        { name: "Arrow IV Standard", points: 16, type: "strike", category: "Artillery Support" },
        { name: "Thumper", points: 12, type: "strike", category: "Artillery Support" },
        { name: "Sniper", points: 16, type: "strike", category: "Artillery Support" },
        { name: "Long Tom", points: 24, type: "strike", category: "Artillery Support" },
        { name: "Light Density Minefield", points: 3, type: "strike", category: "Minefield Support" },
        { name: "Medium Density Minefield", points: 5, type: "strike", category: "Minefield Support" },
        { name: "Heavy Density Minefield", points: 8, type: "strike", category: "Minefield Support" },
    ];
}

function getCoreRulesWeaponInfo(weaponId){
    switch (weaponId) {
        case "is:ac2": return { id: weaponId, name: "AC/2", category: "is:ac", size: 2, shots: 45 };
        case "is:ac5": return { id: weaponId, name: "AC/5", category: "is:ac", size: 5, shots: 20 };
        case "is:ac10": return { id: weaponId, name: "AC/10", category: "is:ac", size: 10, shots: 10 };
        case "is:ac20": return { id: weaponId, name: "AC/20", category: "is:ac", size: 20, shots: 5 };
        case "is:antimissilesystem": return { id: weaponId, name: "AMS", category: "is:antimissilesystem", size: 1, shots: 12 };
        case "is:apds": return { id: weaponId, name: "APDS", category: "is:antimissilesystem", size: 1, shots: 12 };
        case "is:arrowiv": return { id: weaponId, name: "Arrow IV", category: "is:arrowiv", size: 1, shots: 5 };
        case "is:elrm5": return { id: weaponId, name: "ELRM 5", category: "is:elrm", size: 5, shots: 18 };
        case "is:elrm10": return { id: weaponId, name: "ELRM 10", category: "is:elrm", size: 10, shots: 9 };
        case "is:elrm15": return { id: weaponId, name: "ELRM 15", category: "is:elrm", size: 15, shots: 6 };
        case "is:elrm20": return { id: weaponId, name: "ELRM 20", category: "is:elrm", size: 20, shots: 4 };
        case "is:gaussrifle": return { id: weaponId, name: "Gauss Rifle", category: "is:gaussrifle", size: 1, shots: 8 };
        case "is:heavyflamer": return { id: weaponId, name: "Heavy Flamer", category: "is:heavyflamer", size: 1, shots: 10 };
        case "is:heavygaussrifle": return { id: weaponId, name: "Heavy Gauss Rifle", category: "is:heavygaussrifle", size: 1, shots: 4 };
        case "is:heavymachinegun": return { id: weaponId, name: "Heavy Machine Gun", category: "is:heavymachinegun", size: 1, shots: 100 };
        case "is:heavymachinegun:halfton": return { id: weaponId, name: "Heavy Machine Gun", category: "is:heavymachinegun", size: 1, shots: 50 };
        case "is:heavyrifle": return { id: weaponId, name: "Heavy Rifle", category: "is:rifle", size: 1, shots: 6 };
        case "is:improvedheavygaussrifle": return { id: weaponId, name: "Improved Heavy Gauss Rifle", category: "is:heavygaussrifle", size: 1, shots: 4 };
        case "is:inarc": return { id: weaponId, name: "iNarc", category: "is:inarc", size: 1, shots: 4 };
        case "is:lac2": return { id: weaponId, name: "Light AC/2", category: "is:lac", size: 2, shots: 45 };
        case "is:lac5": return { id: weaponId, name: "Light AC/5", category: "is:lac", size: 5, shots: 20 };
        case "is:lb2xac": return { id: weaponId, name: "LB 2-X AC", category: "is:lbxac", size: 2, shots: 45 };
        case "is:lb5xac": return { id: weaponId, name: "LB 5-X AC", category: "is:lbxac", size: 5, shots: 20 };
        case "is:lb10xac": return { id: weaponId, name: "LB 10-X AC", category: "is:lbxac", size: 10, shots: 10 };
        case "is:lb20xac": return { id: weaponId, name: "LB 20-X AC", category: "is:lbxac", size: 20, shots: 5 };
        case "is:lightgaussrifle": return { id: weaponId, name: "Light Gauss Rifle", category: "is:lightgaussrifle", size: 1, shots: 16 };
        case "is:lightmachinegun": return { id: weaponId, name: "Light Machine Gun", category: "is:lightmachinegun", size: 1, shots: 200 };
        case "is:lightmachinegun:halfton": return { id: weaponId, name: "Light Machine Gun", category: "is:lightmachinegun", size: 1, shots: 100 };
        case "is:lightrifle": return { id: weaponId, name: "Light Rifle", category: "is:rifle", size: 1, shots: 18 };
        case "is:longtomcannon": return { id: weaponId, name: "Long Tom Cannon", category: "is:artillerycannon", size: 1, shots: 5 };
        case "is:lrm5": return { id: weaponId, name: "LRM 5", category: "is:lrm", size: 5, shots: 24 };
        case "is:lrm10": return { id: weaponId, name: "LRM 10", category: "is:lrm", size: 10, shots: 12 };
        case "is:lrm15": return { id: weaponId, name: "LRM 15", category: "is:lrm", size: 15, shots: 8 };
        case "is:lrm20": return { id: weaponId, name: "LRM 20", category: "is:lrm", size: 20, shots: 6 };
        case "is:lrm5:os": return { id: weaponId, name: "LRM 5 (OS)", category: "is:lrm", size: 5, shots: 1 };
        case "is:lrm10:os": return { id: weaponId, name: "LRM 10 (OS)", category: "is:lrm", size: 10, shots: 1 };
        case "is:lrm15:os": return { id: weaponId, name: "LRM 15 (OS)", category: "is:lrm", size: 15, shots: 1 };
        case "is:lrm20:os": return { id: weaponId, name: "LRM 20 (OS)", category: "is:lrm", size: 20, shots: 1 };
        case "is:lrt5": return { id: weaponId, name: "LRT 5", category: "is:lrt", size: 5, shots: 24 };
        case "is:lrt10": return { id: weaponId, name: "LRT 10", category: "is:lrt", size: 10, shots: 12 };
        case "is:lrt15": return { id: weaponId, name: "LRT 15", category: "is:lrt", size: 15, shots: 8 };
        case "is:lrt20": return { id: weaponId, name: "LRT 20", category: "is:lrt", size: 20, shots: 6 };
        case "is:lrt5:os": return { id: weaponId, name: "LRT 5 (OS)", category: "is:lrt", size: 5, shots: 1 };
        case "is:lrt10:os": return { id: weaponId, name: "LRT 10 (OS)", category: "is:lrt", size: 10, shots: 1 };
        case "is:lrt15:os": return { id: weaponId, name: "LRT 15 (OS)", category: "is:lrt", size: 15, shots: 1 };
        case "is:lrt20:os": return { id: weaponId, name: "LRT 20 (OS)", category: "is:lrt", size: 20, shots: 1 };
        case "is:machinegun": return { id: weaponId, name: "Machine Gun", category: "is:machinegun", size: 1, shots: 200 };
        case "is:machinegun:halfton": return { id: weaponId, name: "Machine Gun", category: "is:machinegun", size: 1, shots: 100 };
        case "is:magshot": return { id: weaponId, name: "Magshot Gauss Rifle", category: "is:magshot", size: 1, shots: 50 };
        case "is:mediumrifle": return { id: weaponId, name: "Medium Rifle", category: "is:rifle", size: 1, shots: 9 };
        case "is:mml3": return { id: weaponId, name: "MML 3", category: "is:mml", size: 3, shots: 40 };
        case "is:mml5": return { id: weaponId, name: "MML 5", category: "is:mml", size: 5, shots: 24 };
        case "is:mml7": return { id: weaponId, name: "MML 7", category: "is:mml", size: 7, shots: 17 };
        case "is:mml9": return { id: weaponId, name: "MML 9", category: "is:mml", size: 9, shots: 13 };
        case "is:mrm10": return { id: weaponId, name: "MRM 10", category: "is:mrm", size: 10, shots: 24 };
        case "is:mrm20": return { id: weaponId, name: "MRM 20", category: "is:mrm", size: 20, shots: 12 };
        case "is:mrm30": return { id: weaponId, name: "MRM 30", category: "is:mrm", size: 30, shots: 8 };
        case "is:mrm40": return { id: weaponId, name: "MRM 40", category: "is:mrm", size: 40, shots: 6 };
        case "is:narc": return { id: weaponId, name: "Narc", category: "is:narc", size: 1, shots: 6 };
        case "is:narc:os": return { id: weaponId, name: "Narc (OS)", category: "is:narc", size: 1, shots: 1 };
        case "is:nlrm5": return { id: weaponId, name: "Enhanced LRM 5", category: "is:nlrm", size: 5, shots: 24 };
        case "is:nlrm10": return { id: weaponId, name: "Enhanced LRM 10", category: "is:nlrm", size: 10, shots: 12 };
        case "is:nlrm15": return { id: weaponId, name: "Enhanced LRM 15", category: "is:nlrm", size: 15, shots: 8 };
        case "is:nlrm20": return { id: weaponId, name: "Enhanced LRM 20", category: "is:nlrm", size: 20, shots: 6 };
        case "is:plasmarifle": return { id: weaponId, name: "Plasma Rifle", category: "is:plasmarifle", size: 1, shots: 10 };
        case "is:rac2": return { id: weaponId, name: "Rotary AC/2", category: "is:rac", size: 2, shots: 45 };
        case "is:rac5": return { id: weaponId, name: "Rotary AC/5", category: "is:rac", size: 5, shots: 20 };
        case "is:silverbullet": return { id: weaponId, name: "Silver Bullet Gauss", category: "is:silverbullet", size: 1, shots: 8 };
        case "is:snipercannon": return { id: weaponId, name: "Sniper Cannon", category: "is:artillerycannon", size: 1, shots: 10 };
        case "is:srm2": return { id: weaponId, name: "SRM 2", category: "is:srm", size: 2, shots: 50 };
        case "is:srm4": return { id: weaponId, name: "SRM 4", category: "is:srm", size: 4, shots: 25 };
        case "is:srm6": return { id: weaponId, name: "SRM 6", category: "is:srm", size: 6, shots: 15 };
        case "is:srm2:os": return { id: weaponId, name: "SRM 2 (OS)", category: "is:srm", size: 2, shots: 1 };
        case "is:srm4:os": return { id: weaponId, name: "SRM 4 (OS)", category: "is:srm", size: 4, shots: 1 };
        case "is:srm6:os": return { id: weaponId, name: "SRM 6 (OS)", category: "is:srm", size: 6, shots: 1 };
        case "is:srt2": return { id: weaponId, name: "SRT 2", category: "is:srt", size: 2, shots: 50 };
        case "is:srt4": return { id: weaponId, name: "SRT 4", category: "is:srt", size: 4, shots: 25 };
        case "is:srt6": return { id: weaponId, name: "SRT 6", category: "is:srt", size: 6, shots: 15 };
        case "is:srt2:os": return { id: weaponId, name: "SRT 2 (OS)", category: "is:srt", size: 2, shots: 1 };
        case "is:srt4:os": return { id: weaponId, name: "SRT 4 (OS)", category: "is:srt", size: 4, shots: 1 };
        case "is:srt6:os": return { id: weaponId, name: "SRT 6 (OS)", category: "is:srt", size: 6, shots: 1 };
        case "is:streaksrm2": return { id: weaponId, name: "Streak SRM 2", category: "is:streaksrm", size: 2, shots: 50 };
        case "is:streaksrm4": return { id: weaponId, name: "Streak SRM 4", category: "is:streaksrm", size: 4, shots: 25 };
        case "is:streaksrm6": return { id: weaponId, name: "Streak SRM 6", category: "is:streaksrm", size: 6, shots: 15 };
        case "is:streaksrm2:os": return { id: weaponId, name: "Streak SRM 2 (OS)", category: "is:streaksrm", size: 2, shots: 1 };
        case "is:streaksrm4:os": return { id: weaponId, name: "Streak SRM 4 (OS)", category: "is:streaksrm", size: 4, shots: 1 };
        case "is:streaksrm6:os": return { id: weaponId, name: "Streak SRM 6 (OS)", category: "is:streaksrm", size: 6, shots: 1 };
        case "is:thumpercannon": return { id: weaponId, name: "Thumper Cannon", category: "is:artillerycannon", size: 1, shots: 20 };
        case "is:thunderbolt5": return { id: weaponId, name: "Thunderbolt 5", category: "is:thunderbolt", size: 5, shots: 12 };
        case "is:thunderbolt10": return { id: weaponId, name: "Thunderbolt 10", category: "is:thunderbolt", size: 10, shots: 6 };
        case "is:thunderbolt15": return { id: weaponId, name: "Thunderbolt 15", category: "is:thunderbolt", size: 15, shots: 4 };
        case "is:thunderbolt20": return { id: weaponId, name: "Thunderbolt 20", category: "is:thunderbolt", size: 20, shots: 3 };
        case "is:ultraac2": return { id: weaponId, name: "Ultra AC/2", category: "is:ultraac", size: 2, shots: 45 };
        case "is:ultraac5": return { id: weaponId, name: "Ultra AC/5", category: "is:ultraac", size: 5, shots: 20 };
        case "is:ultraac10": return { id: weaponId, name: "Ultra AC/10", category: "is:ultraac", size: 10, shots: 10 };
        case "is:ultraac20": return { id: weaponId, name: "Ultra AC/20", category: "is:ultraac", size: 20, shots: 5 };
        case "clan:antimissilesystem": return { id: weaponId, name: "AMS", category: "clan:antimissilesystem", size: 1, shots: 24 };
        case "clan:apgaussrifle": return { id: weaponId, name: "AP Gauss Rifle", category: "clan:apgaussrifle", size: 1, shots: 40 };
        case "clan:arrowiv": return { id: weaponId, name: "Arrow IV", category: "clan:arrowiv", size: 1, shots: 5 };
        case "clan:atm3": return { id: weaponId, name: "ATM 3", category: "clan:atm", size: 3, shots: 20 };
        case "clan:atm6": return { id: weaponId, name: "ATM 6", category: "clan:atm", size: 6, shots: 10 };
        case "clan:atm9": return { id: weaponId, name: "ATM 9", category: "clan:atm", size: 9, shots: 7 };
        case "clan:atm12": return { id: weaponId, name: "ATM 12", category: "clan:atm", size: 12, shots: 5 };
        case "clan:gaussrifle": return { id: weaponId, name: "Gauss Rifle", category: "clan:gaussrifle", size: 1, shots: 8 };
        case "clan:hag20": return { id: weaponId, name: "HAG 20", category: "clan:hag", size: 20, shots: 6 };
        case "clan:hag30": return { id: weaponId, name: "HAG 30", category: "clan:hag", size: 30, shots: 4 };
        case "clan:hag40": return { id: weaponId, name: "HAG 40", category: "clan:hag", size: 40, shots: 3 };
        case "clan:heavyflamer": return { id: weaponId, name: "Heavy Flamer", category: "clan:heavyflamer", size: 1, shots: 10 };
        case "clan:heavymachinegun": return { id: weaponId, name: "Heavy Machine Gun", category: "clan:heavymachinegun", size: 1, shots: 100 };
        case "clan:heavymachinegun:halfton": return { id: weaponId, name: "Heavy Machine Gun", category: "clan:heavymachinegun", size: 1, shots: 50 };
        case "clan:largechemlaser": return { id: weaponId, name: "Large Chemical Laser", category: "clan:chemlaser", size: 1, shots: 10 };
        case "clan:lb2xac": return { id: weaponId, name: "LB 2-X AC", category: "clan:lbxac", size: 2, shots: 45 };
        case "clan:lb5xac": return { id: weaponId, name: "LB 5-X AC", category: "clan:lbxac", size: 5, shots: 20 };
        case "clan:lb10xac": return { id: weaponId, name: "LB 10-X AC", category: "clan:lbxac", size: 10, shots: 10 };
        case "clan:lb20xac": return { id: weaponId, name: "LB 20-X AC", category: "clan:lbxac", size: 20, shots: 5 };
        case "clan:lightmachinegun": return { id: weaponId, name: "Light Machine Gun", category: "clan:lightmachinegun", size: 1, shots: 200 };
        case "clan:lightmachinegun:halfton": return { id: weaponId, name: "Light Machine Gun", category: "clan:lightmachinegun", size: 1, shots: 100 };
        case "clan:longtomcannon": return { id: weaponId, name: "Long Tom Cannon", category: "clan:artillerycannon", size: 1, shots: 5 };
        case "clan:lrm5": return { id: weaponId, name: "LRM 5", category: "clan:lrm", size: 5, shots: 24 };
        case "clan:lrm10": return { id: weaponId, name: "LRM 10", category: "clan:lrm", size: 10, shots: 12 };
        case "clan:lrm15": return { id: weaponId, name: "LRM 15", category: "clan:lrm", size: 15, shots: 8 };
        case "clan:lrm20": return { id: weaponId, name: "LRM 20", category: "clan:lrm", size: 20, shots: 6 };
        case "clan:lrm5:os": return { id: weaponId, name: "LRM 5 (OS)", category: "clan:lrm", size: 5, shots: 1 };
        case "clan:lrm10:os": return { id: weaponId, name: "LRM 10 (OS)", category: "clan:lrm", size: 10, shots: 1 };
        case "clan:lrm15:os": return { id: weaponId, name: "LRM 15 (OS)", category: "clan:lrm", size: 15, shots: 1 };
        case "clan:lrm20:os": return { id: weaponId, name: "LRM 20 (OS)", category: "clan:lrm", size: 20, shots: 1 };
        case "clan:lrt5": return { id: weaponId, name: "LRT 5", category: "clan:lrt", size: 5, shots: 24 };
        case "clan:lrt10": return { id: weaponId, name: "LRT 10", category: "clan:lrt", size: 10, shots: 12 };
        case "clan:lrt15": return { id: weaponId, name: "LRT 15", category: "clan:lrt", size: 15, shots: 8 };
        case "clan:lrt20": return { id: weaponId, name: "LRT 20", category: "clan:lrt", size: 20, shots: 6 };
        case "clan:lrt5:os": return { id: weaponId, name: "LRT 5 (OS)", category: "clan:lrt", size: 5, shots: 1 };
        case "clan:lrt10:os": return { id: weaponId, name: "LRT 10 (OS)", category: "clan:lrt", size: 10, shots: 1 };
        case "clan:lrt15:os": return { id: weaponId, name: "LRT 15 (OS)", category: "clan:lrt", size: 15, shots: 1 };
        case "clan:lrt20:os": return { id: weaponId, name: "LRT 20 (OS)", category: "clan:lrt", size: 20, shots: 1 };
        case "clan:machinegun": return { id: weaponId, name: "Machine Gun", category: "clan:machinegun", size: 1, shots: 200 };
        case "clan:machinegun:halfton": return { id: weaponId, name: "Machine Gun", category: "clan:machinegun", size: 1, shots: 100 };
        case "clan:mediumchemlaser": return { id: weaponId, name: "Medium Chemical Laser", category: "clan:chemlaser", size: 1, shots: 30 };
        case "clan:narc": return { id: weaponId, name: "Narc", category: "clan:narc", size: 1, shots: 6 };
        case "clan:narc:os": return { id: weaponId, name: "Narc (OS)", category: "clan:narc", size: 1, shots: 1 };
        case "clan:plasmacannon": return { id: weaponId, name: "Plasma Cannon", category: "clan:plasmacannon", size: 1, shots: 10 };
        case "clan:protomechac2": return { id: weaponId, name: "ProtoMech AC/2", category: "clan:pac", size: 2, shots: 40 };
        case "clan:protomechac4": return { id: weaponId, name: "ProtoMech AC/4", category: "clan:pac", size: 4, shots: 20 };
        case "clan:protomechac8": return { id: weaponId, name: "ProtoMech AC/8", category: "clan:pac", size: 8, shots: 10 };
        case "clan:rac2": return { id: weaponId, name: "Rotary AC/2", category: "clan:rac", size: 2, shots: 45 };
        case "clan:rac5": return { id: weaponId, name: "Rotary AC/5", category: "clan:rac", size: 5, shots: 20 };
        case "clan:smallchemlaser": return { id: weaponId, name: "Small Chemical Laser", category: "clan:chemlaser", size: 1, shots: 60 };
        case "clan:snipercannon": return { id: weaponId, name: "Sniper Cannon", category: "clan:artillerycannon", size: 1, shots: 10 };
        case "clan:srm2": return { id: weaponId, name: "SRM 2", category: "clan:srm", size: 2, shots: 50 };
        case "clan:srm4": return { id: weaponId, name: "SRM 4", category: "clan:srm", size: 4, shots: 25 };
        case "clan:srm6": return { id: weaponId, name: "SRM 6", category: "clan:srm", size: 6, shots: 15 };
        case "clan:srm2:os": return { id: weaponId, name: "SRM 2 (OS)", category: "clan:srm", size: 2, shots: 1 };
        case "clan:srm4:os": return { id: weaponId, name: "SRM 4 (OS)", category: "clan:srm", size: 4, shots: 1 };
        case "clan:srm6:os": return { id: weaponId, name: "SRM 6 (OS)", category: "clan:srm", size: 6, shots: 1 };
        case "clan:srt2": return { id: weaponId, name: "SRT 2", category: "clan:srt", size: 2, shots: 50 };
        case "clan:srt4": return { id: weaponId, name: "SRT 4", category: "clan:srt", size: 4, shots: 25 };
        case "clan:srt6": return { id: weaponId, name: "SRT 6", category: "clan:srt", size: 6, shots: 15 };
        case "clan:srt2:os": return { id: weaponId, name: "SRT 2 (OS)", category: "clan:srt", size: 2, shots: 1 };
        case "clan:srt4:os": return { id: weaponId, name: "SRT 4 (OS)", category: "clan:srt", size: 4, shots: 1 };
        case "clan:srt6:os": return { id: weaponId, name: "SRT 6 (OS)", category: "clan:srt", size: 6, shots: 1 };
        case "clan:streaklrm5": return { id: weaponId, name: "Streak LRM 5", category: "clan:streaklrm", size: 5, shots: 24 };
        case "clan:streaklrm10": return { id: weaponId, name: "Streak LRM 10", category: "clan:streaklrm", size: 10, shots: 12 };
        case "clan:streaklrm15": return { id: weaponId, name: "Streak LRM 15", category: "clan:streaklrm", size: 15, shots: 8 };
        case "clan:streaklrm20": return { id: weaponId, name: "Streak LRM 20", category: "clan:streaklrm", size: 20, shots: 6 };
        case "clan:streaksrm2": return { id: weaponId, name: "Streak SRM 2", category: "clan:streaksrm", size: 2, shots: 50 };
        case "clan:streaksrm4": return { id: weaponId, name: "Streak SRM 4", category: "clan:streaksrm", size: 4, shots: 25 };
        case "clan:streaksrm6": return { id: weaponId, name: "Streak SRM 6", category: "clan:streaksrm", size: 6, shots: 15 };
        case "clan:streaksrm2:os": return { id: weaponId, name: "Streak SRM 2 (OS)", category: "clan:streaksrm", size: 2, shots: 1 };
        case "clan:streaksrm4:os": return { id: weaponId, name: "Streak SRM 4 (OS)", category: "clan:streaksrm", size: 4, shots: 1 };
        case "clan:streaksrm6:os": return { id: weaponId, name: "Streak SRM 6 (OS)", category: "clan:streaksrm", size: 6, shots: 1 };
        case "clan:thumpercannon": return { id: weaponId, name: "Thumper Cannon", category: "clan:artillerycannon", size: 1, shots: 20 };
        case "clan:ultraac2": return { id: weaponId, name: "Ultra AC/2", category: "clan:ultraac", size: 2, shots: 45 };
        case "clan:ultraac5": return { id: weaponId, name: "Ultra AC/5", category: "clan:ultraac", size: 5, shots: 20 };
        case "clan:ultraac10": return { id: weaponId, name: "Ultra AC/10", category: "clan:ultraac", size: 10, shots: 10 };
        case "clan:ultraac20": return { id: weaponId, name: "Ultra AC/20", category: "clan:ultraac", size: 20, shots: 5 };
        default: return undefined;
    }
}

function getCoreRulesAvailableAmmoTypeInfo(category, size) {
    switch (category) {
        case "is:ac":
        case "is:lac": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "ap", name: "Armor-Piercing", shotMultiplier: 0.8 },
                { id: "caseless", name: "Caseless", shotMultiplier: 2 },
                { id: "flak", name: "Flak", shotMultiplier: 1 },
                { id: "precision", name: "Precision", shotMultiplier: 0.6 }
            ];
        }
        case "is:arrowiv": 
        case "clan:arrowiv": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                // TODO: Enable once BV adjustment for TAG is ready
                //{ id: "homing", name: "Homing", shotMultiplier: 1 },
                { id: "inferno", name: "Inferno", shotMultiplier: 1 },
                { id: "smoke", name: "Smoke", shotMultiplier: 1 },
                { id: "thunder", name: "Thunder", shotMultiplier: 1 }
            ];
        }
        case "is:elrm": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "artemisiv", name: "Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" }
            ];
        }
        case "is:inarc": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "ecm", name: "ECM", shotMultiplier: 1 },
                { id: "explosive", name: "Explosive", shotMultiplier: 1 },
                { id: "haywire", name: "Haywire", shotMultiplier: 1 },
                { id: "nemesis", name: "Nemesis", shotMultiplier: 1 }
            ]
        }
        case "is:lbxac":
        case "clan:lbxac": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "cluster", name: "Cluster", shotMultiplier: 1 }
            ];
        }
        case "is:lrm": 
        case "is:nlrm": {
            const lrmTypes = [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "artemisiv", name: "Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" },
                { id: "narc", name: "Narc-Equipped", shotMultiplier: 1 },
                { id: "semiguided", name: "Semi-Guided", shotMultiplier: 1 }
            ];
            if (size >= 10) {
                lrmTypes.push({ id: "thunder", name: "Thunder", shotMultiplier: 1 });
            }
            return lrmTypes;
        }
        case "is:lrt": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "artemisiv", name: "Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" }
            ];
        }
        case "is:mml": {
            return [
                { id: "lrm", name: "LRM", shotMultiplier: 1 },
                { id: "lrm-artemisiv", name: "LRM - Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" },
                { id: "lrm-narc", name: "LRM - Narc-Equipped", shotMultiplier: 1 },
                { id: "lrm-semiguided", name: "LRM - Semi-Guided", shotMultiplier: 1 },
                { id: "srm", name: "SRM", shotMultiplier: 0.849 },
                { id: "srm-acid", name: "SRM - Acid", shotMultiplier: 0.849 },
                { id: "srm-artemisiv", name: "SRM - Artemis IV-Equipped", shotMultiplier: 0.849, requirement: "artemisiv" },
                { id: "srm-inferno", name: "SRM - Inferno", shotMultiplier: 0.849 },
                { id: "srm-narc", name: "SRM - Narc-Equipped", shotMultiplier: 0.849 }
            ];
        }
        case "is:narc": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "explosive", name: "Explosive", shotMultiplier: 1 }
            ]
        }
        case "is:rac": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "caseless", name: "Caseless", shotMultiplier: 2 }
            ];
        }
        case "is:srm": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "acid", name: "Acid", shotMultiplier: 1 },
                { id: "artemisiv", name: "Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" },
                { id: "inferno", name: "Inferno", shotMultiplier: 1 },
                { id: "narc", name: "Narc-Equipped", shotMultiplier: 1 }
            ];
        }
        case "is:srt": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "artemisiv", name: "Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" }
            ];
        }
        case "is:thunderbolt": {
            const thunderboltTypes = [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "narc", name: "Narc-Equipped", shotMultiplier: 1 },
                { id: "semiguided", name: "Semi-Guided", shotMultiplier: 1 }
            ];
            if (size >= 10) {
                thunderboltTypes.push({ id: "thunder", name: "Thunder", shotMultiplier: 1 });
            }
            return thunderboltTypes;
        }
        case "clan:atm": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "er", name: "Extended-Range", shotMultiplier: 1 },
                { id: "he", name: "High-Explosive", shotMultiplier: 1 }
            ];
        }
        case "clan:lrm": {
            const lrmTypes = [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "artemisiv", name: "Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" },
                { id: "artemisv", name: "Artemis V-Equipped", shotMultiplier: 1, requirement: "artemisv" },
                { id: "narc", name: "Narc-Equipped", shotMultiplier: 1 }
            ];
            if (size >= 10) {
                lrmTypes.push({ id: "thunder", name: "Thunder", shotMultiplier: 1 });
            }
            return lrmTypes;
        }
        case "clan:lrt": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "artemisiv", name: "Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" },
                { id: "artemisv", name: "Artemis V-Equipped", shotMultiplier: 1, requirement: "artemisv" }
            ];
        }
        case "clan:pac": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "ap", name: "Armor-Piercing", shotMultiplier: 0.8 },
                { id: "flak", name: "Flak", shotMultiplier: 1 }
            ];
        }
        case "clan:srm": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "artemisiv", name: "Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" },
                { id: "artemisv", name: "Artemis V-Equipped", shotMultiplier: 1, requirement: "artemisv" },
                { id: "inferno", name: "Inferno", shotMultiplier: 1 },
                { id: "narc", name: "Narc-Equipped", shotMultiplier: 1 }
            ];
        }
        case "clan:srt": {
            return [
                { id: "standard", name: "Standard", shotMultiplier: 1 },
                { id: "artemisiv", name: "Artemis IV-Equipped", shotMultiplier: 1, requirement: "artemisiv" },
                { id: "artemisv", name: "Artemis V-Equipped", shotMultiplier: 1, requirement: "artemisv" }
            ];
        }
        default: return [
            { id: "standard", name: "Standard", shotMultiplier: 1 }
        ];
    }
}

function getCoreRulesAvailableAmmoTypesForWeaponId(weaponId) {
    const weaponInfo = getCoreRulesWeaponInfo(weaponId);
    if (weaponInfo === undefined) {
        return undefined;
    }
    const ammoTypeInfo = getCoreRulesAvailableAmmoTypeInfo(weaponInfo.category, weaponInfo.size);
    const rv = [];
    ammoTypeInfo.forEach(ammoType => {
        const numberOfShots = Math.floor(weaponInfo.shots * ammoType.shotMultiplier);
        rv.push({ id: ammoType.id, name: `${ammoType.name} (${numberOfShots})`, requirement: ammoType.requirement });
    });
    return rv;
}