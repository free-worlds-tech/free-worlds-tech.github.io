class DataClass {
    #listeners = {};

    addPropertyObserver(propertyName, observer) {
        if (this.#listeners[propertyName] == undefined) {
            this.#listeners[propertyName] = [];
        }
        this.#listeners[propertyName].push(observer);
    }

    propertyChanged(propertyName, update) {
        if (this.#listeners[propertyName]) {
            this.#listeners[propertyName].forEach((observer) => {
                observer(update);
            });
        }
        if (propertyName != "*" && this.#listeners["*"]) {
            this.#listeners["*"].forEach((observer) => {
                observer(this);
            });
        }
    }

    cleanup() {
        this.#listeners = {};
    }
}

function bindElementText(element, dataClass, propertyName, transform) {
    const converter = transform != undefined ? (x) => transform(x) : (x) => x;
    element.innerText = converter(dataClass[propertyName]);

    dataClass.addPropertyObserver(propertyName, () => {
        element.innerText = converter(dataClass[propertyName]);
    });
}

function bindElementTextById(elementId, dataClass, propertyName, transform) {
    const element = document.getElementById(elementId);
    bindElementText(element, dataClass, propertyName, transform);
}

function bindPropertyToInput(element, dataClass, propertyName, defaultValue) {
    element.value = dataClass[propertyName];

    element.addEventListener("input", () => {
        const inputValue = element.value.trim();
        if (defaultValue != undefined && inputValue === "") {
            dataClass[propertyName] = defaultValue;
        }
        else {
            dataClass[propertyName] = inputValue;
        }
        
    });
}

function bindPropertyToInputById(elementId, dataClass, propertyName) {
    const element = document.getElementById(elementId);
    bindPropertyToInput(element, dataClass, propertyName);
}

function bindPropertyToSelect(element, dataClass, propertyName) {
    element.value = dataClass[propertyName];

    element.addEventListener("change", () => {
        dataClass[propertyName] = element.value;
    });
}

class ForceBuildingLimits {
    #bvLimit;
    #bspLimit;
    #bspConversionCap;
    #maxUnits;
    #minUnits;

    constructor(bv, bsp, bspConversionCap, minUnits, maxUnits) {
        this.#bvLimit = bv;
        this.#bspLimit = bsp;
        this.#bspConversionCap = bspConversionCap;
        this.#minUnits = minUnits;
        this.#maxUnits = maxUnits;
    }

