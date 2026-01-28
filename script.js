const HERO_MAPPING = {
    "assets_uploaded/uploaded_image_0_1769011233475.png": "Wolverine",
    "assets_uploaded/uploaded_image_0_1769011249605.png": "The Thing",
    "assets_uploaded/uploaded_image_0_1769011267104.png": "Spider-Man",
    "assets_uploaded/uploaded_image_0_1769011303506.png": "Namor",
    "assets_uploaded/uploaded_image_0_1769011337834.png": "Magneto",
    "assets_uploaded/uploaded_image_0_1769011368980.png": "Iron Fist",
    "assets_uploaded/uploaded_image_0_1769011391498.png": "Hela",
    "assets_uploaded/uploaded_image_0_1769011405512.png": "Doctor Strange",
    "assets_uploaded/uploaded_image_0_1769011419011.png": "Black Widow",
    "assets_uploaded/uploaded_image_1_1769011233475.png": "Winter Soldier",
    "assets_uploaded/uploaded_image_1_1769011249605.png": "Punisher",
    "assets_uploaded/uploaded_image_1_1769011267104.png": "Scarlet Witch",
    "assets_uploaded/uploaded_image_1_1769011303506.png": "Mister Fantastic",
    "assets_uploaded/uploaded_image_1_1769011337834.png": "Magik",
    "assets_uploaded/uploaded_image_1_1769011368980.png": "Iron Man",
    "assets_uploaded/uploaded_image_1_1769011391498.png": "Groot",
    "assets_uploaded/uploaded_image_1_1769011405512.png": "Daredevil",
    "assets_uploaded/uploaded_image_1_1769011419011.png": "Adam Warlock",
    "assets_uploaded/uploaded_image_2_1769011233475.png": "Venom",
    "assets_uploaded/uploaded_image_2_1769011249605.png": "Storm",
    "assets_uploaded/uploaded_image_2_1769011267104.png": "Rocket Raccoon",
    "assets_uploaded/uploaded_image_2_1769011303506.png": "Peni Parker",
    "assets_uploaded/uploaded_image_2_1769011337834.png": "Luna Snow",
    "assets_uploaded/uploaded_image_2_1769011368980.png": "Invisible Woman",
    "assets_uploaded/uploaded_image_2_1769011391498.png": "Hawkeye",
    "assets_uploaded/uploaded_image_2_1769011405512.png": "Cloak & Dagger",
    "assets_uploaded/uploaded_image_2_1769011419011.png": "Black Panther",
    "assets_uploaded/uploaded_image_3_1769011233475.png": "Ultron",
    "assets_uploaded/uploaded_image_3_1769011249605.png": "Squirrel Girl",
    "assets_uploaded/uploaded_image_3_1769011267104.png": "Psylocke",
    "assets_uploaded/uploaded_image_3_1769011303506.png": "Moon Knight",
    "assets_uploaded/uploaded_image_3_1769011337834.png": "Loki",
    "assets_uploaded/uploaded_image_3_1769011368980.png": "Hulk",
    "assets_uploaded/uploaded_image_3_1769011391498.png": "Gambit",
    "assets_uploaded/uploaded_image_3_1769011405512.png": "Captain America",
    "assets_uploaded/uploaded_image_3_1769011419011.png": "Angela",
    "assets_uploaded/uploaded_image_4_1769011233475.png": "Thor",
    "assets_uploaded/uploaded_image_4_1769011249605.png": "Star-Lord",
    "assets_uploaded/uploaded_image_4_1769011267104.png": "Phoenix",
    "assets_uploaded/uploaded_image_4_1769011303506.png": "Mantis",
    "assets_uploaded/uploaded_image_4_1769011337834.png": "Jeff the Land Shark",
    "assets_uploaded/uploaded_image_4_1769011368980.png": "Winter Soldier",
    "assets_uploaded/uploaded_image_4_1769011391498.png": "Emma Frost",
    "assets_uploaded/uploaded_image_4_1769011405512.png": "Blade",
    "assets_uploaded/deadpool_avatar.png": "Deadpool"
};

