function displayMatchingSupport(query) {
    const list = document.getElementById("support-list");

    const lowerQuery = query.toLowerCase();

    list.innerHTML = "";

    let matched = false;

    knownSupport.forEach((entry) => {
        let match = (entry.name.toLowerCase().indexOf(lowerQuery) != -1) ||
                    (entry.source.toLocaleLowerCase().indexOf(lowerQuery) != -1) ||
                    (entry.specials && entry.specials.toLocaleLowerCase().indexOf(lowerQuery) != -1) ||
                    (entry.subtype && entry.subtype.toLocaleLowerCase().indexOf(lowerQuery) != -1);

        if (match) {
            const row = document.createElement("li");
            row.classList.add("unit-costs");
            
            const name = document.createElement("span");
            name.innerText = entry.name;
            row.appendChild(name);

            const points = document.createElement("span");
            points.innerText = entry.bsp;
            points.style.textAlign = "right";
            row.appendChild(points);

            row.style.cursor = "pointer";
            row.addEventListener("click", () => {
                selectRow(row);
                displaySupport(entry);
            });

            list.appendChild(row);

            if (!matched)
            {
                selectRow(row);
                displaySupport(entry);
                matched = true;
            }
        }
    });
}

function selectRow(row) {
    const selectedRows = document.getElementsByClassName("selected-row");
    for (let i = 0; i < selectedRows.length; i++) {
        selectedRows.item(i).classList.remove("selected-row");
    }
    row.classList.add("selected-row");
}

function displaySupport(supportItem) {
    const name = document.getElementById("sc-name");
    name.innerText = supportItem.name;

    const bsp = document.getElementById("sc-bsp");
    let bspHtml = `<span>${supportItem.bsp}</span>`;
    if (supportItem.upgrade > 0) {
        bspHtml += ` <span class="upgrade-text">(${supportItem.upgrade})</span>`;
    }
    bsp.innerHTML = bspHtml;

    if (supportItem.type == "asset") {
        const card = document.getElementById("support-card");
        card.classList.remove("strike-card");
        card.classList.add("asset-card");

        const mp = document.getElementById("sc-mp");
        mp.innerText = supportItem.mp;

        const tmm = document.getElementById("sc-tmm");
        tmm.innerText = `+${supportItem.tmm}`;

        const range = document.getElementById("sc-range");
        range.innerText = supportItem.range;

        const skill = document.getElementById("sc-skill");
        let skillText = supportItem.skill > 0 ? supportItem.skill : "-";
        let skillHtml = `<span>${skillText}</span>`;
        if (supportItem.upgrade > 0) {
            skillHtml += ` <span class="upgrade-text">(${supportItem.skill - 1})</span>`;
        }
        skill.innerHTML = skillHtml;

        const dmg = document.getElementById("sc-dmg");
        dmg.innerText = supportItem.dmg;

        const check = document.getElementById("sc-check");
        check.innerText = supportItem.check;

        const threshold = document.getElementById("sc-threshold");
        threshold.innerText = supportItem.threshold;

        const specials = document.getElementById("sc-specials");
        specials.innerText = supportItem.specials;
    } else if (supportItem.type == "strike") {
        const card = document.getElementById("support-card");
        card.classList.remove("asset-card");
        card.classList.add("strike-card");

        const subtype = document.getElementById("sc-type");
        subtype.innerText = supportItem.subtype;

        const tn = document.getElementById("sc-tn");
        tn.innerText = supportItem.tn != undefined ? supportItem.tn : "-";

        const dmg = document.getElementById("sc-damage-groups");
        dmg.innerText = supportItem.dmg != undefined ? supportItem.dmg : "-";

        const dmgType = document.getElementById("sc-damage-type");
        dmgType.innerText = supportItem.dmgType != undefined ? supportItem.dmgType : "-";
    }

    const source = document.getElementById("sc-source");
    source.innerText = supportItem.source;
}

displayMatchingSupport("");
//displaySupport(knownSupport[0]);

document.getElementById("search-text").addEventListener("input", () => {
    displayMatchingSupport(document.getElementById("search-text").value);
});