    checkForceForErrors(force) {
        let errors = [];
        if (force.battleValue > this.#bvLimit) {
            errors.push("Battle value exceeds the set limit.");
        }
        let additionalBsp = 0;
        if (this.#bspConversionCap > 0) {
            additionalBsp = Math.floor((this.#bvLimit - force.battleValue) / 20);
            additionalBsp = Math.min(additionalBsp, this.#bspConversionCap);
        }
        if (force.battlefieldSupportPoints > this.#bspLimit + additionalBsp) {
            errors.push("Battle value exceeds the set limit.");
        }
        if (this.#minUnits > 0 && force.unitCount < this.#minUnits) {
            errors.push("Too few units.");
        } else if (this.#maxUnits > 0 && force.unitCount > this.#maxUnits) {
            errors.push("Too many units.");
        }

        return errors;
    }
}

function GetStandardMissionForceBuildingLimits(scale) {
    return new ForceBuildingLimits(scale * 2000, 0, scale * 100, 1, -1);
}

function GetChaosCampaignForceBuildingLimits(scale) {
    return new ForceBuildingLimits(scale * 3000, scale * 32, scale * 32, 1, scale * 3);
}

function GetTournamentForceBuildingLimits() {
    return new ForceBuildingLimits(8000, 50, 0, 3, 6);
}

class Force extends DataClass {
    #name = "BattleTech Force";
    #formations = [];
    #support = [];
    #networks = [];
    #era = "any";
    #faction = "any";
    #homingMissileTracker;
    #netTrackerFactory;

    constructor() {
        super();
        this.#homingMissileTracker = new HomingMissileTracker(this);
        this.#netTrackerFactory = new NetworkTrackerFactory(this);
    }

    cleanup() {
        super.cleanup();
        this.#formations.forEach(f => f.cleanup());
        this.#support.forEach(s => s.cleanup());
        this.#networks.forEach(n => n.cleanup());
        this.#homingMissileTracker.cleanup();
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        if (this.#name != value) {
            this.#name = value;
            this.propertyChanged("name", value);
        }
    }

    get era() {
        return this.#era;
    }

    set era(value) {
        if (this.#era != value) {
            this.#era = value;
            this.propertyChanged("era", value);
        }
    }

    get faction() {
        return this.#faction;
    }

    set faction(value) {
        if (this.#faction != value) {
            this.#faction = value;
            this.propertyChanged("faction", value);
        }
    }

    get homingMissileTracker() {
        return this.#homingMissileTracker;
    }

    get networkTrackerFactory() {
        return this.#netTrackerFactory;
    }

    addFormation(formation) {
        this.#formations.push(formation);

        formation.addPropertyObserver("battleValue", () => this.propertyChanged("battleValue", this.battleValue));
        formation.addPropertyObserver("unitCount", () => this.propertyChanged("unitCount", this.unitCount));
        formation.addPropertyObserver("*", () => this.propertyChanged("*", this));

        this.propertyChanged("formations", { add: formation });
        this.propertyChanged("formationCount", this.formationCount);
    }

    removeFormation(formation) {
        const i = this.#formations.indexOf(formation);
        this.#formations.splice(i, 1);

        this.propertyChanged("battleValue", this.battleValue);
        this.propertyChanged("unitCount", this.unitCount);

        this.propertyChanged("formations", { remove: formation });
        this.propertyChanged("formationCount", this.formationCount);
    }

    forEachFormation(action) {
        this.#formations.forEach((formation) => {
            action(formation);
        });
    }

    // These ids are temporary and do not remain consistent when
    // units are added or removed from the force. They should only
    // be used for creating and loading from save data.
    calculateUnitId(unit) {
        let f = 0;
        let u = 0;
        let rv = undefined;

        this.#formations.forEach(formation => {
            u = 0;
            formation.forEachUnit(unitInFormation => {
                if (unitInFormation == unit) {
                    rv = `${f}.${u}`;
                }
                u = u + 1;
            });
            f = f + 1;
        });

        return rv;
    }

    // These ids are temporary and do not remain consistent when
    // units are added or removed from the force. They should only
    // be used for creating and loading from save data.
    getUnitById(id) {
        let u = 0;
        let rv = undefined;

        const components = id.split(".");
        if (components.length != 2) {
            return undefined;
        }
        let idForce = Number.parseInt(components[0]);
        let idUnit = Number.parseInt(components[1]);

        if (idForce < 0 || idForce >= this.#formations.length) {
            return undefined;
        }

        const formation = this.#formations[idForce];
        formation.forEachUnit(unitInFormation => {
            if (u == idUnit) {
                rv = unitInFormation;
            }
            u = u + 1;
        });

        return rv;
    }

    addSupport(supportElement) {
        this.#support.push(supportElement);

        supportElement.addPropertyObserver("adjustedBSP", () => this.propertyChanged("battlefieldSupportPoints", this.battlefieldSupportPoints));
        supportElement.addPropertyObserver("*", () => this.propertyChanged("*", this));

        this.propertyChanged("support", {add: supportElement});
        this.propertyChanged("battlefieldSupportPoints", this.battlefieldSupportPoints);
        if (supportElement.isAsset) {
            this.propertyChanged("unitCount", this.unitCount);
        }
    }

    removeSupport(supportElement) {
        const i = this.#support.indexOf(supportElement);
        this.#support.splice(i, 1);

        this.propertyChanged("support", {remove: supportElement});
        this.propertyChanged("battlefieldSupportPoints", this.battlefieldSupportPoints);
        if (supportElement.isAsset) {
            this.propertyChanged("unitCount", this.unitCount);
        }
    }

    forEachSupport(action) {
        this.#support.forEach((supportElement) => {
            action(supportElement);
        });
    }

    addNetwork(network) {
        this.#networks.push(network);

        this.propertyChanged("networks", { add: network });
        this.propertyChanged("networkCount", this.networkCount);
        this.propertyChanged("validNetworkCount", this.validNetworkCount);
        this.propertyChanged("battleValue", this.battleValue);

        network.addPropertyObserver("*", () => {
            this.propertyChanged("validNetworkCount", this.validNetworkCount);
        });
    }

    removeNetwork(network) {
        const i = this.#networks.indexOf(network);
        this.#networks.splice(i, 1);

        this.propertyChanged("networks", { remove: network });
        this.propertyChanged("battleValue", this.battleValue);
        this.propertyChanged("networkCount", this.networkCount);
        this.propertyChanged("validNetworkCount", this.validNetworkCount);
    }

    forEachNetwork(action) {
        this.#networks.forEach(network => {
            action(network);
        });
    }

    get networkCount() {
        return this.#networks.length;
    }

    get validNetworkCount() {
        let count = 0;
        this.#networks.forEach(net => {
            if (net.isValid) {
                count += 1;
            }
        });
        return count;
    }

    get battleValue() {
        let bv = 0;
        this.#formations.forEach((formation) => {
            bv += formation.battleValue;
        });
        return bv;
    }

    get unitCount() {
        let count = 0;
        this.#formations.forEach((formation) => {
            count += formation.unitCount;
        });
        this.#support.forEach((supportItem) => {
            if (supportItem.isAsset) {
                count += 1;
            }
        });
        return count;
    }

    get formationCount() {
        return this.#formations.length;
    }

    get supportCount() {
        return this.#support.length;
    }

    get battlefieldSupportPoints() {
        let bsp = 0;
        this.#support.forEach((supportElement) => {
            bsp += supportElement.adjustedBSP;
        });
        return bsp;
    }
}