const MAP_GROUPS = [
    {
        groupId: "arakko",
        groupName: "Arakko",
        maps: [
            { id: 'arakko_1', name: 'Arakko 1', src: 'assets_uploaded/uploaded_image_0_1769092841814.jpg' },
            { id: 'arakko_2', name: 'Arakko 2', src: 'assets_uploaded/uploaded_image_1_1769092841814.jpg' },
            { id: 'arakko_3', name: 'Arakko 3', src: 'assets_uploaded/uploaded_image_4_1769092841814.jpg' }, /* Swapped with 5 */
            { id: 'arakko_4', name: 'Arakko 4', src: 'assets_uploaded/uploaded_image_3_1769092841814.jpg' },
            { id: 'arakko_5', name: 'Arakko 5', src: 'assets_uploaded/uploaded_image_2_1769092841814.jpg' }, /* Swapped with 3 */
            { id: 'arakko_6', name: 'Arakko 6', src: 'assets_uploaded/uploaded_image_0_1769092861033.png' },
            { id: 'arakko_7', name: 'Arakko 7', src: 'assets_uploaded/uploaded_image_1_1769092861033.jpg' }
        ]
    },
    {
        groupId: "birnin",
        groupName: "Birnin T'Challa",
        maps: [
            { id: 'birnin_1', name: "Birnin T'Challa 1", src: 'assets_uploaded/uploaded_image_2_1769092861033.png' },
            { id: 'birnin_2', name: "Birnin T'Challa 2", src: 'assets_uploaded/uploaded_image_3_1769092861033.png' },
            { id: 'birnin_3', name: "Birnin T'Challa 3", src: 'assets_uploaded/uploaded_image_4_1769092861033.png' },
            { id: 'birnin_4', name: "Birnin T'Challa 4", src: 'assets_uploaded/uploaded_image_0_1769092880351.png' }
        ]
    },
    {
        groupId: "kun_lun",
        groupName: "Kun Lun",
        maps: [
            { id: 'kun_lun_1', name: 'Kun Lun 1', src: 'assets_uploaded/uploaded_image_4_1769092900860.jpg' }, /* Was SS Klyntar 4 */
            { id: 'kun_lun_2', name: 'Kun Lun 2', src: 'assets_uploaded/uploaded_image_0_1769093051166.png' }, /* Was SS Klyntar 5 */
            { id: 'kun_lun_3', name: 'Kun Lun 3', src: 'assets_uploaded/uploaded_image_3_1769092900860.png' }, /* Swapped with Convergence (Orig SSK3 image) */
            { id: 'kun_lun_4', name: 'Kun Lun 4', src: 'assets_uploaded/uploaded_image_3_1769093051166.jpg' } /* Was Krakoa 2 */
        ]
    },
    {
        groupId: "ss_klyntar",
        groupName: "SS Klyntar",
        maps: [
            { id: 'ss_klyntar_1', name: 'SS Klyntar 1', src: 'assets_uploaded/uploaded_image_2_1769093051166.png' }, /* Was Krakoa 1 */
            { id: 'ss_klyntar_2', name: 'SS Klyntar 2', src: 'assets_uploaded/uploaded_image_4_1769093051166.jpg' }, /* Was Krakoa 3 */
            { id: 'ss_klyntar_3', name: 'SS Klyntar 3', src: 'assets_uploaded/uploaded_image_1_1769093068253.jpg' }, /* Was Convergence New */
            { id: 'ss_klyntar_4', name: 'SS Klyntar 4', src: 'assets_uploaded/uploaded_image_2_1769093068253.jpg' }, /* Was Convoy Yggsgard */
            { id: 'ss_klyntar_5', name: 'SS Klyntar 5', src: 'assets_uploaded/uploaded_image_0_1769093068253.jpg' }, /* Was CH Klyntar */
            { id: 'ss_klyntar_6', name: 'SS Klyntar 6', src: 'assets_uploaded/uploaded_image_3_1769093068253.jpg' }  /* Was Domination Hydra */
        ]
    }
];



