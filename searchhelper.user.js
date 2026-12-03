// ==UserScript==
// @name         Neopets - Search Helper
// @version      1.0.47
// @namespace    neopets
// @description  Adds convenient search icons to many places. On modern Neopets pages, choose and reorder icons via Search Helper in the profile dropdown.
// @author       diceroll123
// @homepageURL  https://github.com/rneopets/NeoSearchHelper
// @supportURL   https://github.com/rneopets/NeoSearchHelper/issues
// @updateURL    https://raw.githubusercontent.com/rneopets/NeoSearchHelper/main/searchhelper.user.js
// @downloadURL  https://raw.githubusercontent.com/rneopets/NeoSearchHelper/main/searchhelper.user.js
// @match        *://*.neopets.com/auctions.phtml*
// @match        *://*.neopets.com/browseshop.phtml*
// @match        *://*.neopets.com/closet.phtml*
// @match        *://*.neopets.com/dome/arena.phtml*
// @match        *://*.neopets.com/dome/neopets.phtml*
// @match        *://*.neopets.com/donations.phtml*
// @match        *://*.neopets.com/faerieland/darkfaerie.phtml*
// @match        *://*.neopets.com/faerieland/employ/employment.phtml*
// @match        *://*.neopets.com/faerieland/hiddentower938.phtml*
// @match        *://*.neopets.com/gallery/*
// @match        *://*.neopets.com/games/kadoatery/*
// @match        *://*.neopets.com/generalstore.phtml*
// @match        *://*.neopets.com/genie.phtml*
// @match        *://*.neopets.com/halloween/esophagor*.phtml*
// @match        *://*.neopets.com/halloween/garage.phtml*
// @match        *://*.neopets.com/halloween/witchtower*.phtml*
// @match        *://*.neopets.com/hospital.phtml*
// @match        *://*.neopets.com/inventory.phtml*
// @match        *://*.neopets.com/island/*training.phtml?*type=status*
// @match        *://*.neopets.com/island/fight_training.phtml?*type=purchase*
// @match        *://*.neopets.com/island/kitchen*.phtml*
// @match        *://*.neopets.com/island/tradingpost.phtml*
// @match        *://*.neopets.com/market.phtml*
// @match        *://*.neopets.com/market_your.phtml*
// @match        *://*.neopets.com/medieval/earthfaerie.phtml*
// @match        *://*.neopets.com/objects.phtml*
// @match        *://*.neopets.com/pirates/academy.phtml?*type=status*
// @match        *://*.neopets.com/process_cash_object.phtml*
// @match        *://*.neopets.com/pool/puddle_quests.phtml*
// @match        *://*.neopets.com/quests.phtml*
// @match        *://*.neopets.com/quickstock.phtml*
// @match        *://*.neopets.com/safetydeposit.phtml*
// @match        *://*.neopets.com/shops/wizard.phtml*
// @match        *://*.neopets.com/space/coincidence.phtml*
// @match        *://*.neopets.com/thriftshoppe/index.phtml*
// @match        *://*.neopets.com/winter/igloo.phtml*
// @match        *://*.neopets.com/winter/snowfaerie*.phtml*
// @match        *://*.neopets.com/questlog/*
// @match        *://*.neopets.com/games/teatime/*
// @match        *://ncmall.neopets.com/*
// @icon         https://www.neopets.com/favicon.ico
// @grant        none
// ==/UserScript==

// Settings: on modern Neopets pages, open the profile dropdown in the sidebar and click "Search Helper"
// (between Settings and Sign Out) to choose which search icons show and in what order.

const imgSize = 20; // for the search images

const searchHelperPageURL = new URL(document.URL);
const isFaerieQuestPage = searchHelperPageURL.pathname === "/quests.phtml";

$(`<style type='text/css'>
/* ===== Search icons (all pages) ===== */
/* Search icon images */
.searchimg { cursor: pointer; height: ${imgSize}px !important; width: ${imgSize}px !important; border: none !important; border-radius: 0px !important; display: inline-block !important; }
/* Base wrapper around a row of icons */
.search-helper { margin-top: 0; margin-bottom: 0; }
/* ===== Settings popup (opened from the Settings menu item) ===== */
/* Settings popup: centered modal */
#search-helper-popup { display: none; position: fixed !important; top: 50% !important; left: 50% !important; margin: 0 !important; transform: translate(-50%, -50%); z-index: 10001; max-width: calc(100vw - 24px); }
#search-helper-popup.open { display: block !important; }
#search-helper-popup { width: 440px; }
/* Settings popup: body, hint text, and section headings */
#search-helper-popup .popup-body__2020 { padding: 14px 18px 10px !important; box-sizing: border-box; }
#search-helper-popup * { box-sizing: border-box; }
#search-helper-popup .sh-hint { margin: 0 0 8px; font-size: 12px; color: #666; text-align: center; }
#search-helper-popup h4 { margin: 10px 0 6px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; text-align: left; color: #555; }
/* Settings popup: drop zones for active and inactive icons, highlighted while dragging over */
#search-helper-popup .sh-dock { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; align-content: start; min-height: 76px; padding: 10px; margin-bottom: 6px; border: 2px dashed #c9c9c9; border-radius: 8px; background: #fafafa; transition: border-color .15s, background .15s; }
#search-helper-popup .sh-dock:empty::before { content: attr(data-empty); grid-column: 1 / -1; align-self: center; text-align: center; font-size: 12px; color: #999; }
#search-helper-popup .sh-dock.over { border-color: #78602c; background: #78602c18; }
/* Settings popup: reset button */
#search-helper-popup .sh-reset { display: block; margin: 6px auto 0; padding: 4px 12px; border: 1px solid #ccc; border-radius: 6px; background: #fff; color: #444; font-size: 12px; cursor: pointer; }
#search-helper-popup .sh-reset:hover { background: #f0f0f0; }
/* Settings popup: draggable icon tiles; inactive ones are dimmed */
#search-helper-popup .sh-tile { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; width: 100%; height: 62px; padding: 4px; border: 1px solid #ddd; border-radius: 8px; background: #fff; box-shadow: 0 1px 2px #0002; cursor: grab; font-size: 11px; line-height: 1.1; text-align: center; user-select: none; transition: transform .1s, box-shadow .1s; }
#search-helper-popup .sh-tile:hover, #search-helper-popup .sh-tile:focus-visible { transform: translateY(-1px); box-shadow: 0 3px 6px #0003; outline: none; }
#search-helper-popup .sh-tile img { width: 26px; height: 26px; pointer-events: none; }
#search-helper-popup .sh-dock[data-dock='inactive'] .sh-tile { opacity: 0.55; filter: grayscale(1); }
#search-helper-popup .sh-tile.dragging { opacity: 0.4; }
/* Settings popup: dimmed backdrop behind it */
#search-helper-backdrop { display: none; position: fixed; inset: 0; z-index: 10000; background: #0006; }
#search-helper-backdrop.open { display: block; }
/* ===== Page-specific icon layouts ===== */
/* Quickstock */
.qs-search-helper a { display: inline-block !important; }
/* Faerie Quests: keep icons on one line */
.fq-item > .search-helper { white-space: nowrap; }
/* Quest Log daily rewards */
.ql-reward > .search-helper, .ql-bonus-reward > .search-helper { display: flex !important; flex-flow: row wrap; justify-content: center; gap: 2px 3px; }
/* Trading Post */
#app .tp-search-helper { display: flex !important; flex-flow: row wrap; gap: 2px 3px; margin: 3px 0; }
#app .tp-search-items { overflow-y: auto; }
/* User shop fronts */
.bsp-item > .search-helper { display: flex !important; flex-flow: row wrap; justify-content: center; gap: 2px 3px; margin: 4px 0 0; padding: 0; }
.bsp-item > .search-helper a { display: inline-block !important; }
/* Money Tree donations and Thrift Shoppe: centered row */
.donation-search-helper { display: flex !important; flex-flow: row wrap; justify-content: center; gap: 2px 3px; margin: 4px 0; padding: 0; }
.donation-search-helper a { display: inline-block !important; width: auto; margin: 0; padding: 0; }
/* Almost Abandoned Attic: let cards grow to fit the icons */
#items > li.attic-search-item { height: auto; min-height: 230px; }
#items > li.attic-search-item > .search-helper { display: flex !important; flex-flow: row wrap; justify-content: center; gap: 2px 3px; }
/* Safety Deposit Box and Closet: icons in a wrapping row, each icon inline */
.sdb-item-info > .search-helper, .sdb-grid-item-content > .search-helper, .closet-list-item > div > .search-helper, .closet-grid-item-content > .search-helper { display: flex !important; flex-flow: row wrap; gap: 2px 3px; align-items: center; margin: 0; padding: 0; }
.sdb-item-info > .search-helper a, .sdb-grid-item-content > .search-helper a, .closet-list-item > div > .search-helper a, .closet-grid-item-content > .search-helper a { display: inline-block !important; }
/* Safety Deposit Box and Closet: disable pointer events on the item wrappers... */
.sdb-table .sdb-item-cell, .sdb-grid .sdb-grid-item, .closet-list-row .closet-list-item, .closet-grid .closet-grid-item { pointer-events: none; }
/* ...and re-enable them on the children so the icons stay clickable */
.sdb-table .sdb-item-cell > *, .sdb-grid .sdb-grid-item > *, .closet-list-row .closet-list-item > *, .closet-grid .closet-grid-item > * { pointer-events: auto; }
</style>`).appendTo("head");

