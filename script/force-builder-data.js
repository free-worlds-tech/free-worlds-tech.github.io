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
        "scorpion-empire",
        "second-star-league",
        "society",
        "solaris-7",
        "st-ives-compact",
        "star-league",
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
        case "scorpion-empire": return ["jihad", "early-republic", "late-republic", "dark-ages", "ilclan"].indexOf(eraId) != -1;
        case "second-star-league": return ["clan-invasion", "civil-war"].indexOf(eraId) != -1;
        case "society": return eraId == "jihad";
        case "solaris-7": return eraId != "age-of-war" && eraId != "star-league" && eraId != "early-succession-wars";
        case "st-ives-compact": return ["renaissance", "clan-invasion", "civil-war"].indexOf(eraId) != -1;
        case "star-league": return eraId == "star-league";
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
                { id: "homing", name: "Homing", shotMultiplier: 1 },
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
        const halfBinShots = Math.floor(Math.floor(weaponInfo.shots / 2) * ammoType.shotMultiplier);
        rv.push({ id: `${ammoType.id}:half`, name: `${ammoType.name} Half-Loaded (${halfBinShots})`, requirement: ammoType.requirement });
    });
    return rv;
}