// Global State
let draggedData = null;
let currentMapId = null;

// Map Transform State
let mapScale = 1;
let mapTranslateX = 0;
let mapTranslateY = 0;
let isPanning = false;
let startPanX = 0;
let startPanY = 0;

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    const rosterGrid = document.getElementById('roster-grid');
    const allySlotsContainer = document.getElementById('ally-slots');
    const enemySlotsContainer = document.getElementById('enemy-slots');

    // --- Map Setup ---
    const mapWrapper = document.getElementById('map-wrapper');
    // Ensure we have the structure
    let mapContent = document.getElementById('map-content');
    if (!mapContent) {
        console.error("Map content wrapper missing!");
        return;
    }

    updateMapTransform();

    // Map Events via Wrapper
    mapWrapper.addEventListener('wheel', handleMapWheel, { passive: false });
    mapWrapper.addEventListener('mousedown', handleMapMouseDown);
    window.addEventListener('mousemove', handleMapMouseMove);
    window.addEventListener('mouseup', handleMapMouseUp);

    // Drag & Drop
    mapWrapper.addEventListener('dragover', (e) => e.preventDefault());
    mapWrapper.addEventListener('drop', handleMapDrop);

    // --- Roster Setup ---
    rosterGrid.innerHTML = '';
    allySlotsContainer.innerHTML = '';
    enemySlotsContainer.innerHTML = '';

    createSlots(allySlotsContainer, 6, 'ally');
    createSlots(enemySlotsContainer, 6, 'enemy');

    const sortedHeroes = Object.entries(HERO_MAPPING).sort((a, b) => a[1].localeCompare(b[1]));

    sortedHeroes.forEach(([path, name]) => {
        const heroItem = document.createElement('div');
        heroItem.className = 'hero-icon';
        heroItem.style.backgroundImage = `url('${path}')`;
        heroItem.title = name;
        heroItem.draggable = true;
        heroItem.dataset.name = name;
        heroItem.dataset.src = path;

        heroItem.addEventListener('dragstart', (e) => handleDragStart(e, { type: 'roster', name, src: path }));
        heroItem.addEventListener('click', (e) => handleRosterClick(e, path, name));

        rosterGrid.appendChild(heroItem);
    });

    // --- Map Selection ---
    initMapSelection();



    // Load first map by default
    if (MAP_GROUPS.length > 0 && MAP_GROUPS[0].maps.length > 0) {
        loadMap(MAP_GROUPS[0].maps[0].id);
    }
}

function initMapSelection() {
    const mapList = document.getElementById('map-list');
    mapList.innerHTML = '';

    MAP_GROUPS.forEach(group => {
        const groupEl = document.createElement('div');
        groupEl.className = 'map-group';

        // Header
        const header = document.createElement('div');
        header.className = 'map-group-header';

        const title = document.createElement('span');
        title.className = 'map-group-title';
        title.textContent = group.groupName;

        const arrow = document.createElement('span');
        arrow.className = 'group-arrow';
        arrow.textContent = '▼'; // Simple arrow

        header.appendChild(title);
        header.appendChild(arrow);

        // Content (Map List)
        const content = document.createElement('div');
        content.className = 'map-group-content';
        const variantsList = document.createElement('div');
        variantsList.className = 'map-variant-list';

        group.maps.forEach(map => {
            const item = document.createElement('div');
            item.className = 'map-item';
            item.dataset.id = map.id;

            const nameSpan = document.createElement('span');
            nameSpan.className = 'map-name';
            nameSpan.textContent = map.name;

            item.appendChild(nameSpan);

            item.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent toggling group
                loadMap(map.id);
            });
            variantsList.appendChild(item);
        });

        content.appendChild(variantsList);
        groupEl.appendChild(header);
        groupEl.appendChild(content);

        // Toggle Logic
        header.addEventListener('click', () => {
            groupEl.classList.toggle('collapsed');
        });

        mapList.appendChild(groupEl);
    });
}