class Formation extends DataClass {
    #name = "";
    #units = [];

    constructor(name) {
        super();
        this.#name = name;
        this.#units = [];
    }

    cleanup() {
        super.cleanup();
        this.#units.forEach(u => u.cleanup());
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        if (this.#name != value) {
            this.#name = value;
            this.propertyChanged("name", value);
        }
    }

    get battleValue() {
        let bv = 0;
        this.#units.forEach((unit) => {
            bv += unit.adjustedBV;
        });
        return bv;
    }

    addUnit(unit) {
        this.#units.push(unit);

        unit.addPropertyObserver("adjustedBV", () => this.propertyChanged("battleValue", this.battleValue));
        unit.addPropertyObserver("*", () => this.propertyChanged("*", this));

        this.propertyChanged("units", { add: unit });
        this.propertyChanged("unitCount", this.unitCount);
        this.propertyChanged("battleValue", this.battleValue);
    }

    removeUnit(unit) {
        var i = this.#units.indexOf(unit);
        if (i >= 0) {
            this.#units.splice(i, 1);
            this.propertyChanged("units", { remove: unit });
            this.propertyChanged("unitCount", this.unitCount);
            this.propertyChanged("battleValue", this.battleValue);
        }
    }

    get unitCount() {
        return this.#units.length;
    }

    forEachUnit(action) {
        this.#units.forEach(unit => { 
            action(unit);
        });
    }
}

class Unit extends DataClass {
    #name;
    #nickname;
    #baseBV;
    #tonnage;
    #skills = {};
    #props;
    #ammoBins = [];
    #homingMissileTracker;
    #networkTracker;

