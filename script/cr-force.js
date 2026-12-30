class DataClass {
    #listeners = {};

    addPropertyObserver(propertyName, observer) {
        if (this.#listeners[propertyName] == undefined) {
            this.#listeners[propertyName] = [];
        }
        this.#listeners[propertyName].push(observer);
    }

    removePropertyObserver(propertyName, observer) {
        if (this.#listeners[propertyName]) {
            const i = this.#listeners[propertyName].indexOf(observer);
            this.#listeners[propertyName].splice(i, 1);
        }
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
    #era = "any";
    #faction = "any";
    #homingMissileTracker;

    constructor() {
        super();
        this.#homingMissileTracker = new HomingMissileTracker(this);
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

    constructor(props, homingMissileTracker) {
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

        const tagCount = this.#specialCount("tag");
        const homingArrowLauncherCount = this.#homingMissileTracker.homingLauncherCount;
        bv += 50 * tagCount * homingArrowLauncherCount;

        const g = this.getSkill("gunnery");
        const p = this.getSkill("piloting");
        const multiplier = getSkillMultiplier(g, p);
        return Math.round(bv * multiplier);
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