function highlightHeroInRoster(heroName) {
    // 1. Find the roster icon
    const icons = document.querySelectorAll('.roster-grid .hero-icon');
    let targetIcon = null;

    icons.forEach(icon => {
        icon.classList.remove('selected');
        if (icon.dataset.name === heroName) {
            targetIcon = icon;
        }
    });

    if (targetIcon) {
        targetIcon.classList.add('selected');
        targetIcon.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function getMapById(id) {
    for (const group of MAP_GROUPS) {
        for (const map of group.maps) {
            if (map.id === id) return map;
        }
    }
    return null;
}

function loadMap(id) {
    if (currentMapId === id) return;

    const map = getMapById(id);
    if (!map) return;

    currentMapId = id;

    // Update Active State
    const items = document.querySelectorAll('.map-item');
    items.forEach(item => {
        if (item.dataset.id === id) item.classList.add('active');
        else item.classList.remove('active');
    });

    // Change Image
    const mapImg = document.getElementById('current-map-img');
    if (mapImg) {
        mapImg.src = map.src;
    }

    resetMapTransform();
}

function resetMapTransform() {
    mapScale = 1;
    mapTranslateX = 0;
    mapTranslateY = 0;
    updateMapTransform();
}

function updateMapTransform() {
    const mapContent = document.getElementById('map-content');
    if (mapContent) {
        mapContent.style.transform = `translate(${mapTranslateX}px, ${mapTranslateY}px) scale(${mapScale})`;
    }
}

// --- Map Zoom & Pan ---

function handleMapWheel(e) {
    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();

        const zoomIntensity = 0.1;
        const delta = -Math.sign(e.deltaY);
        const newScale = Math.min(Math.max(0.5, mapScale + delta * zoomIntensity), 4);

        const mapWrapper = document.getElementById('map-wrapper');
        const rect = mapWrapper.getBoundingClientRect();

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const localX = (mouseX - mapTranslateX) / mapScale;
        const localY = (mouseY - mapTranslateY) / mapScale;

        mapScale = newScale;

        mapTranslateX = mouseX - localX * mapScale;
        mapTranslateY = mouseY - localY * mapScale;

        updateMapTransform();
    }
}

function handleMapMouseDown(e) {
    if (e.target.closest('.map-icon')) return;

    isPanning = true;
    startPanX = e.clientX - mapTranslateX;
    startPanY = e.clientY - mapTranslateY;
    document.getElementById('map-wrapper').style.cursor = 'grabbing';
}

function handleMapMouseMove(e) {
    if (!isPanning) return;
    e.preventDefault();
    mapTranslateX = e.clientX - startPanX;
    mapTranslateY = e.clientY - startPanY;
    updateMapTransform();
}

function handleMapMouseUp() {
    isPanning = false;
    document.getElementById('map-wrapper').style.cursor = 'default';
}


// --- Logic ---

function createSlots(container, count, team) {
    for (let i = 0; i < count; i++) {
        const slot = document.createElement('div');
        slot.className = 'hero-slot';
        slot.dataset.team = team;
        slot.dataset.index = i;
        slot.draggable = false;

        slot.addEventListener('dragover', (e) => {
            e.preventDefault();
            slot.classList.add('drag-over');
        });
        slot.addEventListener('dragleave', () => slot.classList.remove('drag-over'));
        slot.addEventListener('drop', handleSlotDrop);

        slot.addEventListener('dragstart', (e) => {
            if (slot.classList.contains('filled')) {
                const src = extractUrlFromBg(slot.style.backgroundImage);
                const name = slot.dataset.heroName;
                handleDragStart(e, { type: 'slot', name, src, team });
            } else {
                e.preventDefault();
            }
        });

        slot.addEventListener('click', handleSlotClick);
        container.appendChild(slot);
    }
}

function handleDragStart(e, data) {
    draggedData = data;

    if (data.type === 'map') {
        const rect = e.target.getBoundingClientRect();
        draggedData.iconLocalOffsetX = (e.clientX - rect.left);
        draggedData.iconLocalOffsetY = (e.clientY - rect.top);
    }

    e.dataTransfer.setData('text/plain', JSON.stringify(data));
    e.dataTransfer.effectAllowed = 'copyMove';
}

function handleSlotDrop(e) {
    e.preventDefault();
    const slot = e.currentTarget;
    slot.classList.remove('drag-over');

    if (!draggedData) return;

    if (draggedData.type === 'roster' || draggedData.type === 'slot') {
        assignHeroToSlot(slot, draggedData);
    }
    draggedData = null;
}

function handleMapDrop(e) {
    e.preventDefault();
    const mapWrapper = document.getElementById('map-wrapper');
    const mapContent = document.getElementById('map-content');
    const rect = mapWrapper.getBoundingClientRect();

    if (!draggedData) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    let localX = (mouseX - mapTranslateX) / mapScale;
    let localY = (mouseY - mapTranslateY) / mapScale;

    // Center icon drop (25x25)
    localX -= 12.5;
    localY -= 12.5;

    if (draggedData.type === 'slot') {
        createMapIcon(mapContent, draggedData.name, draggedData.src, draggedData.team, localX, localY);
    } else if (draggedData.type === 'map') {
        const icon = document.getElementById(draggedData.id);
        if (icon) {
            icon.style.left = `${localX}px`;
            icon.style.top = `${localY}px`;
            if (icon.parentElement !== mapContent) {
                mapContent.appendChild(icon);
            }
        }
    }

    draggedData = null;
}

function createMapIcon(container, name, src, team, x, y) {
    const icon = document.createElement('div');
    icon.className = `map-icon ${team}`;
    icon.style.backgroundImage = `url('${src}')`;
    icon.style.left = `${x}px`;
    icon.style.top = `${y}px`;
    icon.title = name;
    icon.id = `map-icon-${Date.now()}`;
    icon.draggable = true;

    icon.addEventListener('dragstart', (e) => {
        e.stopPropagation();
        handleDragStart(e, {
            type: 'map',
            id: icon.id,
            name,
            src,
            team
        });
    });

    icon.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        icon.remove();
    });

    icon.addEventListener('mousedown', (e) => e.stopPropagation());

    container.appendChild(icon);
}

function handleRosterClick(e, path, name) {
    const slots = Array.from(document.querySelectorAll('.hero-slot'));
    const emptySlot = slots.find(s => !s.classList.contains('filled'));
    if (emptySlot) {
        assignHeroToSlot(emptySlot, { name, src: path });
    }
}

function handleSlotClick(e) {
    const slot = e.currentTarget;
    if (slot.classList.contains('filled')) {
        clearSlot(slot);
    }
}

function assignHeroToSlot(slot, hero) {
    clearSlot(slot);
    slot.classList.add('filled');
    slot.style.backgroundImage = `url('${hero.src}')`;
    slot.title = hero.name;
    slot.dataset.heroName = hero.name;
    slot.draggable = true;
}

function clearSlot(slot) {
    slot.classList.remove('filled');
    slot.style.backgroundImage = '';
    slot.title = '';
    delete slot.dataset.heroName;
    slot.draggable = false;
}

function extractUrlFromBg(bgString) {
    if (!bgString) return '';
    return bgString.replace(/^url\(['"]?/, '').replace(/['"]?\)$/, '');
}