    constructor(props, homingMissileTracker, networkTrackerFactory) {
        super();
        this.#name = props.name;
        this.#nickname = "";
        this.#baseBV = props.bv;
        this.#tonnage = props.tonnage;
        this.#skills["gunnery"] = 4;
        this.#skills["piloting"] = 5;
        this.#props = props;
        this.#homingMissileTracker = homingMissileTracker;

        if (this.#props && this.#props.ammo) {
            this.#props.ammo.forEach(bin => {
                const newBin = new AmmoBin(bin.type, bin.location, bin.default ? bin.default : "standard");
                this.#ammoBins.push(newBin);
                newBin.addPropertyObserver("*", () => this.propertyChanged("*", this));
                if (bin.type == "is:arrowiv" || bin.type == "clan:arrowiv") {
                    newBin.addPropertyObserver("ammoType", () => this.propertyChanged("hasHomingArrowMissiles", this.hasHomingArrowMissiles));
                }
            });
        }

        if (this.hasSpecial("tag")) {
            homingMissileTracker.addPropertyObserver("homingLauncherCount", () => {
                this.propertyChanged("adjustedBV", this.adjustedBV);
            });
        }

        if (this.hasC3S || this.hasC3M || this.hasC3i) {
            this.#networkTracker = networkTrackerFactory.getTrackerForUnit(this);
            this.#networkTracker.addPropertyObserver("*", () => {
                this.propertyChanged("adjustedBV", this.adjustedBV);
                this.propertyChanged("connectedToNetwork", this.connectedToNetwork);
            });
        }
    }

    cleanup() {
        super.cleanup();
        if (this.#networkTracker) {
            this.#networkTracker.cleanup();
        }
        this.#ammoBins.forEach(a => a.cleanup());
    }

    get name() {
        if (this.#nickname.length > 0) {
            return `"${this.#nickname}" ${this.#name}`;
        }
        return this.#name;
    }

    get baseName() {
        return this.#name;
    }

    get nickname() {
        return this.#nickname;
    }

    set nickname(value) {
        this.#nickname = value;

        this.propertyChanged("nickname", value);
        this.propertyChanged("name", this.name);
    }

    get baseBV() {
        return this.#baseBV;
    }

    get adjustedBV() {
        let bv = this.#baseBV;

        // TAG and Arrow IV Homing Missiles
        const tagCount = this.#specialCount("tag");
        const homingArrowLauncherCount = this.#homingMissileTracker.homingLauncherCount;
        bv += 50 * tagCount * homingArrowLauncherCount;

        // C3 Networks
        const networkUnits = this.#networkTracker && this.#networkTracker.networkIsValid ? this.#networkTracker.connectedCount : 0;
        let networkMultiplier = 1;
        if (networkUnits >= 2 && networkUnits < 8) {
            networkMultiplier += networkUnits * 0.05;
        } else if (networkUnits >= 8) {
            networkMultiplier += 0.40;
        }
        if (networkUnits >= 2 && this.hasSpecial("boostedc3")){
            networkMultiplier += 0.05;
        }

        // Skills
        const g = this.getSkill("gunnery");
        const p = this.getSkill("piloting");
        const skillMultiplier = getSkillMultiplier(g, p);

        // Adjusted BV
        return Math.round(bv * networkMultiplier * skillMultiplier);
    }

    get tonnage() {
        return this.#tonnage;
    }

    get gunnery() {
        return this.#skills["gunnery"];
    }

    set gunnery(value) {
        this.setSkill("gunnery", value);
    }

    get piloting() {
        return this.#skills["piloting"];
    }

    set piloting(value) {
        this.setSkill("piloting", value);
    }

    get props() {
        return this.#props;
    }

    setSkill(skill, rating) {
        this.#skills[skill] = rating;

        this.propertyChanged(skill, rating);
        this.propertyChanged("adjustedBV", this.adjustedBV);
    }

    getSkill(skill) {
        if (this.#skills[skill] != undefined) {
            return this.#skills[skill];
        }
        return 8;
    }

    get carriesAmmo() {
        return this.#ammoBins.length > 0;
    }

    forEachAmmoBin(action) {
        this.#ammoBins.forEach(bin => action(bin));
    }

    hasSpecial(abilityId) {
        return this.#specialCount(abilityId) > 0;
    }

    #specialCount(abilityId) {
        let count = 0;
        if (this.#props) {
            this.#props.specials.forEach(special => {
                if (special == abilityId) {
                    count++;
                }
            });
        }
        return count;
    }

    get id() {
        if (this.#props) {
            return this.#props.id;
        }
        return undefined;
    }

    get role() {
        if (this.#props) {
            return this.#props.role;
        }
        return undefined;
    }

    get arrowLauncherCount() {
        return this.#specialCount("arrowiv");
    }

    get hasHomingArrowMissiles() {
        let rv = false;
        this.#ammoBins.forEach(bin => {
            if (bin.weaponType == "is:arrowiv" || bin.weaponType == "clan:arrowiv") {
                if (bin.ammoType == "homing") {
                    rv = true;
                }
            }
        });
        return rv;
    }

    get hasC3i() {
        return this.#specialCount("c3i") >= 1;
    }

    get hasC3S() {
        return this.#specialCount("c3s") >= 1;
    }

    get hasC3M() {
        return this.#specialCount("c3m") >= 1;
    }

    get hasDoubleC3M() {
        return this.#specialCount("c3m") >= 2;
    }

    get connectedToNetwork() {
        if (this.#networkTracker) {
            return this.#networkTracker.connectedCount > 0;
        } else {
            return false;
        }
    }

    get networkName() {
        if (this.#networkTracker) {
            return this.#networkTracker.networkName;
        } else {
            return undefined;
        }
    }

    get connectedToValidNetwork() {
        if (this.#networkTracker) {
            return this.#networkTracker.networkIsValid;
        } else {
            return false;
        }
    }

    findCurrentNetwork() {
        if (this.#networkTracker) {
            return this.#networkTracker.findCurrentNetwork();
        } else {
            return undefined;
        }
    }
}