jQuery.fn.exists = function () {
    return this.length > 0;
};

// if the active pet dropdown image is there, we're in beta
const isBeta = $("[class^='nav-pet-menu-icon']").exists();

// obj_type ids of the main shops that stock wearables
const WEARABLE_SHOP_IDS = ["4", "108"];

// SDB grid categories whose items can be worn (grid cards carry no wearable flag)
const WEARABLE_CATEGORIES = ["Clothes", "Neocash"];

const linkmap = {
    // for urls and images for each search type
    // if the image is not from images.neopets.com, base64 it
    ssw: {
        name: "Super Shop Wizard",
        img: "https://images.neopets.com/premium/shopwizard/ssw-icon.svg",
    },
    sw: {
        name: "Shop Wizard",
        url: "https://www.neopets.com/shops/wizard.phtml?string=%s",
        img: "https://images.neopets.com/themes/h5/basic/images/shopwizard-icon.png",
    },
    tp: {
        name: "Trading Post",
        url: "https://www.neopets.com/island/tradingpost.phtml?type=browse&criteria=item_exact&search_string=%s",
        img: "https://images.neopets.com/themes/h5/basic/images/tradingpost-icon.png",
    },
    au: {
        name: "Auctions",
        url: "https://www.neopets.com/genie.phtml?type=process_genie&criteria=exact&auctiongenie=%s",
        img: "https://images.neopets.com/themes/h5/basic/images/auction-icon.png",
    },
    sdb: {
        name: "Safety Deposit Box",
        url: "https://www.neopets.com/safetydeposit.phtml?obj_name=%s&category=0",
        img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAECklEQVRYhe1WS08jRxD+qj2PHQ8gbLB5SgaBQKDkyokDXPIbOOcX5RJFSi45RcovyCESIocoOawQSHhxQDwMEg/j4CEz4/FO90zlwIzXsMbrELTaw35SH2ZUVd/XVdVdDXzGZ3yKIKKPxwUAlmVNFAqFNcMwviwUChfZbPZ8b2/vLTP/PTg4eCuE8E9OTlgpxQDeAmgBYAB6EkcCiADESUzu4NASO5H8l8nitoCZmZmv19fXf3AcR0xNTcUDAwOy1WqBmZtE9I+U0t/Z2ckwc2wYhgOgngTIJiR+IirqEMAJ6SsANgADgALgE5F/c3PzZ7lc/lYTQmB6enpI3AOGYYhsNmtalgUAJoAcEWF2dhZhGMJ1Xei6DsMwwNy50f4QBAFM04RlWROVSuVHjYig67qdGjBze6WI4xhSSjSbTRQKBTSbTRSLRdi23ZWkG+I4xvX1NUzThFIKvu8PEVFWS0j1pxyFEDg6OsLW1haICBsbG1heXka5XEYURdD1J10fwPM85PN5LCwsYHt7G47jCACkJTsNezm7rotarYZMJgOlFEZHR5HP53F4eAjbtj9YCqUUTNPEysoKhBCpvQYgozEzWq2WSo9eFEXvBZBSPiBhZmQyGQwPD2NwcPCDAlJ/ImqXN5vNGpOTk5rGzFBKRUTUNngKhmHAMIwHQh73Szc8tmFmWJYlJicnNQ0AiOjJQjIz5ufnsbq6CiJCsVh8Vvd3gWDmjJZ85HsJyOVyKJVKcF0XQoiXIG8LSKMN9bLsTHUcx/+bOSl1JggCU+D+5tL6cSKirk36TBhRFL1KM9Azr8lJQRAEL0UOABkARkr85PgTQqBarWJzcxPlcrndgGlG/svqIkBPU99z/jqOg0ajAeDdPSGlhOd5iOO4r4tICIEoiqBp7WoLAFpfAjoDKaXQaDQwMTGBpaWlvt8OjUYDR0dHKJVKqQ8BoFRAz9bWNA1DQ0PI5XJoNBoYGRnB3Nxc33MAAEqlEqrVKvb39+G6bjsTGgAKw9BMd/L4mDEzSqUS1tbWwMw4PT2FlBKVSqVv8hREhHq9DsdxMD4+HgNQqQArbZRuAgYGBmBZFoiIdV2PPc9rF11KSVEUpd9xstLXkcL9oAuT7wwR2SMjI7bnebdhGNbTEnTtIiJCEAS4u7ur6rr+i+/7f4Rh6CYEDAC7u7u4uLgAEXHyX3WsEO9eSwr3T7McgGFmdqWU+10vICKCUgp3d3e1s7Ozn46Pj78/PT39y/O893qln2HUC10FuK7bvLy8/LVSqXxzfHz8++3trXw2Qz8CmJnDMIRSimu12ptarfbd69evfz4/P6+/xN3fCwSAbNv+amxs7IvFxcXg4ODgt6urqze+77/IzO0byYv4o3J+EvgX4yIhYBP/dWUAAAAASUVORK5CYII=",
    },
    closet: {
        name: "Closet",
        url: "https://www.neopets.com/closet.phtml?obj_name=%s",
        img: "https://images.neopets.com/items/ffu_illusen_armoire.gif",
    },
    jni: {
        name: "Jellyneo Item Database",
        url: "https://items.jellyneo.net/search/?name=%s&name_type=3",
        img: "data:image/png;base64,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",
    },
    battlepedia: {
        name: "Battlepedia",
        url: "https://battlepedia.jellyneo.net/index.php?search=%s",
        img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAChklEQVQ4T5XRW0iTARQH8P83Vi7n2CUvm0hroW7aFK1t+nkBe1BYK7KHoCYZXpplPUTkQ0WQQg9FIURiZHRDs8wEK6QNibFhZagT3drmFadJlq3mnM55+cIvIqKmdZ4Pv/M/5xAhigO5LOaGWI975hkGXnzAfxbBSy84oi3Q3vP7/Qv91n6Tw+547PXOtMPeNvYvFoFYdUTJsaPDMTExHKlUitnZWej1+hm705n0/sll13oIsdqgKLyoL9Pp8qanp8FgMCAQCNDU1GQnNi4qDVcrfGshNMAnC05UVlXdYLFYcDqdEIlE8Hg8MJvN9cbaisPrApDtji8pLXWQJElQFAWXywU2m43x8XEMj46Uvbx28lYwhE5AV4I6XbNnb4P2kHab2+3G5OQknSIQCMzdrqlOwYhpcLUtTY7k8DBGoW9h5ZHRgq5fAIDoHF345kh+XVZWdr5EIoHNZgOXy4XF0tNn7m5WkP5uTrGasHFCIbz5HK1GC5X/G/AzzJa84zqpTFotl8tDV9OIxWI0NjY2cB0116+UL3XWGxAYmqBkpj6M/hWgofgcWUSUuE6pUmUxmUzExcWht+V8a1Hq2319I0CHldJ09KMtOPAjDhGmPFiVmJhQIRQKQySCuTenxKfJM7VwTXyhVJ1WTK0J5KSA551H6s4d0Q/ZYtKrkQ5EGgxWbs8gcbe9a6WYnhDsPRkJECu3E3VFauQ6xoCtIqDFBETwgKVl4NNXuLqGKEVQQJOOc8Ua4tI7OxY/ukF99sDhm6OeZsiJyig+kJkEXLhDnQ0K7EpGGmsTUe3zU/f9C2gOZWHZ2ItvJRqic382VK+t9CF16x3xjw0zpeDw+CifD2DqVQ8efAfoI/lhtfaY7AAAAABJRU5ErkJggg==",
    },
    dti: {
        name: "Dress to Impress",
        img: "data:image/gif;base64,R0lGODlhUABQAPcAAIuBA9CnAP/tAOfTCJeUhVFCAMzLyrmjN6KCAJePcIqFctyxAHRdAP/9f+zs7Ly8vN3FAJZ4ALmVALLO4l1KAP/YALmhAGheOoaRhIt5AHVtTaKVV7K5yv/sP/Hx8l1RIqSjk6KNALLd9XRnM7u6tsXk9f/UAJaDOGpWAP/9L//iAMe2AH9mAMuiAFpPIv/0X7y5rfb29sWiAKKTALCNAINpAHttDHRhAK+PAJd7ALKysmhTAP/MALKywev4/9jy/4tvAMXr//r9//PCAP//APTz8E1ADHx1WVFEEK6okLvo/9nZ2fv7+2FjQIuDX9Pw/7bm/87u/5e6wNHOwKzb8N3a0PX7/1hHAHRqQPD6/0w9AKKbAFRIF+L1/66LAGhdMN3z/97e3nyPgFNNILq1oKOcgHx1YOe5AMDp/255YJ6bkcrt/+jn4MWdAHRpAP/yv8XBsIN9ZW5mSKSjnPPiAExCEGhuUOPj4+fn53hgAMbGxquqp1pYMG5mQ2FXLYOZkJCMecHBwbLY74B2UOb2/3WEcNTU1J6bnZCvsGFXMGhdAKXQ4NCzAKuqtV1QAMXAALy8yZF0AJZ/AP/yf392AP/1AIqkoLe3t//lf+fmAHVtVJ7F0PPVAPPZAP/fX5mVhLe3xa6RAJCMhWVRAKKOP1RIGKOfjv/rj///v7Li+4uEaMWtAKSjqZaPAP/PAKqIAJe3u//lP9zZP//iX6/CwLWwm6KID6mHAMjHxH9sH+nhL9zGb//rL/Pcf6ilm//lb2haH//yn//YH//vr///r//4P9C2D9C9D7mxAPPyAPPVD66mhpaCD4J/cOfDH+fcT52Yg9jVy5eqrMbG0efMX11ND/nHALe2r7K1xV1QH//7b66eAK6nALmhH9/Pj5eFQOLl6//PD66eL7meL7CYNv/lT4t1H11NEFFED//4j7fR5LLS6OfZP/PcL/PMAIeBaXBcDPPlP7K/0ZaQeNnZ4LSQAP/YP7maALLF2MC/upaCALmnX/PfX0Y4ALLl/////yH5BAAAAAAALAAAAABQAFAAAAj/AP8JHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePE4uQcYKln8mTJr9gweIkyRSQG4sk+YKyps2TSJzAKQKTYpEESG4WYCEhgNGjARAA2YEyAc+eD5MErbkjQgAeQ5Ai5cH1jBem/ZAkeQo1YZFBNhkEGNIGCIWbJylY5RoA7CCyZQtW+VATyJkhEd6OsSNGimEp/qjAktZMU6l+BRC44tGmQL8vbPIWhDPVZIG1QPrVKbTJn+nTqE2vk8dKjhFH21TIsIwEjmaBZGpSCPAKxRgxqYMHF8Th0IV+ijLRUWSSjOZoNVEgQHDFDhXh2FGnmtBDVKkCj4gA/zBZpSwMIyiB1Iughc/17PBNi8DW6AJ4E6GRlIdpwAVkLf0AwUMO/aQR34GmlQBKD5r0I4Er+WX20R3HFWAZCzyE9geCCAbhASQ9yOFgBSxc9lEMBJiEQj8UDOFFP4VweNoTPnQBRXBQ/MMEiIl81glTCXhkAHor9mNUP3bIeNpAQqwRnEAegNKICwW4A4FJL20Ugwb9XDFKgEPsMMZ7ShYURWpCCORAD4cYAYQKofTzAUf5mJQHZID1g5iSphnk5Gk+DDRNd/3IIMBbSWjExBEsvoXAGQXyeVqaBFlxo2mBChRDDz1cQIEAjMipURhc9FNiAUMAUccikmJqECGAEv9ETw+s9HPPof04h9EnXa4IxBCR4pjFP0L8kF2mBf0JBkE7hrhDJRL0gwVGePRhKoALvMhqcD8Q1AV2yBIkhBL+dEsQOGz2A4EyJklYkSHo1cAiDzvwgZ0VBT0hXLgE+eDPsuJy0IML+vBSYqIWgQDZnb/2s6FwB6HBbUJr8PuPOj2YscML0Q5ikQcK9MPAW21Eu2dqQRzkb2rmCmQFpf/ga1AJ6bLjTFgWhcFoDQCegUA/2EWB0JmotfzPE1AMm9ATAvdzjCeWuSuRAX70E4lJ4TDQBHZGV3qpaUYH4Q8aBYX7Az49JBLCLwz0k+VEgfh35w6YUJCkcF0kZOxpaxD/JLY/yGbhzxMD/cDdBUC8EJquE+lgUokMvNEPcPsmJMTXKQ8ksT9CC7R33v/8IEjGDEzycxkVOW61yJJTHpzFBIFxWuYCoUbp31CkGYQIpDdwekUPmHR15JNjt9C4ptH+D2qZovaE4P70/jtFgZh0BevFQ7zQyi0L4Tyx2JFOzPQSOTCHSW9FXoDrqCnREBhByPzPyqa5T39qpKNCfkRLcBlBC6xjgIGCo7yH3M8fWZCdcEIEBFSEBmESWYIfGMADb5hkGFoTTgEHEgQlKM0gB+wC0YKTNlI0oG1v458fdgABXZjEHhEYg3C69gPd+SNpB1HgjMgVnFT0wAgHmART//YjETwwigYreEsAokWm0wBMIN8Smr5uKL/CpYaHw2lEP3YRC5NUxAFx6EcNGAAgL0AKEa8jCA+tsDd/bLCN8RGEAgqACWOYiCJM2IN/IGMqHlAgRqmp1IxgdZqujTA+E5ADEILxsyBVJAx++EY17tQPF8kQNZ0TyBT9oYQDfvAffzvQBIwggVMwxTYW6UcHAHCF60kAWLRADSHUyDyU0RJBGChAOahhErxMhAszyEA/VsQAa6DgC5sj20Cgd5pDmmaW4OPQB3KQjgj0wwkYecdJRoGtemgBBEFYA8xCl5qvnUYJafoWgv5QgAH0wjIppIgpKLAB65kqAHn4gC//sf+5+AgtlPBZRB1CkAJb3PEiqpCENphSAAAh4BVXwKa4WhWfJlCADgOwDAwyogYKSKJUXWLRK2jQDwj+Q50UFU4a+sGISpToAjHIiOMK4AIunSQHPLDm2wCa0tP8oR85IIIF+mEEA2iEADuYBTMIsEfILIAHLNBPNHuKGikESAAQsIwpNkICChzABntQA3o885cdIIEMOqSqP6zKABXQgSkaiKlG9HAcF+xBB2pAyQ6GEKbsqdUSdWBBJ97ajwvcgSNL6IcXGBAHHeggZCfZa1+b0ERJUcEO/YiAAAjrAlx0hFTt2MARHPtYlBTgqT+rgyUoiogx9AMHAuAEU1yQD4//OOAIjiiAL0irA0CY1gs8qEs/+HCyA1EBEU0QGScEsIDZkoAJHyEABYBQi0DwVg0gNUkEhsADCTBlDKTJDhWksNICUEICJlCBBCzDBRLARBXdiIcTmGBd0s6hqSxqA1faUCKT8KEJAA4wHzyzhWQQoQIL6O8FngsTaJhjH9hkgiF4q4M4jNUkDNAvXRDAAgbcwA0gdgMAkJEJIph4BWAxQhz0AF2YXANLA7kDhedgLdNG4Klc4YEJTMxjEz+iFY44iQb2YIiyzOMGCDCpB/QwYw1kNy4MYEAEtkBlKlPCMiYxwhHuGoa8AEIcskBdQe7wAArjNQ74hUuW+wAIx+pB/65lAQQ6skHEguDBAGZ27BwIQIA4HOHPgAYEAdRAWgM44DYeGIEXIhDPgjDhDgYoc54nrYMHGALOmgkDA04xjjovxAGgDjUelkDqUi8BDx64TUH04IItjEDVZckHPBggUViDhAkbEIYnpmVrkBjgBCngB697TZEpYAGVBFnCEbjgBhSYlNgRGQQRkIAXJlyiAIwIhZihPREsuKEfn+jyP8JwCcc5IReM43ZEsACBGfRBB5HWwTLIQQF0PFvdUeEGMhiwgwsQQAE2KAYpHInviTghBKswwQ1yAIwQAGAE+yy4Q6rQii2sAgBEeEYsnBBxiU8cDk74giLO8Q2pedwnUwgw+clXnpeAAAA7",
    },
    idb: {
        name: "ItemDB",
        url: "https://itemdb.com.br/item/%s",
        img: "https://images.neopets.com/themes/h5/basic/images/v3/quickstock-icon.svg",
    },
};