class AmmoBin extends DataClass {
    #type;
    #location;
    #assignedAmmo;

    constructor(weaponType, location, ammoType) {
        super();
        this.#type = weaponType;
        this.#location = location;
        this.#assignedAmmo = ammoType;
    }

    get weaponType() {
        return this.#type;
    }

    get location() {
        return this.#location;
    }

    get ammoType() {
        return this.#assignedAmmo;
    }

    set ammoType(value) {
        this.#assignedAmmo = value;
        this.propertyChanged("ammoType", value);
    }
}

class BattlefieldSupportElement extends DataClass {
    #name;
    #nickname;
    #baseBSP;
    #category;
    #props;
    #improved;
    #homingMissileTracker;

    constructor(props, homingMissileTracker) {
        super();
        this.#name = props.name;
        this.#nickname = "";
        this.#baseBSP = props.bsp;
        this.#category = props.type == "asset" ? "Asset" : props.subtype;
        this.#props = props;
        this.#improved = false;
        this.#homingMissileTracker = homingMissileTracker;

        if (this.specials.indexOf("TAG") >= 0) {
            homingMissileTracker.addPropertyObserver("homingLauncherCount", () => {
                this.propertyChanged("adjustedBSP", this.adjustedBSP);
            });
        }
    }
    
    get name() {
        if (this.#nickname.length > 0) {
            return `"${this.#nickname}" ${this.#name}`;
        }
        return this.#name;
    }

    get baseName() {
        return this.#name;
    }

    get nickname() {
        return this.#nickname;
    }

    set nickname(value) {
        this.#nickname = value;

        this.propertyChanged("nickname", value);
        this.propertyChanged("name", this.name);
    }

    get baseBSP() {
        return this.#baseBSP;
    }

    get adjustedBSP() {
        let additionalBsp = 0;
        if (this.specials.indexOf("TAG") >= 0) {
            const forceLaunchers = this.#homingMissileTracker.homingLauncherCount;
            // TODO: Extend this to additional skill levels if the rules are updated
            // Currently only skills 4-6 are given BSP values
            const bspPerLauncher = this.skill == 6 ? 3 : this.skill == 5 ? 5 : 7;
            additionalBsp += forceLaunchers * bspPerLauncher;
        }
        if (this.improved) {
            return this.#props.upgrade + additionalBsp;
        }
        return this.baseBSP + additionalBsp;
    }

    get supportType() {
        return this.#category;
    }

    get isAsset() {
        return this.#props.type == "asset";
    }

    get isStrike() {
        return this.#props.type == "strike";
    }

    get skill() {
        const baseSkill = this.#props.skill;
        if (baseSkill == undefined) {
            return undefined;
        }
        return this.#improved ? baseSkill - 1 : baseSkill;
    }

    get canBeImproved() {
        return this.#props.type == "asset" && this.#props.upgrade;
    }

    get baseSkill() {
        return this.#props.skill;
    }

    get improvedSkill() {
        if (this.canBeImproved) {
            return this.baseSkill - 1;
        }
        return undefined;
    }

    get improved() {
        return this.#improved;
    }

    get specials() {
        if (this.#props.specials) {
            return this.#props.specials.split(",").map(x => x.trim());
        }
        return [];
    }

    set improved(value) {
        this.#improved = value;
        this.propertyChanged("improved", value);
        this.propertyChanged("skill", this.skill);
        this.propertyChanged("adjustedBSP", this.adjustedBSP);
    }

    get mp() {
        return this.#props.mp;
    }

    get tmm() {
        return this.#props.tmm;
    }

    get range() {
        return this.#props.range;
    }

    get check() {
        return this.#props.check;
    }

    get threshold() {
        return this.#props.threshold;
    }

    get tn() {
        return this.#props.tn;
    }

    get dmg() {
        return this.#props.dmg;
    }

    get dmgType() {
        return this.#props.dmgType;
    }
}

class HomingMissileTracker extends DataClass {
    #force;
    #cachedCount;
    
    constructor(force) {
        super();
        this.#force = force;
        this.#cachedCount = this.homingLauncherCount;
        
        force.addPropertyObserver("*", () => {
            const currentCount = this.homingLauncherCount;
            if (currentCount != this.#cachedCount) {
                this.#cachedCount = currentCount;
                this.propertyChanged("homingLauncherCount", currentCount);
            }
        });
    }

    get homingLauncherCount() {
        let count = 0;
        this.#force.forEachFormation(formation => {
            formation.forEachUnit(unit => {
                if (unit.hasHomingArrowMissiles) {
                    count += unit.arrowLauncherCount;
                }
            });
        });
        this.#force.forEachSupport(support => {
            support.specials.forEach(special => {
                if (special == "ARROW") {
                    count += 1;
                } else if (special == "ARROW 2") {
                    count += 2;
                }
                // TODO: Handle assets with 3+ Arrow IV launchers
            });
        });
        return count;
    }
}

class NetworkTrackerFactory {
    #force;

    constructor(force) {
        this.#force = force;
    }

    getTrackerForUnit(unit) {
        return new NetworkConnectionTracker(this.#force, unit);
    }
}

class NetworkConnectionTracker extends DataClass {
    #unit;
    #force;

    #cachedNetworkName;
    #cachedNetworkType;
    #cachedValidity;
    #cachedConnectedCount;

    constructor(force, unit) {
        super();
        this.#unit = unit;
        this.#force = force;

        this.#cachedNetworkName = this.networkName;
        this.#cachedNetworkType = this.networkType;
        this.#cachedValidity = this.networkIsValid;
        this.#cachedConnectedCount = this.connectedCount;

        this.#force.addPropertyObserver("networks", (e) => {
            this.#fireChangeNotificationsIfNeeded();
            if (e.add) {
                e.add.addPropertyObserver("*", () => {
                    this.#fireChangeNotificationsIfNeeded();
                });
            }
        });

        this.#force.forEachNetwork(n => {
            n.addPropertyObserver("*", () => {
                this.#fireChangeNotificationsIfNeeded();
            });
        });
    }

    get networkName() {
        return this.#networkName(this.#findNetwork());
    }

    get networkType(){
        return this.#networkType(this.#findNetwork());
        
    }

    get networkIsValid() {
        return this.#networkIsValid(this.#findNetwork());
    }

    get connectedCount() {
        return this.#connectedCount(this.#findNetwork());
    }

    findCurrentNetwork() {
        return this.#findNetwork();
    }

    #networkName(net) {
        if (net != undefined) {
            return net.name;
        } else {
            return undefined;
        }
    }

    #networkType(net) {
        if (net != undefined) {
            return net.networkType;
        } else {
            return undefined;
        }
    }

    #networkIsValid(net) {
        if (net != undefined) {
            return net.isValid;
        } else {
            return false;
        }
    }

    #connectedCount(net) {
        if (net != undefined) {
            return net.linkedUnitCount;
        } else {
            return 0;
        }
    }

    #fireChangeNotificationsIfNeeded() {
        const currentNet = this.#findNetwork();
        const currentName = this.#networkName(currentNet);
        const currentType = this.#networkType(currentNet);
        const currentValidity = this.#networkIsValid(currentNet);
        const currentConnectedCount = this.#connectedCount(currentNet);

        if (currentName != this.#cachedNetworkName) {
            this.#cachedNetworkName = currentName;
            this.propertyChanged("networkName", currentName);
        }

        if (currentType != this.#cachedNetworkType) {
            this.#cachedNetworkType = currentType;
            this.propertyChanged("networkType", currentType);
        }

        if (currentValidity != this.#cachedValidity) {
            this.#cachedValidity = currentValidity;
            this.propertyChanged("networkIsValid", currentValidity);
        }

        if (currentConnectedCount != this.#cachedConnectedCount) {
            this.#cachedConnectedCount = currentConnectedCount;
            this.propertyChanged("connectedCount", currentConnectedCount);
        }
    }

    #findNetwork() {
        let rv = undefined;
        this.#force.forEachNetwork(net => {
            if (net.containsUnit(this.#unit)) {
                rv = net;
            }
        });
        return rv;
    }
}

class Network extends DataClass {
    #networkType;
    #nickname;
    #units;