const searchLayoutStorageKey = "search-helper-layout";
// active icons are shown in this order; inactive icons are hidden
let searchLayout = { active: [], inactive: [] };

function normalizeSearchLayout(saved) {
    const known = Object.keys(linkmap);
    const seen = new Set();
    const keep = (list) =>
        (Array.isArray(list) ? list : []).filter((key) => {
            if (!known.includes(key) || seen.has(key)) {
                return false;
            }
            seen.add(key);
            return true;
        });
    const active = keep(saved?.active);
    const inactive = keep(saved?.inactive);
    // icons missing from the saved layout (e.g. added in an update) start out active
    known.filter((key) => !seen.has(key)).forEach((key) => active.push(key));
    return { active, inactive };
}

try {
    searchLayout = normalizeSearchLayout(
        JSON.parse(localStorage.getItem(searchLayoutStorageKey)),
    );
} catch (_) {
    /* Storage may be unavailable or corrupt; fall back to the default layout. */
    searchLayout = normalizeSearchLayout(null);
}

// user has premium toolbar
let premium = false;
if (isBeta) {
    premium = $("[class^='navsub-ssw-icon']").exists();
} else {
    premium = $("#sswmenu .imgmenu").exists();
}

function escapeSearchAttribute(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("'", "&#39;")
        .replaceAll('"', "&quot;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

function combiner(item, url, image, type) {
    url = url.replace("%s", () => item);
    type =
        type || Object.keys(linkmap).find((key) => linkmap[key].img === image);
    const label = linkmap[type]?.name || "Search item";
    return `<a tabindex='-1' target='_blank' data-search-type='${type}' title='${label}' href='${escapeSearchAttribute(url)}'><img src='${image}' class='searchimg'></a>`;
}

function sswlink(item) {
    return `<a tabindex='-1' href='#' class='ssw-helper' data-search-type='ssw' title='${linkmap.ssw.name}' data-item='${escapeSearchAttribute(item)}'><img src='${linkmap.ssw.img}' class='searchimg'></a>`;
}

function sswlimited(item) {
    return (
        /Nerkmid($|.X+$)/.test(item) ||
        item.endsWith("Paint Brush") ||
        item.endsWith("Transmogrification Potion") ||
        /Laboratory Map(?: [1-9])?$/.test(item)
    );
}

function inPath(prefix) {
    return searchHelperPageURL.pathname.startsWith(prefix);
}

function cleanItem(item) {
    return item
        .replaceAll("%", "%25")
        .replaceAll("'", "%27")
        .replaceAll('"', "%22")
        .replaceAll("!", "%21")
        .replaceAll("#", "%23")
        .replaceAll("&", "%26")
        .replaceAll("(", "%28")
        .replaceAll(")", "%29")
        .replaceAll("*", "%2A")
        .replaceAll("+", "%2B")
        .replaceAll(",", "%2C")
        .replaceAll("/", "%2F")
        .replaceAll(":", "%3A")
        .replaceAll("?", "%3F")
        .replaceAll(" ", "+");
}

function slugfy(itemName) {
    // for itemdb.com.br
    return itemName
        .toString()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "")
        .replace(/--+/g, "-");
}

// overall linker thing
function makelinks(item, extras) {
    // extras is an object that can only have boolean of 'cash' and 'wearable' (for now) | and a string/int number 'itemid' (only needed for wearable being true)
    const links = {}; // html by search type, joined in the user's order below

    item = $.trim(item);
    if (typeof extras === "undefined") {
        extras = { cash: false, wearable: false, tradeable: true };
    }

    if (typeof extras.tradeable === "undefined") {
        extras.tradeable = true;
    }

    const sswurl = sswlink(item);
    const name = cleanItem(item);

    if (extras.cash === false && extras.tradeable === true) {
        if (!isFaerieQuestPage) {
            // doesn't show either SW if you're on a quest
            // SSW
            if (premium) {
                links.ssw = sswurl;
            }

            // Regular SW
            links.sw = combiner(name, linkmap.sw.url, linkmap.sw.img);
        }

        // TP
        links.tp = combiner(name, linkmap.tp.url, linkmap.tp.img);

        // Auctions
        links.au = combiner(name, linkmap.au.url, linkmap.au.img);
    }

    // SDB
    if (inPath("/safetydeposit.phtml") === false) {
        links.sdb = combiner(name, linkmap.sdb.url, linkmap.sdb.img);
    }

    // Closet
    if (extras.wearable && inPath("/closet.phtml") === false) {
        links.closet = combiner(name, linkmap.closet.url, linkmap.closet.img);
    }

    // DTI
    if (extras.wearable) {
        let link = "https://impress.openneo.net/items?q=%s";
        if (extras.itemid !== -1 && typeof extras.itemid != "undefined") {
            link = `https://impress.openneo.net/items/${extras.itemid}`;
        }
        links.dti = combiner(name, link, linkmap.dti.img);
    }

    // JN items
    links.jni = combiner(name, linkmap.jni.url, linkmap.jni.img);

    // itemdb.com.br
    links.idb = combiner(slugfy(item), linkmap.idb.url, linkmap.idb.img);

    // Battlepedia
    if (inPath("/dome/") || extras.cash === false) {
        links.battlepedia = combiner(
            name,
            linkmap.battlepedia.url,
            linkmap.battlepedia.img,
        );
    }

    // Changed quests to use div, because p makes the text spill out of RE box
    const element =
        isFaerieQuestPage || inPath("/quickstock.phtml") ? "div" : "p";
    const helper = $(
        `<${element} class='search-helper'>${searchLayoutOrder()
            .map((key) => links[key] || "")
            .join("")}</${element}>`,
    ).attr("data-item-name", item);

    return helper;
}

function searchLayoutOrder() {
    return [...searchLayout.active, ...searchLayout.inactive];
}

function applySearchLayout() {
    let style = document.getElementById("search-helper-icon-visibility");
    if (!style) {
        style = document.createElement("style");
        style.id = "search-helper-icon-visibility";
        document.head.append(style);
    }
    style.textContent = searchLayout.inactive
        // doubled class beats the page-specific "a { display: inline-block !important }" rules
        .map(
            (key) =>
                `.search-helper.search-helper > a[data-search-type='${key}'] { display: none !important; }`,
        )
        .join("\n");

    // re-sort helpers that were built before the layout changed
    const order = searchLayoutOrder();
    $(".search-helper").each(function () {
        const helper = $(this);
        order.forEach((key) => {
            helper.children(`a[data-search-type='${key}']`).appendTo(helper);
        });
    });
}

function saveSearchLayout() {
    try {
        localStorage.setItem(
            searchLayoutStorageKey,
            JSON.stringify(searchLayout),
        );
    } catch (_) {
        /* Changes still apply for this page when storage is blocked. */
    }
}

applySearchLayout();

function addSearchSettingsMenu() {
    const settingsSection = $("#profileSettings");
    if (!settingsSection.exists() || $("#search-helper-menu").exists()) {
        return;
    }

    const backdrop = $("<div id='search-helper-backdrop'></div>");
    const popup =
        $(`<div class='togglePopup__2020 movePopup__2020' id='search-helper-popup'>
        <div class='popup-header__2020'>
            <button type='button' class='popup-exit button-default__2020 button-red__2020'><div class='popup-exit-icon'></div></button>
            <h3>Search Helper Icons</h3>
            <div class='popup-header-pattern__2020'></div>
        </div>
        <div class='popup-body__2020'>
            <p class='sh-hint'>Drag to reorder or move between docks. Click an icon to move it.</p>
            <h4>Active</h4>
            <div class='sh-dock' data-dock='active' data-empty='🤨 Drop icons here to show them'></div>
            <h4>Inactive</h4>
            <div class='sh-dock' data-dock='inactive' data-empty='Drop icons here to hide them'></div>
            <button type='button' class='sh-reset'>Reset to default</button>
        </div>
        <div class='popup-footer__2020 popup-grid3__2020'>
            <div></div>
            <button type='button' class='button-default__2020 button-red__2020'>Close</button>
            <div class='popup-footer-pattern__2020'></div>
        </div>
    </div>`);
    const docks = popup.find(".sh-dock");

    const tileFor = (key) =>
        $(
            "<div class='sh-tile' draggable='true' tabindex='0' role='button'></div>",
        )
            .attr({ "data-key": key, title: linkmap[key].name })
            .append(
                $("<img>").attr("src", linkmap[key].img),
                $("<span></span>").text(linkmap[key].name),
            );

    const render = () => {
        docks.each(function () {
            const dock = $(this);
            dock.empty();
            searchLayout[dock.data("dock")].forEach((key) =>
                dock.append(tileFor(key)),
            );
        });
    };

    // the DOM is the source of truth once the user rearranges something
    const commit = () => {
        docks.each(function () {
            const dock = $(this);
            searchLayout[dock.data("dock")] = dock
                .children(".sh-tile")
                .map(function () {
                    return $(this).attr("data-key");
                })
                .get();
        });
        saveSearchLayout();
        applySearchLayout();
    };

    let dragging = null;
    popup.on("dragstart", ".sh-tile", function (event) {
        dragging = this;
        event.originalEvent.dataTransfer.effectAllowed = "move";
        event.originalEvent.dataTransfer.setData(
            "text/plain",
            $(this).attr("data-key"),
        );
        $(this).addClass("dragging");
    });
    popup.on("dragend", ".sh-tile", function () {
        $(this).removeClass("dragging");
        docks.removeClass("over");
        dragging = null;
    });
    docks.on("dragover", function (event) {
        if (!dragging) {
            return;
        }
        event.preventDefault();
        $(this).addClass("over");
        const { clientX, clientY } = event.originalEvent;
        const before = $(this)
            .children(".sh-tile")
            .not(dragging)
            .toArray()
            .find((tile) => {
                const rect = tile.getBoundingClientRect();
                return (
                    clientY < rect.bottom &&
                    clientX < rect.left + rect.width / 2
                );
            });
        if (before) {
            $(dragging).insertBefore(before);
        } else {
            $(dragging).appendTo(this);
        }
    });
    docks.on("dragleave", function (event) {
        if (!this.contains(event.originalEvent.relatedTarget)) {
            $(this).removeClass("over");
        }
    });
    docks.on("drop", function (event) {
        event.preventDefault();
        $(this).removeClass("over");
        commit();
    });

    // click / keyboard fallback: move to the other dock
    popup.on("click keydown", ".sh-tile", function (event) {
        if (
            event.type === "keydown" &&
            event.key !== "Enter" &&
            event.key !== " "
        ) {
            return;
        }
        event.preventDefault();
        const target =
            $(this).parent().attr("data-dock") === "active"
                ? "inactive"
                : "active";
        $(this).appendTo(docks.filter(`[data-dock='${target}']`));
        commit();
    });

    popup.find(".sh-reset").on("click", () => {
        searchLayout = normalizeSearchLayout(null);
        saveSearchLayout();
        applySearchLayout();
        render();
    });

    render();

    const setOpen = (open) => {
        popup.toggleClass("open", open);
        backdrop.toggleClass("open", open);
    };
    popup
        .find(".popup-exit, .popup-footer__2020 button")
        .on("click", () => setOpen(false));
    backdrop.on("click", () => setOpen(false));
    $(document).on("keydown", (event) => {
        if (event.key === "Escape") {
            setOpen(false);
        }
    });
    $("body").append(backdrop, popup);

    const menuItem =
        $(`<a href='#' id='search-helper-menu'><li class='profile-linkflex'>
        <div class='profile-dropdown-link-icon' style="background-image: url('${linkmap.ssw.img}'); background-size: contain; background-repeat: no-repeat;"></div>
        <h3>Search Helper</h3>
    </li></a>`);
    menuItem.on("click", (event) => {
        event.preventDefault();
        setOpen(true);
    });
    settingsSection.after(menuItem);
}

if (isBeta) {
    addSearchSettingsMenu();
    $(addSearchSettingsMenu);
}

jQuery.fn.justtext = function () {
    return $(this).clone().children().remove().end().text();
};

if (inPath("/gallery/")) {
    $("img.itemimg[src*='/items/']").each(function () {
        const $name = $(this).siblings("b.textcolor").first();
        if ($name.length && !$name.next(".search-helper").length) {
            const $links = makelinks($name.text());
            isolateItemLinks($links);
            $name.after($links);
        }
    });
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////
// I don't really approve of doing the code this way, but in an effort to save as few headaches as possible
// for the countless people who may use this, it's easier to just put beta & non-beta into one file.
// As pages are converted, they will be removed from the non-beta half of the following if-statement, as TNT
// mentioned in their end-of-flash update that beta pages will be the default when those pages are done.
// That said, the point of no return starts here. May Sloth have mercy on us.
// The Trading Post renders cards and detail overlays after the initial page load.
if (inPath("/island/tradingpost.phtml")) {
    function addTradingPostLinks() {
        const tradingPostRoot = document.getElementById("app");
        if (!tradingPostRoot) return;
        const $names = $(tradingPostRoot).find(
            ".item-name-text, .tp-grid-item-name",
        );
        $(tradingPostRoot)
            .find("img[src*='/items/']")
            .each(function () {
                $names.push(...$(this).parent().siblings("p").get());
            });
        $names.each(function () {
            const $name = $(this);
            const itemname = $name.text().trim();
            const $existing = $name.next(".tp-search-helper");
            if (!itemname) {
                $existing.remove();
            } else if ($existing.attr("data-item-name") !== itemname) {
                $existing.remove();
                const $links = makelinks(itemname, {
                    cash: false,
                    wearable: /\(wearable\)/i.test(
                        $name.siblings(".tp-grid-item-subname").text(),
                    ),
                }).addClass("tp-search-helper");
                isolateItemLinks($links);
                $name.after($links);
                $name.closest(".bg-white").addClass("tp-search-items");
            }
        });
    }
    const watchOptions = {
        childList: true,
        subtree: true,
        characterData: true,
    };
    const tradingPostObserver = new MutationObserver(function () {
        tradingPostObserver.disconnect();
        addTradingPostLinks();
        tradingPostObserver.observe(document.documentElement, watchOptions);
    });
    addTradingPostLinks();
    tradingPostObserver.observe(document.documentElement, watchOptions);
}

function isolateItemLinks($links) {
    $links.find("a").each(function () {
        const el = this;
        const isSsw = el.classList.contains("ssw-helper");
        ["click", "mousedown", "pointerdown"].forEach((type) => {
            el.addEventListener(type, (e) => {
                e.stopPropagation();
                if (isSsw && type === "click") {
                    e.preventDefault();
                    // sswopen is hoisted out of its if/else branch (see below)
                    // eslint-disable-next-line no-undef
                    sswopen(el.getAttribute("data-item"));
                }
            });
        });
    });
}

function appendItemLinks($host, itemname, extras) {
    const $links = makelinks(itemname, extras);
    isolateItemLinks($links);
    $host.append($links);
}

if (isBeta) {
    /*
     Adds the search icons under things in:
     Auction House and Genie
     Money Tree Donations
     Main Shops
     User Shop Fronts
     Inventory
     Kitchen Quest
     Snow Faerie Quests
     Esophagor Quests
     Edna Quests
     Puddle Quests
     Faerie Quest Page
     Illusen/Jhudora
     Hospital
     Quest Log Daily Rewards
     Tea Time With Tavi
     Igloo Garage Sale
     General Store
     Quickstock
     Safety Deposit Box
     Closet
     Battledome Equipment
     Battledome Rewards
     Your Shop
     Your Shop's Sales History
     NC Mall
    */

    // Modern auction listings, Genie results, and lot details share these item nodes.
    if (inPath("/auctions.phtml") || inPath("/genie.phtml")) {
        function addAuctionLinks() {
            const $names = $(".ah2_itemname");
            $(".ah2_row").each(function () {
                $names.push(
                    ...$(this)
                        .children("td")
                        .eq(2)
                        .children("a[href*='auction_id=']")
                        .get(),
                );
            });
            $names.each(function () {
                const $name = $(this);
                const itemname = $name.text().trim();
                const $existing = $name.next(".auction-search-helper");
                if (!itemname) {
                    $existing.remove();
                } else if ($existing.attr("data-item-name") !== itemname) {
                    $existing.remove();
                    const $links = makelinks(itemname).addClass(
                        "auction-search-helper",
                    );
                    isolateItemLinks($links);
                    $name.after($links);
                }
            });
        }
        const auctionWatchOptions = {
            childList: true,
            subtree: true,
            characterData: true,
        };
        const auctionObserver = new MutationObserver(function () {
            auctionObserver.disconnect();
            addAuctionLinks();
            auctionObserver.observe(
                document.documentElement,
                auctionWatchOptions,
            );
        });
        addAuctionLinks();
        auctionObserver.observe(document.documentElement, auctionWatchOptions);
    }

    // Keep search icons outside the links that claim donated items.
    if (inPath("/donations.phtml")) {
        $(".moneytree-grid > .donated").each(function () {
            const $card = $(this);
            const $claim = $card
                .children("a[href*='takedonation_new.phtml']")
                .first();
            const itemname = ($claim.attr("data-name") || "").trim();
            if (
                itemname &&
                ($claim.attr("data-img") || "").includes("/items/") &&
                !$card.children(".search-helper").length
            ) {
                appendItemLinks($card, itemname, {
                    cash: $claim.children(".item-img").hasClass("nc"),
                });
                $card
                    .children(".search-helper")
                    .addClass("donation-search-helper");
            }
        });
    }

    // Common functions go here
    function hasSearchHelper(element) {
        // this will be used in ajaxSuccess handlers, as to not flood the page after hot-reloads
        return $(element).parent().find(".search-helper").length !== 0;
    }

    function genericQuest() {
        // so far, we know this works on:
        // Kitchen Quests
        // Snow Faerie Quests

        // re-rolls swap the item name in place, so refresh helpers whose item changed
        function addOrRefresh(element) {
            const name = $(element).text().trim();
            const $existing = $(element).siblings(".search-helper");
            if ($existing.attr("data-item-name") === name) {
                return;
            }
            $existing.remove();
            $(element).after(makelinks(name));
        }

        // due to inconsistencies in the page, we will attempt to do two different kinds of search helper adds
        $(".item-img + .item-name")
            .find("b")
            .each(function (index, element) {
                addOrRefresh(element);
            });

        $("img[src*='/items/'] + br + p > b").each(function (index, element) {
            addOrRefresh(element);
        });

        // Snow Faerie special case?
        $(".sf-slot-name").each(function (index, element) {
            addOrRefresh(element);
        });

        // name paragraph directly after an .item-img wrapper, with or without an item-name class
        $(".item-img + p > b").each(function (index, element) {
            addOrRefresh(element);
        });

        // img followed directly by p.item-name, no br
        $("img[src*='/items/'] + p.item-name > b").each(
            function (index, element) {
                addOrRefresh(element);
            },
        );
    }

    // Main Shops
    if (
        inPath("/objects.phtml") ||
        searchHelperPageURL.searchParams.get("type") === "shop"
    ) {
        const shopId = searchHelperPageURL.searchParams.get("obj_type");
        $(".item-img + .item-name").each(function (index, element) {
            $(element).after(
                makelinks($(element).text(), {
                    cash: false,
                    wearable: WEARABLE_SHOP_IDS.includes(shopId),
                }),
            );
        });
    }

    // User Shop Fronts
    if (inPath("/browseshop.phtml")) {
        // The Shop Wizard's featured item sits outside the regular grid region.
        const shopRegion = document.querySelector(".bsp-page");
        if (shopRegion) {
            function addUserShopLinks() {
                $(shopRegion)
                    .find(".bsp-grid > .bsp-item")
                    .each(function () {
                        const $item = $(this);
                        const itemname = $item
                            .find(".bsp-item__buy .bsp-item__name")
                            .first()
                            .text()
                            .trim();
                        if (
                            itemname &&
                            $item
                                .children(".search-helper")
                                .attr("data-item-name") !== itemname
                        ) {
                            $item.children(".search-helper").remove();
                            // Keep search links outside the purchase button.
                            appendItemLinks($item, itemname);
                        }
                    });
            }

            let userShopT = 0;
            new MutationObserver(function () {
                clearTimeout(userShopT);
                userShopT = setTimeout(addUserShopLinks, 50);
            }).observe(shopRegion, {
                childList: true,
                subtree: true,
                characterData: true,
            });
            addUserShopLinks();
        }
    }

    // Inventory
    if (inPath("/inventory.phtml")) {
        // the inventory system is more flexible than it used to be, so we have to do this a little differently
        function addInventoryLinks() {
            $(".item-img + .item-name").each(function (index, element) {
                // this will add more and more if you do things like SSW searching, so check first
                if (
                    $(element).next(".search-helper").attr("data-item-name") !==
                    $(element).text().trim()
                ) {
                    $(element).next(".search-helper").remove();
                    let extras = {
                        cash:
                            ($(element)
                                .siblings(".item-img")
                                .attr("data-itemset") ||
                                document.getElementById("invDisplay")?.dataset
                                    .type) === "nc",
                        wearable:
                            $(element).parent().find(":contains('wearable')")
                                .length > 0,
                        tradeable:
                            $(element).parent().find(":contains('(no trade)')")
                                .length === 0,
                        itemid: -1,
                    };
                    $(element).after(makelinks($(element).text(), extras));
                }
            });
        }
        addInventoryLinks();
        $(document).ajaxSuccess(addInventoryLinks);
        let inventoryT = 0;
        new MutationObserver(function () {
            clearTimeout(inventoryT);
            inventoryT = setTimeout(addInventoryLinks, 50);
        }).observe(document.getElementById("invDisplay") || document.body, {
            childList: true,
            subtree: true,
            characterData: true,
        });
    }

    // Kitchen Quest
    if (inPath("/island/kitchen")) {
        genericQuest();
        $(document).ajaxSuccess(genericQuest);
    }

    // Snow Faerie
    if (inPath("/winter/snowfaerie")) {
        genericQuest();
        $(document).ajaxSuccess(genericQuest);
        $(document).on("click", ".sf-item-reroll, #sf-reroll-all", genericQuest);
    }

    // Esophagor
    if (inPath("/halloween/esophagor")) {
        genericQuest();
        $(document).ajaxSuccess(genericQuest);
    }

    // Edna
    if (inPath("/halloween/witchtower")) {
        genericQuest();
        $(document).ajaxSuccess(genericQuest);
    }

    // Puddle Quests
    if (inPath("/pool/puddle_quests.phtml")) {
        function addPuddleQuestLinks() {
            $(".pppq-item-name").each(function (index, element) {
                if (!hasSearchHelper(element)) {
                    $(element).after(makelinks($(element).text()));
                }
            });
        }

        let puddleT = 0;
        new MutationObserver(function () {
            clearTimeout(puddleT);
            puddleT = setTimeout(addPuddleQuestLinks, 50);
        }).observe(document.documentElement, {
            childList: true,
            subtree: true,
        });
        addPuddleQuestLinks();
    }

    // Faerie Quests
    if (isFaerieQuestPage) {
        function addFaerieQuestLinks() {
            $(".fq-item-name").each(function (index, element) {
                if (!hasSearchHelper(element)) {
                    $(element).after(makelinks($(element).text()));
                }
            });
        }

        let faerieQuestT = 0;
        new MutationObserver(function () {
            clearTimeout(faerieQuestT);
            faerieQuestT = setTimeout(addFaerieQuestLinks, 50);
        }).observe(document.documentElement, {
            childList: true,
            subtree: true,
        });
        addFaerieQuestLinks();
    }

    // Illusen & Jhudora
    const $faerieImg = $(".faerie-img");
    if ($faerieImg.exists()) {
        const $question = $faerieImg
            .nextAll("p:contains('Where is my')")
            .first();
        const itemname = $question.children("b").first().text().trim();
        const $image = $question.nextAll("img[src*='/items/']").first();
        if (itemname && $image.length) {
            const $links = makelinks(itemname);
            isolateItemLinks($links);
            $image.after($links);
        }
    }

    // Shop Wiz Auto-Exact
    // TODO: tbh this shouldn't be in this userscript
    if (
        searchHelperPageURL.pathname === "/shops/wizard.phtml" &&
        searchHelperPageURL.searchParams.has("string")
    ) {
        $("#criteria").val("exact");
    }

    // Hospital
    if (inPath("/hospital.phtml")) {
        $(".nh-disease-cure > span > b").each(function (k, v) {
            $(v)
                .parent()
                .after(makelinks($(v).text()));
        });
    }

    // Quest Log Daily Rewards
    if (inPath("/questlog/")) {
        const questLogContent =
            document.getElementById("quest-log-app") ||
            document.getElementById("QuestLogContent");
        function addQuestLogLinks() {
            $(questLogContent || document)
                .find(
                    ".ql-reward > .ql-reward-label, .ql-bonus-reward > .ql-bonus-name",
                )
                .each(function () {
                    const $name = $(this);
                    const itemname = $name.text().trim();
                    const $existing = $name.siblings(".search-helper");
                    if (
                        !itemname ||
                        $name.closest(".ql-reward-np").length ||
                        /^[\d,]+\s+NP$/i.test(itemname)
                    ) {
                        $existing.remove();
                    } else if (
                        $existing.length !== 1 ||
                        $existing.attr("data-item-name") !== itemname
                    ) {
                        $existing.remove();
                        $name.after(makelinks(itemname));
                    }
                });
        }

        addQuestLogLinks();

        if (questLogContent) {
            const watchOptions = {
                childList: true,
                subtree: true,
                characterData: true,
            };
            const observer = new MutationObserver(function (mutations, obs) {
                // Ignore our own link changes while Vue and other scripts update rewards.
                obs.disconnect();
                addQuestLogLinks();
                obs.observe(questLogContent, watchOptions);
            });

            observer.observe(questLogContent, watchOptions);
        }
    }

    // Tea Time With Tavi
    if (inPath("/games/teatime/")) {
        function TaviQuest() {
            $(".ttwt-item > img[src*='/items/'] + span").each(
                function (index, element) {
                    const itemname = $(element).text().trim();
                    const $existing = $(element).siblings(".search-helper");
                    if (
                        itemname &&
                        $existing.attr("data-item-name") !== itemname
                    ) {
                        $existing.remove();
                        const $links = makelinks(itemname);
                        isolateItemLinks($links);
                        $(element).after($links);
                    }
                },
            );
        }
        const taviOptions = {
            childList: true,
            subtree: true,
            characterData: true,
        };
        const taviObserver = new MutationObserver(function (
            mutations,
            observer,
        ) {
            observer.disconnect();
            TaviQuest();
            observer.observe(document.documentElement, taviOptions);
        });
        TaviQuest();
        taviObserver.observe(document.documentElement, taviOptions);
    }

    // Igloo Garage Sale
    if (inPath("/winter/igloo.phtml")) {
        $(".igs-item b").each(function (index, element) {
            $(element).after(makelinks($(element).text()));
        });
    }

    // General Store
    if (inPath("/generalstore.phtml")) {
        $(".item-title").each(function (index, element) {
            const links = makelinks($(element).text());
            links.css({ "margin-top": "-10px" });
            $(element).after(links);
        });
    }

    // Quickstock
    if (inPath("/quickstock.phtml")) {
        function addQuickstockLinks() {
            const $qsTable = $("table.quickstock-table");
            if (!$qsTable.length) {
                return;
            }
            $qsTable.find("tbody tr").each(function (index, row) {
                const $row = $(row);
                if ($row.find('input[type="radio"][name="checkall"]').length) {
                    return;
                }
                const cells = $row.find("td");
                const cell = cells.first();

                const itemCell = cell.clone();
                itemCell.find(".qs-count-badge").remove();
                const itemname = itemCell.text().trim();
                if (itemname && cell.find(".search-helper").length === 0) {
                    const isNeoCash = cell.find(".qs-cash-marker").length !== 0;
                    const hasClosetOption =
                        $row.find("input[type='radio'][value='closet']")
                            .length !== 0;
                    const extras = {
                        cash: isNeoCash,
                        wearable: hasClosetOption,
                    };
                    cell.css({
                        display: "flex",
                        flexFlow: "row wrap",
                        gap: "4px 6px",
                    }).append(
                        makelinks(itemname, extras).addClass(
                            "qs-search-helper",
                        ),
                    );
                }
            });
        }

        let qsT = 0;
        new MutationObserver(function () {
            clearTimeout(qsT);
            qsT = setTimeout(addQuickstockLinks, 50);
        }).observe(document.documentElement, {
            childList: true,
            subtree: true,
        });
        addQuickstockLinks();
    }

    // Safety Deposit Box
    if (inPath("/safetydeposit.phtml")) {
        function addSDBLinks() {
            $("table.sdb-table tbody tr").each(function (index, row) {
                const $row = $(row);
                const $info = $row.find(".sdb-item-info").first();
                const itemname = $info.find(".sdb-item-name").text().trim();
                if (
                    !itemname ||
                    $info.children(".search-helper").attr("data-item-name") ===
                        itemname
                ) {
                    return;
                }
                $info.children(".search-helper").remove();
                const infoText = $info.text();
                const chkId = $row
                    .find(".sdb-col-select .sdb-item-checkbox")
                    .attr("id");
                appendItemLinks($info, itemname, {
                    cash: /Type:\s*Neocash/i.test(infoText),
                    wearable: $row.find(
                        "select.sdb-action-select option[value='closet']",
                    ).length,
                    tradeable: !infoText.includes("(no trade)"),
                    itemid: chkId?.match(/\d+$/)?.[0] ?? -1,
                });
            });

            $(".sdb-grid .sdb-grid-item").each(function (index, item) {
                const $item = $(item);
                const $content = $item.find(".sdb-grid-item-content").first();
                const itemname = $content
                    .find(".sdb-grid-item-name")
                    .text()
                    .trim();
                if (
                    !itemname ||
                    $content
                        .children(".search-helper")
                        .attr("data-item-name") === itemname
                ) {
                    return;
                }
                $content.children(".search-helper").remove();
                const category = $content
                    .find(".sdb-grid-item-category")
                    .text()
                    .trim();
                const contentText = $content.text();
                appendItemLinks($content, itemname, {
                    cash: category === "Neocash",
                    wearable: WEARABLE_CATEGORIES.includes(category),
                    tradeable: !contentText.includes("(no trade)"),
                    itemid: -1,
                });
            });
        }

        let sdbT = 0;
        new MutationObserver(function () {
            clearTimeout(sdbT);
            sdbT = setTimeout(addSDBLinks, 50);
        }).observe(document.documentElement, {
            childList: true,
            subtree: true,
            characterData: true,
        });
        addSDBLinks();
    }

    // Closet
    if (inPath("/closet.phtml")) {
        function addClosetLinks() {
            $(".closet-list .closet-list-row").each(function (index, row) {
                const $row = $(row);
                if ($row.find(".search-helper").length) {
                    return;
                }
                const $name = $row.find(".closet-list-item-name");
                const itemname = $name.text().trim();
                if (!itemname) {
                    return;
                }
                appendItemLinks($name.parent(), itemname, {
                    cash: /102,\s*102,\s*102/.test($name.attr("style") || ""),
                    wearable: true,
                    tradeable: !$row.text().includes("(no trade)"),
                    itemid: -1,
                });
            });

            $(".closet-grid .closet-grid-item").each(function (index, item) {
                const $item = $(item);
                if ($item.find(".search-helper").length) {
                    return;
                }
                const $content = $item
                    .find(".closet-grid-item-content")
                    .first();
                const itemname = $content
                    .find(".closet-item-name")
                    .text()
                    .trim();
                if (!itemname) {
                    return;
                }
                const category = $content
                    .find(".closet-item-category")
                    .text()
                    .trim();
                appendItemLinks($content, itemname, {
                    cash: category === "Neocash",
                    wearable: true,
                    tradeable: !$content.text().includes("(no trade)"),
                    itemid: -1,
                });
            });
        }

        let closetT = 0;
        new MutationObserver(function () {
            clearTimeout(closetT);
            closetT = setTimeout(addClosetLinks, 50);
        }).observe(document.documentElement, {
            childList: true,
            subtree: true,
        });
        addClosetLinks();
    }

    // Battledome Beta
    if (inPath("/dome/neopets.phtml")) {
        $(".equipFrame").each(function (index, element) {
            const itemname = $(element).text().trim();
            if (itemname) {
                // ignore if empty slot
                $(makelinks(itemname)).appendTo($(element));
            }
        });
        $(".equipTable").css({ "overflow-y": "scroll" });
    }

    // Battledome Rewards (popup is created and filled in after a battle)
    if (inPath("/dome/arena.phtml")) {
        function addBattledomeRewardLinks() {
            $("#bd_rewardsloot td").each(function (index, element) {
                const $cell = $(element);
                const itemname = $cell.find(".prizname").first().text().trim();
                const $existing = $cell.children(".search-helper");
                if (!itemname || /^[\d,]+\s+Neopoints?$/i.test(itemname)) {
                    $existing.remove();
                } else if (
                    $existing.length !== 1 ||
                    $existing.attr("data-item-name") !== itemname
                ) {
                    $existing.remove();
                    $cell.append(makelinks(itemname));
                }
            });
        }

        let bdRewardsT = 0;
        new MutationObserver(function () {
            clearTimeout(bdRewardsT);
            bdRewardsT = setTimeout(addBattledomeRewardLinks, 50);
        }).observe(document.documentElement, {
            childList: true,
            subtree: true,
        });
        addBattledomeRewardLinks();
    }

    // Your Shop
    if (
        searchHelperPageURL.searchParams.get("type") === "your" ||
        inPath("/market_your.phtml")
    ) {
        $(".market-your-item__name").each(function (index, element) {
            appendItemLinks($(element).parent(), $(element).text());
        });
    }

    // Your Shop's Sales History
    if (
        searchHelperPageURL.pathname === "/market.phtml" &&
        searchHelperPageURL.searchParams.get("type") === "sales"
    ) {
        $(".mkt-page table tr").each(function (index, element) {
            const cell = $(element).find("td").eq(1);
            if (cell.attr("bgcolor") === "#ffffcc") {
                appendItemLinks(cell, cell.text());
            }
        });
    }

    // NC Mall
    if (searchHelperPageURL.host === "ncmall.neopets.com") {
        function addMallLinks() {
            $(".item-name, .item-name-homepage").each(function () {
                const $row = $(this).parent();
                const itemname = $(this).text().trim();
                if (
                    itemname &&
                    $row.siblings(".search-helper").attr("data-item-name") !==
                        itemname
                ) {
                    $row.after(
                        makelinks(itemname, {
                            cash: true,
                            wearable:
                                $(this)
                                    .closest(".item")
                                    .find(".link-tryon, .link-tryon-homepage")
                                    .length > 0,
                            tradeable: false,
                        }),
                    );
                }
            });
        }

        let mallT = 0;
        new MutationObserver(function () {
            clearTimeout(mallT);
            mallT = setTimeout(addMallLinks, 50);
        }).observe(document.documentElement, {
            childList: true,
            subtree: true,
        });
        addMallLinks();
    }

    // Hoisted out of this if/else branch to the enclosing scope at runtime
    // (sloppy-mode function hoisting), so it's reachable from the other branch
    // and from the click handler below.
    // eslint-disable-next-line no-unused-vars
    function sswopen(item) {
        $(".premium-widget__2024").hide(); // hide all open widgets
        toggleWidget__2020("ssw");

        $("#ssw-criteria").val("exact");
        $("#price-limited").prop("checked", sswlimited(item));
        $("#searchstr").val(item);
        $("#ssw-button-new-search")[0].click();
    }
} else {
    /*
     Adds the search icons under things in:
     Redeeming Cash
     Your Shop Price Page
     Coincidence
     MI Training
     Secret Training
     KI Training
     Employment Agency
     Kadoatery
     Hidden Tower
     Gallery Rankings
     Thrift Shoppe
     Ninja Weaponry purchase list
     Almost Abandoned Attic
    */

    // Thrift Shoppe
    if (inPath("/thriftshoppe/index.phtml")) {
        $("a[href^='javascript:take_donation(']").each(function () {
            const $claim = $(this);
            const $cell = $claim.closest("td");
            const itemname = $claim.children("div").eq(1).text().trim();
            if (itemname && !$cell.children(".search-helper").length) {
                appendItemLinks($cell, itemname, {
                    cash: false,
                    wearable: true,
                });
                $cell
                    .children(".search-helper")
                    .addClass("donation-search-helper");
            }
        });
    }

    // Almost Abandoned Attic
    if (inPath("/halloween/garage.phtml")) {
        $("#items > li[oii]").each(function () {
            const $item = $(this);
            const itemname = $item.attr("oname")?.trim();
            if (itemname && !$item.children(".search-helper").length) {
                $item.addClass("attic-search-item");
                appendItemLinks($item, itemname);
            }
        });
    }

    // Redeeming Cash
    if (inPath("/process_cash_object.phtml")) {
        let extras = { cash: true, wearable: true };
        $("img[src*='/items/']")
            .parent()
            .find("b")
            .each(function (k, v) {
                $(v)
                    .before("<br>")
                    .after(makelinks($(v).text(), extras));
            });
    }

    // Coincidence
    if (inPath("/space/coincidence.phtml")) {
        $("img[src*='/items/']").each(function (k, v) {
            let nametd = $(v).parent();
            nametd.find("b").eq(0).after(makelinks(nametd.justtext()));
        });
    }

    // MI Training
    if (
        searchHelperPageURL.pathname === "/island/training.phtml" &&
        searchHelperPageURL.searchParams.get("type") === "status"
    ) {
        $("img[src*='/items/']").each(function (k, v) {
            $(v).after(makelinks($(v).prev().text()));
        });
    }

    // Secret Training
    if (
        searchHelperPageURL.pathname === "/island/fight_training.phtml" &&
        searchHelperPageURL.searchParams.get("type") === "status"
    ) {
        $("img[src*='/items/']").each(function (k, v) {
            $(v).after(makelinks($(v).prev().text()));
        });
    }

    // Ninja Weaponry purchase list
    if (
        searchHelperPageURL.pathname === "/island/fight_training.phtml" &&
        searchHelperPageURL.searchParams.get("type") === "purchase"
    ) {
        $("a[href*='process_fight_training.phtml'][href*='type=buy']").each(
            function () {
                const $cell = $(this).closest("td");
                const itemname = $cell.children("b").first().text().trim();
                if (itemname && !$cell.children(".search-helper").length) {
                    appendItemLinks($cell, itemname);
                }
            },
        );
    }

    // KI Training
    if (
        searchHelperPageURL.pathname === "/pirates/academy.phtml" &&
        searchHelperPageURL.searchParams.get("type") === "status"
    ) {
        $("img[src*='/items/']").each(function (k, v) {
            let nametd = $(v).parent();
            let itemname = nametd.parent().find("td > b").eq(0).text();
            nametd.parent().find("td > b").eq(0).after(makelinks(itemname));
        });
    }

    // employment agency
    if (inPath("/faerieland/employ/employment.phtml")) {
        if (searchHelperPageURL.searchParams.get("type") === "jobs") {
            $("b:contains('Find')").each(function (k, v) {
                let itemname = $(v)
                    .parent()
                    .clone()
                    .find("b")
                    .remove()
                    .end()
                    .html()
                    .split("<br>")[0];
                $($(v)[0].nextSibling).after(makelinks(itemname));
            });
        }
        if (searchHelperPageURL.searchParams.has("job_id")) {
            $("b:contains('Find')")
                .eq(0)
                .after(makelinks($("b:contains('Find')").eq(0).justtext()));
        }
    }

    // Kadoatery
    if (inPath("/games/kadoatery/")) {
        $("td:contains('You should give it'):not(:contains('Thanks,'))").each(
            function (k, v) {
                let itemname = $(v).find("strong").last();
                itemname.after(makelinks(itemname.text()));
            },
        );
    }

    // Hidden Tower
    if (inPath("/faerieland/hiddentower938.phtml")) {
        $(".content table")
            .find("b:not([style*='red;'])")
            .each(function (index, element) {
                $(element).after(makelinks($(element).text()));
            });
    }

    // Hoisted out of this if/else branch to the enclosing scope at runtime
    // (sloppy-mode function hoisting), so it's reachable from the other branch
    // and from the click handler below.
    // eslint-disable-next-line no-unused-vars
    function sswopen(item) {
        if ($(".sswdrop").hasClass("panel_hidden")) {
            $("#sswmenu .imgmenu").click();
        }

        if ($("#ssw-tabs-1").hasClass("ui-tabs-hide")) {
            $("#ssw-tabs").tabs("select", 0);
        }

        $("#price-limited").prop("checked", sswlimited(item));

        $("#ssw-criteria").val("exact");

        $("#searchstr").val(item);
        $("#searchstr").focus();
    }
}

$("body").on("click", "a.ssw-helper", function (event) {
    event.preventDefault();
    // sswopen is hoisted out of its if/else branch (see above)
    // eslint-disable-next-line no-undef
    sswopen($(this).attr("data-item"));
});