    constructor(networkType) {
        super();
        this.#networkType = networkType;
        this.#nickname = "";
        this.#units = [];
        let slots = [];

        const n = (req, lvl) => { return {requirement: req, level: lvl}};

        if (networkType == "lance") { 
            slots = [n("M",0), n("S",1), n("S",1), n("S",1)];
        } else if (networkType == "company") {
            slots = [n("M",0), n("M",1), n("S",2), n("S",2), n("M",1), n("S",2), n("S",2), n("S",2), n("M",1), n("S",2), n("S",2), n("S",2)];
        } else if (networkType == "company2") {
            slots = [n("MM",0), n("S",2), n("S",2), n("S",2), n("M",1), n("S",2), n("S",2), n("S",2), n("M",1), n("S",2), n("S",2), n("S",2)];
        } else if (networkType == "improved") {
            slots = [n("I",0), n("I",0), n("I",0), n("I",0), n("I",0), n("I",0)];
        }
        this.#units = [];
        slots.forEach(slot => {
            this.#units.push({
                requirement: slot.requirement,
                level: slot.level,
                unit: undefined
            });
        });
    }

    get networkType() {
        return this.#networkType;
    }

    get baseName() {
        switch (this.#networkType) {
            case "lance": return "C3 Lance";
            case "company": return "C3 Company";
            case "company2": return "C3 Company (Dual-Master)";
            case "improved": return "Improved C3";
        }
    }

    get name() {
        if (this.#nickname.length > 0) {
            return `"${this.#nickname}" ${this.baseName}`;
        }
        return this.baseName;
    }

    get nickname() {
        return this.#nickname;
    }

    set nickname(value) {
        this.#nickname = value;

        this.propertyChanged("nickname", value);
        this.propertyChanged("name", this.name);
    }

    get linkedUnitCount() {
        let count = 0;
        this.#units.forEach(u => {
            if (u.unit != undefined) {
                count += 1;
            }
        });
        return count;
    }

    setNode(slot, unit) {
        if (slot < 0 || slot > this.#units.length) {
            throw "invalid slot number";
        }
        if (unit != undefined && !this.unitSatisfiesRequirement(unit, this.#units[slot].requirement)) {
            throw "unit does not satisfy network requirement";
        }

        const wasValid = this.isValid;

        const existing = this.#units[slot].unit;
        this.#units[slot].unit = unit;

        if (unit != existing) {
            if (existing != undefined) {
                this.propertyChanged("links", { remove: existing });
            }
            if (unit != undefined) {
                this.propertyChanged("links", { add: unit });
            }
            this.propertyChanged("linkedUnitCount", this.linkedUnitCount);
        }

        const nowValid = this.isValid;
        if (wasValid != nowValid) {
            this.propertyChanged("isValid", nowValid);
        }
    }

    getNode(slot) {
        if (slot < 0 || slot > this.#units.length) {
            throw "invalid slot number";
        }
        return this.#units[slot].unit;
    }

    get slots() {
        const rv = [];
        this.#units.forEach(slot => {
            rv.push({
                requirement: slot.requirement,
                level: slot.level
            });
        });
        return rv;
    }

    get isValid() {
        switch (this.#networkType) {
            case "improved": return this.linkedUnitCount >= 2;
            case "lance": return this.#units[0].unit != undefined && this.linkedUnitCount >= 2;
            case "company": 
            case "company2": {
                if (this.linkedUnitCount >= 2) {
                    for (let i = 1; i < this.#units.length; i++) {
                        if (this.#units[i].unit != undefined) {
                            const parentLevel = this.#units[i].level - 1;
                            for (let j = i - 1; j >= 0; j--) {
                                if (this.#units[j].level == parentLevel) {
                                    if (this.#units[j].unit == undefined) {
                                        return false;
                                    }
                                    break;
                                }
                            }
                        }
                    }
                    return true;
                }
            }
            
            default: return false;
        }
    }

    unitSatisfiesRequirement(unit, requirement) {
        switch (requirement) {
            case "S": return unit.hasC3S;
            case "M": return unit.hasC3M;
            case "MM": return unit.hasDoubleC3M;
            case "I": return unit.hasC3i;
        }
    }

    containsUnit(unit) {
        let rv = false;
        this.#units.forEach(node => {
            if (node.unit == unit) {
                rv = true;
            }
        });
        return rv;
    }
}
