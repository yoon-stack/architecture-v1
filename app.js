// ===== System Data =====
const systemsData = [
    {
        id: "sys-0",
        name: "All Systems",
        description: "Top-level system grouping",
        owner: "—",
        stage: "—",
        color: "#3b82f6",
        count: 49,
        isRoot: true,
        expanded: true,
        children: [
            {
                id: "sys-0-1",
                name: "du42",
                description: "Auxiliary test system",
                owner: "T. Walker",
                stage: "concept",
                color: "#eab308",
                count: 1,
                expanded: false,
                children: []
            },
            {
                id: "sys-ground-station",
                name: "Ground Station",
                description: "Ground station and communications",
                owner: "—",
                stage: "design",
                color: "#d4a574",
                count: 0,
                expanded: false,
                children: []
            },
            {
                id: "sys-1",
                name: "Launch vehicle",
                description: "Primary launch vehicle system",
                owner: "J. Martinez",
                stage: "design",
                color: "#f97316",
                count: 42,
                expanded: true,
                children: [
                    {
                        id: "sys-1-1",
                        name: "Stage 1",
                        description: "First stage booster assembly",
                        owner: "A. Chen",
                        stage: "development",
                        color: "#6366f1",
                        count: 12,
                        expanded: true,
                        children: [
                            {
                                id: "sys-1-1-1",
                                name: "Avionics",
                                description: "Stage 1 flight electronics",
                                owner: "L. Thompson",
                                stage: "development",
                                color: "#f97316",
                                count: 3,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-1-1-2",
                                name: "Payload",
                                description: "Payload integration subsystem",
                                owner: "D. Brooks",
                                stage: "concept",
                                color: "#22c55e",
                                count: 1,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-1-1-3",
                                name: "Propulsion system",
                                description: "Stage 1 engine and fuel delivery",
                                owner: "S. Novak",
                                stage: "review",
                                color: "#6366f1",
                                count: 4,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-1-1-4",
                                name: "Structures",
                                description: "Stage 1 structural framework",
                                owner: "M. Kim",
                                stage: "design",
                                color: "#f97316",
                                count: 1,
                                expanded: false,
                                children: []
                            }
                        ]
                    },
                    {
                        id: "sys-1-2",
                        name: "Stage 2",
                        description: "Upper stage and payload adapter",
                        owner: "R. Patel",
                        stage: "design",
                        color: "#f97316",
                        count: 20,
                        expanded: true,
                        children: [
                            {
                                id: "sys-1-2-1",
                                name: "Avionics",
                                description: "Stage 2 flight electronics",
                                owner: "L. Thompson",
                                stage: "development",
                                color: "#22c55e",
                                count: 7,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-1-2-2",
                                name: "Payload fairing",
                                description: "Aerodynamic payload enclosure",
                                owner: "K. Rivera",
                                stage: "design",
                                color: "#f97316",
                                count: 3,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-1-2-3",
                                name: "Propulsion system",
                                description: "Stage 2 engine and fuel delivery",
                                owner: "S. Novak",
                                stage: "review",
                                color: "#6366f1",
                                count: 6,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-1-2-4",
                                name: "Separation system",
                                description: "Stage separation mechanism",
                                owner: "H. Yamada",
                                stage: "concept",
                                color: "#6366f1",
                                count: 0,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-1-2-5",
                                name: "Structures",
                                description: "Stage 2 structural framework",
                                owner: "M. Kim",
                                stage: "design",
                                color: "#f97316",
                                count: 1,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-attitude-control",
                                name: "Attitude control system",
                                description: "Attitude determination and control",
                                owner: "—",
                                stage: "design",
                                color: "#eab308",
                                count: 0,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-navigation",
                                name: "Navigation system",
                                description: "Navigation and guidance",
                                owner: "—",
                                stage: "design",
                                color: "#f97316",
                                count: 0,
                                expanded: false,
                                children: []
                            },
                            {
                                id: "sys-data-handling",
                                name: "Data handling system",
                                description: "Data processing and telemetry",
                                owner: "—",
                                stage: "design",
                                color: "#0ea5e9",
                                count: 0,
                                expanded: false,
                                children: []
                            }
                        ]
                    }
                ]
            },
            {
                id: "sys-example",
                name: "Example",
                description: "Example system",
                owner: "—",
                stage: "concept",
                color: "#94a3b8",
                count: 0,
                expanded: false,
                children: []
            }
        ]
    }
];

// ===== SVG Templates =====
const svgArrow = `<svg viewBox="0 0 10 10" fill="none"><path d="M3 1.5L7 5L3 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const svgAllSystemsIcon = `<svg viewBox="0 0 14 14" fill="none"><path d="M1.5 4.5L7 1.5L12.5 4.5L7 7.5L1.5 4.5Z" stroke="#3b82f6" stroke-width="1.2" stroke-linejoin="round"/><path d="M1.5 7L7 10L12.5 7" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M1.5 9.5L7 12.5L12.5 9.5" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/></svg>`;

// Generate a colored square icon for a given color
function colorSquareIcon(color) {
    return `<svg viewBox="0 0 12 12" fill="none"><rect x="1" y="1" width="10" height="10" rx="2" stroke="${color}" stroke-width="1.4" fill="${color}" fill-opacity="0.15"/></svg>`;
}

// Icons for interface tree (sidebar when in Interfaces mode)
const svgInterfaceIcon = `<svg viewBox="0 0 14 14" fill="none"><circle cx="4" cy="7" r="2.5" stroke="currentColor" stroke-width="1.2"/><circle cx="10" cy="7" r="2.5" stroke="currentColor" stroke-width="1.2"/><path d="M6.5 7h1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`;
const svgRequirementIcon = `<svg viewBox="0 0 14 14" fill="none"><rect x="2" y="1.5" width="10" height="11" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M5 5h4M5 7.5h3" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>`;

// ===== State =====
let selectedId = "sys-0";
let interfaceTreeExpanded = new Set(); // interface ids that are expanded in sidebar
let currentView = "table"; // "table" or "architecture"
let currentMode = "systems"; // "systems", "requirements", or "interfaces"

// ===== Sidebar Tree =====
function renderTree(nodes, depth, container) {
    nodes.forEach(node => {
        const hasChildren = node.children && node.children.length > 0;
        const indent = depth * 16;

        // Tree item
        const item = document.createElement("div");
        item.className = `tree-item${node.id === selectedId ? " selected" : ""}${node.isRoot ? " root-item" : ""}`;
        item.style.paddingLeft = `${12 + indent}px`;
        item.dataset.id = node.id;

        // Arrow
        const arrow = document.createElement("span");
        arrow.className = `tree-arrow${hasChildren ? (node.expanded ? " expanded" : "") : " hidden"}`;
        arrow.innerHTML = svgArrow;

        // Icon — colored square or special root icon
        const icon = document.createElement("span");
        icon.className = "tree-icon";
        icon.innerHTML = node.isRoot ? svgAllSystemsIcon : colorSquareIcon(node.color);

        // Label
        const label = document.createElement("span");
        label.className = "tree-label";
        label.textContent = node.name;

        // Count badge
        const count = document.createElement("span");
        count.className = "tree-count";
        count.textContent = node.count;

        item.appendChild(arrow);
        item.appendChild(icon);
        item.appendChild(label);
        item.appendChild(count);
        container.appendChild(item);

        // Click handlers
        arrow.addEventListener("click", (e) => {
            e.stopPropagation();
            if (hasChildren) {
                node.expanded = !node.expanded;
                rebuildAll();
            }
        });

        item.addEventListener("click", () => {
            selectedId = node.id;
            rebuildAll();
        });

        // Children container
        if (hasChildren) {
            const childrenDiv = document.createElement("div");
            childrenDiv.className = `tree-children${node.expanded ? "" : " collapsed"}`;
            renderTree(node.children, depth + 1, childrenDiv);
            container.appendChild(childrenDiv);
        }
    });
}

// ===== Interface Tree (sidebar when mode is "interfaces") =====
// Build tree: parent = interface name, children = requirements
function buildInterfaceTreeData() {
    return archInterfaces.map(iface => {
        const children = [];
        if (iface.requirementLabel) {
            children.push({ id: iface.id + "-req", name: iface.requirementLabel, isRequirement: true });
        }
        return {
            id: iface.id,
            name: iface.name,
            code: iface.code,
            children,
            expanded: interfaceTreeExpanded.has(iface.id)
        };
    });
}

function renderInterfaceTree(nodes, depth, container) {
    nodes.forEach(node => {
        const hasChildren = node.children && node.children.length > 0;
        const indent = depth * 16;

        const item = document.createElement("div");
        item.className = `tree-item${node.id === selectedId ? " selected" : ""}${depth === 0 ? " interface-tree-parent" : " interface-tree-child"}`;
        item.style.paddingLeft = `${12 + indent}px`;
        item.dataset.id = node.id;

        const arrow = document.createElement("span");
        arrow.className = `tree-arrow${hasChildren ? (node.expanded ? " expanded" : "") : " hidden"}`;
        arrow.innerHTML = svgArrow;

        const icon = document.createElement("span");
        icon.className = "tree-icon";
        icon.innerHTML = node.isRequirement ? svgRequirementIcon : svgInterfaceIcon;

        const label = document.createElement("span");
        label.className = "tree-label";
        label.textContent = node.name;
        if (node.code && !node.isRequirement) {
            const codeSpan = document.createElement("span");
            codeSpan.className = "tree-interface-code";
            codeSpan.textContent = ` ${node.code}`;
            label.appendChild(codeSpan);
        }

        const count = document.createElement("span");
        count.className = "tree-count";
        count.textContent = hasChildren ? node.children.length : "";

        item.appendChild(arrow);
        item.appendChild(icon);
        item.appendChild(label);
        item.appendChild(count);

        arrow.addEventListener("click", (e) => {
            e.stopPropagation();
            if (hasChildren) {
                if (interfaceTreeExpanded.has(node.id)) {
                    interfaceTreeExpanded.delete(node.id);
                } else {
                    interfaceTreeExpanded.add(node.id);
                }
                rebuildAll();
            }
        });

        item.addEventListener("click", () => {
            selectedId = node.id;
            rebuildAll();
        });

        container.appendChild(item);

        if (hasChildren && node.expanded) {
            const childrenDiv = document.createElement("div");
            childrenDiv.className = "tree-children";
            renderInterfaceTree(node.children, depth + 1, childrenDiv);
            container.appendChild(childrenDiv);
        }
    });
}

// ===== Main Table =====
function renderTable(nodes, depth, tbody) {
    nodes.forEach(node => {
        const hasChildren = node.children && node.children.length > 0;
        const indent = depth * 20;

        const tr = document.createElement("tr");
        tr.dataset.id = node.id;

        // Name cell
        const tdName = document.createElement("td");
        const nameCell = document.createElement("div");
        nameCell.className = "table-name-cell";

        const indentSpan = document.createElement("span");
        indentSpan.className = "table-indent";
        indentSpan.style.width = `${indent}px`;

        const arrowSpan = document.createElement("span");
        arrowSpan.className = `table-arrow${hasChildren ? (node.expanded ? " expanded" : "") : " hidden"}`;
        arrowSpan.innerHTML = svgArrow;

        const iconSpan = document.createElement("span");
        iconSpan.className = "table-system-icon";
        iconSpan.innerHTML = node.isRoot ? svgAllSystemsIcon : colorSquareIcon(node.color);

        const nameSpan = document.createElement("span");
        nameSpan.className = `table-system-name${node.isRoot ? " root" : ""}`;
        nameSpan.textContent = node.name;

        nameCell.appendChild(indentSpan);
        nameCell.appendChild(arrowSpan);
        nameCell.appendChild(iconSpan);
        nameCell.appendChild(nameSpan);
        tdName.appendChild(nameCell);

        // Arrow click in table
        arrowSpan.addEventListener("click", () => {
            if (hasChildren) {
                node.expanded = !node.expanded;
                rebuildAll();
            }
        });

        // Description cell
        const tdDesc = document.createElement("td");
        tdDesc.className = "table-desc";
        tdDesc.textContent = node.description;

        // Owner cell
        const tdOwner = document.createElement("td");
        tdOwner.textContent = node.owner;

        // Stage cell
        const tdStage = document.createElement("td");
        if (node.stage && node.stage !== "—") {
            const badge = document.createElement("span");
            badge.className = `stage-badge ${node.stage}`;
            badge.textContent = node.stage.charAt(0).toUpperCase() + node.stage.slice(1);
            tdStage.appendChild(badge);
        } else {
            tdStage.textContent = "—";
            tdStage.className = "table-desc";
        }

        // Count cell
        const tdCount = document.createElement("td");
        tdCount.className = "table-count";
        tdCount.textContent = node.count;

        tr.appendChild(tdName);
        tr.appendChild(tdDesc);
        tr.appendChild(tdOwner);
        tr.appendChild(tdStage);
        tr.appendChild(tdCount);
        tbody.appendChild(tr);

        // Recurse into children if expanded
        if (hasChildren && node.expanded) {
            renderTable(node.children, depth + 1, tbody);
        }
    });
}

// Format date as "DD Mon YYYY"
function formatInterfaceDate(d) {
    if (!d) return "—";
    const date = d instanceof Date ? d : new Date(d);
    if (isNaN(date.getTime())) return "—";
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const day = date.getDate();
    const mon = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${mon} ${year}`;
}

// ===== Interfaces Table (when mode is "interfaces") =====
function renderInterfacesTable() {
    const tbody = document.getElementById("interfacesTableBody");
    if (!tbody) return;
    tbody.innerHTML = "";
    const root = systemsData[0];

    archInterfaces.forEach((iface) => {
        const tr = document.createElement("tr");
        tr.dataset.ifaceId = iface.id;

        const srcNode = findNodeById(root, iface.sourceId);
        const tgtNode = findNodeById(root, iface.targetId);
        const srcName = iface.sourceName !== undefined ? iface.sourceName : (srcNode ? srcNode.name : iface.sourceId || "—");
        const tgtName = iface.targetName !== undefined ? iface.targetName : (tgtNode ? tgtNode.name : iface.targetId || "—");
        const srcColor = srcNode && srcNode.color ? srcNode.color : "#94a3b8";
        const tgtColor = tgtNode && tgtNode.color ? tgtNode.color : "#94a3b8";

        // Name
        const tdName = document.createElement("td");
        tdName.className = "iface-cell-name";
        tdName.textContent = iface.name || `${srcName} -> ${tgtName}`;
        tr.appendChild(tdName);

        // Code / ID
        const tdCode = document.createElement("td");
        tdCode.className = "iface-cell-code";
        tdCode.textContent = iface.code || "—";
        tr.appendChild(tdCode);

        // Interface Type (tag)
        const tdType = document.createElement("td");
        tdType.className = "iface-cell-type";
        if (iface.interfaceType) {
            const tag = document.createElement("span");
            tag.className = "iface-tag iface-tag-type";
            tag.setAttribute("data-type", iface.interfaceType);
            tag.textContent = iface.interfaceType;
            tdType.appendChild(tag);
        } else {
            tdType.textContent = "—";
        }
        tr.appendChild(tdType);

        // Source System (tag)
        const tdSource = document.createElement("td");
        tdSource.className = "iface-cell-tag";
        if (srcName != null && String(srcName).trim() !== "") {
            const srcTag = document.createElement("span");
            srcTag.className = "iface-tag iface-tag-system";
            srcTag.style.setProperty("--tag-bg", `${srcColor}20`);
            srcTag.style.setProperty("--tag-border", srcColor);
            srcTag.textContent = String(srcName).length > 18 ? String(srcName).slice(0, 15) + "..." : srcName;
            tdSource.appendChild(srcTag);
        } else {
            tdSource.textContent = "—";
        }
        tr.appendChild(tdSource);

        // Target System (tag)
        const tdTarget = document.createElement("td");
        tdTarget.className = "iface-cell-tag";
        if (tgtName != null && String(tgtName).trim() !== "") {
            const tgtTag = document.createElement("span");
            tgtTag.className = "iface-tag iface-tag-system";
            tgtTag.style.setProperty("--tag-bg", `${tgtColor}20`);
            tgtTag.style.setProperty("--tag-border", tgtColor);
            tgtTag.textContent = String(tgtName).length > 18 ? String(tgtName).slice(0, 15) + "..." : tgtName;
            tdTarget.appendChild(tgtTag);
        } else {
            tdTarget.textContent = "—";
        }
        tr.appendChild(tdTarget);

        // Requirements (tag)
        const tdReq = document.createElement("td");
        tdReq.className = "iface-cell-tag";
        if (iface.requirementLabel) {
            const reqTag = document.createElement("span");
            reqTag.className = "iface-tag iface-tag-requirement";
            reqTag.textContent = iface.requirementLabel.length > 18 ? iface.requirementLabel.slice(0, 15) + "..." : iface.requirementLabel;
            tdReq.appendChild(reqTag);
        } else {
            tdReq.textContent = "—";
        }
        tr.appendChild(tdReq);

        // Date created
        const tdCreated = document.createElement("td");
        tdCreated.className = "iface-cell-date";
        tdCreated.textContent = formatInterfaceDate(iface.createdAt);
        tr.appendChild(tdCreated);

        // Date last updated
        const tdUpdated = document.createElement("td");
        tdUpdated.className = "iface-cell-date";
        tdUpdated.textContent = formatInterfaceDate(iface.updatedAt);
        tr.appendChild(tdUpdated);

        tbody.appendChild(tr);
    });
}

// Format date as "DD Mon YYYY"
function formatInterfaceDate(d) {
    if (!d) return "—";
    const date = d instanceof Date ? d : new Date(d);
    if (isNaN(date.getTime())) return "—";
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const day = date.getDate();
    const mon = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${mon} ${year}`;
}

// ===== Interfaces Table (when mode is "interfaces") =====
function renderInterfacesTable() {
    const tbody = document.getElementById("interfacesTableBody");
    if (!tbody) return;
    tbody.innerHTML = "";
    const root = systemsData[0];

    archInterfaces.forEach((iface) => {
        const tr = document.createElement("tr");
        tr.dataset.ifaceId = iface.id;
        const isSelected = selectedId === iface.id || selectedId === iface.id + "-req";
        if (isSelected) tr.classList.add("selected");

        tr.addEventListener("click", () => {
            selectedId = iface.id;
            rebuildAll();
        });

        const srcNode = findNodeById(root, iface.sourceId);
        const tgtNode = findNodeById(root, iface.targetId);
        const srcName = iface.sourceName !== undefined ? iface.sourceName : (srcNode ? srcNode.name : iface.sourceId || "—");
        const tgtName = iface.targetName !== undefined ? iface.targetName : (tgtNode ? tgtNode.name : iface.targetId || "—");
        const srcColor = srcNode && srcNode.color ? srcNode.color : "#94a3b8";
        const tgtColor = tgtNode && tgtNode.color ? tgtNode.color : "#94a3b8";

        const tdName = document.createElement("td");
        tdName.className = "iface-cell-name";
        tdName.textContent = iface.name || `${srcName} -> ${tgtName}`;
        tr.appendChild(tdName);

        const tdCode = document.createElement("td");
        tdCode.className = "iface-cell-code";
        tdCode.textContent = iface.code || "—";
        tr.appendChild(tdCode);

        const tdType = document.createElement("td");
        tdType.className = "iface-cell-type";
        if (iface.interfaceType) {
            const tag = document.createElement("span");
            tag.className = "iface-tag iface-tag-type";
            tag.setAttribute("data-type", iface.interfaceType);
            tag.textContent = iface.interfaceType;
            tdType.appendChild(tag);
        } else {
            tdType.textContent = "—";
        }
        tr.appendChild(tdType);

        const tdSource = document.createElement("td");
        tdSource.className = "iface-cell-tag";
        if (srcName != null && String(srcName).trim() !== "") {
            const srcTag = document.createElement("span");
            srcTag.className = "iface-tag iface-tag-system";
            srcTag.style.setProperty("--tag-bg", `${srcColor}20`);
            srcTag.style.setProperty("--tag-border", srcColor);
            srcTag.textContent = String(srcName).length > 18 ? String(srcName).slice(0, 15) + "..." : srcName;
            tdSource.appendChild(srcTag);
        } else {
            tdSource.textContent = "—";
        }
        tr.appendChild(tdSource);

        const tdTarget = document.createElement("td");
        tdTarget.className = "iface-cell-tag";
        if (tgtName != null && String(tgtName).trim() !== "") {
            const tgtTag = document.createElement("span");
            tgtTag.className = "iface-tag iface-tag-system";
            tgtTag.style.setProperty("--tag-bg", `${tgtColor}20`);
            tgtTag.style.setProperty("--tag-border", tgtColor);
            tgtTag.textContent = String(tgtName).length > 18 ? String(tgtName).slice(0, 15) + "..." : tgtName;
            tdTarget.appendChild(tgtTag);
        } else {
            tdTarget.textContent = "—";
        }
        tr.appendChild(tdTarget);

        const tdReq = document.createElement("td");
        tdReq.className = "iface-cell-tag";
        if (iface.requirementLabel) {
            const reqTag = document.createElement("span");
            reqTag.className = "iface-tag iface-tag-requirement";
            reqTag.textContent = iface.requirementLabel.length > 18 ? iface.requirementLabel.slice(0, 15) + "..." : iface.requirementLabel;
            tdReq.appendChild(reqTag);
        } else {
            tdReq.textContent = "—";
        }
        tr.appendChild(tdReq);

        const tdCreated = document.createElement("td");
        tdCreated.className = "iface-cell-date";
        tdCreated.textContent = formatInterfaceDate(iface.createdAt);
        tr.appendChild(tdCreated);

        const tdUpdated = document.createElement("td");
        tdUpdated.className = "iface-cell-date";
        tdUpdated.textContent = formatInterfaceDate(iface.updatedAt);
        tr.appendChild(tdUpdated);

        tbody.appendChild(tr);
    });

    // Scroll selected interface row into view
    const selectedRow = tbody.querySelector("tr.selected");
    if (selectedRow) {
        requestAnimationFrame(() => selectedRow.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    }
}

// ===== Architecture View =====

// Layout constants
const ARCH = {
    HEADER_H: 36,
    PAD: 14,
    GAP: 100,
    LEAF_W: 180,
    LEAF_H: 68, // header + footer (pills) — tall enough to contain both
    TOP_GAP: 24,
};

// Persistent position offsets keyed by node id (survives re-renders)
const archOffsets = {};

// Track which nodes are expanded in architecture view (collapsed by default)
const archExpanded = new Set();

// Compute the intrinsic size of a node's box (recursive, bottom-up).
// For expanded parents, size accounts for archOffsets so the border contains children after fold/re-expand.
function measureNode(node) {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = archExpanded.has(node.id);

    if (!hasChildren || !isExpanded) {
        const h = hasChildren ? ARCH.HEADER_H : ARCH.LEAF_H;
        node._size = { w: ARCH.LEAF_W, h };
        return node._size;
    }

    // Measure children first
    const childSizes = node.children.map(c => measureNode(c));

    // Horizontal (sideways) layout: base X positions in parent-local coords
    let baseX = ARCH.PAD;
    const baseXs = childSizes.map((size, i) => {
        const x = baseX;
        baseX += size.w + (i < childSizes.length - 1 ? ARCH.GAP : 0);
        return x;
    });
    const maxChildH = Math.max(...childSizes.map(s => s.h));
    // Base Y: vertically center each child in the content row
    const baseYs = childSizes.map((size) => ARCH.HEADER_H + ARCH.PAD + (maxChildH - size.h) / 2);

    // Bounding box of children including their drag offsets so parent contains them after re-expand
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    node.children.forEach((child, i) => {
        const size = childSizes[i];
        const off = archOffsets[child.id] || { dx: 0, dy: 0 };
        const leftX = baseXs[i] + off.dx;
        const rightX = baseXs[i] + off.dx + size.w;
        const topY = baseYs[i] + off.dy;
        const bottomY = baseYs[i] + off.dy + size.h;
        if (leftX < minX) minX = leftX;
        if (rightX > maxX) maxX = rightX;
        if (topY < minY) minY = topY;
        if (bottomY > maxY) maxY = bottomY;
    });

    const contentWidth = maxX - minX + ARCH.PAD * 2;
    const contentHeight = maxY - minY + ARCH.HEADER_H + ARCH.PAD * 2;
    const w = Math.max(ARCH.LEAF_W, contentWidth);
    const h = Math.max(ARCH.LEAF_H, contentHeight);

    node._size = { w, h };
    node._childSizes = childSizes;
    node._baseXs = baseXs;
    node._baseYs = baseYs;

    return { w, h };
}

// Flat list of all rendered boxes for drag operations
let archBoxElements = [];

// Interfaces: connections between two systems (created by dragging from dot to dot)
// Each interface: id, sourceId, targetId, sourcePort?, targetPort?, code (INT-N), name, sourceName?, targetName?, requirementId?, requirementLabel?, interfaceType?, createdAt, updatedAt
let archInterfaces = [
    { id: "iface-35", sourceId: "sys-1-1", targetId: "sys-ground-station", sourcePort: "rc", targetPort: "lc", code: "INT-35", name: "Stage 1 -> Ground Station", targetName: "Ground Station", createdAt: new Date("2025-11-25"), updatedAt: new Date("2025-11-25") },
    { id: "iface-34", sourceId: "sys-ground-station", targetId: "sys-1-2", sourcePort: "rc", targetPort: "lc", code: "INT-34", name: "Ground Station -> Stage 2", sourceName: "Ground Station", createdAt: new Date("2025-10-15"), updatedAt: new Date("2025-10-15") },
    { id: "iface-33", sourceId: "sys-1-1-1", targetId: "sys-1-2-3", sourcePort: "rc", targetPort: "lc", code: "INT-33", name: "Avionics -> Propulsion system", createdAt: new Date("2025-08-14"), updatedAt: new Date("2025-08-14") },
    { id: "iface-32", sourceId: "sys-ground-station", targetId: "sys-1", sourcePort: "rc", targetPort: "lc", code: "INT-32", name: "Ground Station -> Launch vehicle", sourceName: "Ground Station", createdAt: new Date("2025-08-14"), updatedAt: new Date("2025-01-29") },
    { id: "iface-10", sourceId: "sys-1-1-1", targetId: "sys-1-2-2", sourcePort: "rc", targetPort: "lc", code: "INT-10", name: "Avionics -> Payload fairing", createdAt: new Date("2025-05-29"), updatedAt: new Date("2025-05-29") },
    { id: "iface-12", sourceId: "sys-1-2-2", targetId: "sys-attitude-control", sourcePort: "rc", targetPort: "lc", code: "INT-12", name: "Payload fairing -> Attitude control system", targetName: "Attitude control system", interfaceType: "Electrical", createdAt: new Date("2025-05-27"), updatedAt: new Date("2025-07-22") },
    { id: "iface-9", sourceId: "sys-1-1-1", targetId: "sys-1-2-5", sourcePort: "rc", targetPort: "lc", code: "INT-9", name: "Avionics -> Structures", interfaceType: "Mechanical", createdAt: new Date("2025-05-13"), updatedAt: new Date("2025-08-11") },
    { id: "iface-27", sourceId: "sys-navigation", targetId: "sys-attitude-control", sourcePort: "rc", targetPort: "lc", code: "INT-27", name: "Navigation system -> Attitude control system", sourceName: "Navigation system", targetName: "Attitude control system", interfaceType: "Signal", createdAt: new Date("2025-04-15"), updatedAt: new Date("2025-08-11") },
    { id: "iface-26", sourceId: "sys-data-handling", targetId: "sys-navigation", sourcePort: "rc", targetPort: "lc", code: "INT-26", name: "Data handling system -> Navigation system", sourceName: "Data handling system", targetName: "Navigation system", createdAt: new Date("2025-04-11"), updatedAt: new Date("2025-08-11") },
    { id: "iface-25", sourceId: "sys-1-2", targetId: "sys-1-1", sourcePort: "rc", targetPort: "lc", code: "INT-25", name: "Stage 2 -> Stage 1", createdAt: new Date("2025-03-27"), updatedAt: new Date("2025-08-11") },
    { id: "iface-28", sourceId: "sys-1-2-5", targetId: "sys-1-2-3", sourcePort: "rc", targetPort: "lc", code: "INT-28", name: "Stage Burn", requirementLabel: "REQ-62 First sta...", createdAt: new Date("2025-02-20"), updatedAt: new Date("2025-05-19") },
    { id: "iface-24", sourceId: "sys-1-1", targetId: "sys-1-2", sourcePort: "rc", targetPort: "lc", code: "INT-24", name: "Stage 1 -> Stage 2", requirementLabel: "DU4025-78 Avion...", createdAt: new Date("2024-12-09"), updatedAt: new Date("2025-08-11") },
    { id: "iface-7", sourceId: "sys-1-2-3", targetId: "sys-1-2-5", sourcePort: "rc", targetPort: "lc", code: "INT-7", name: "Propulsion system -> Structures", requirementLabel: "REQ-67 Baseline...", createdAt: new Date("2024-12-03"), updatedAt: new Date("2025-08-11") },
    { id: "iface-19", sourceId: "sys-data-handling", targetId: "sys-navigation", sourcePort: "rc", targetPort: "lc", code: "INT-19", name: "Data handling system -> Navigation system", sourceName: "Data handling system", targetName: "Navigation system", createdAt: new Date("2024-11-06"), updatedAt: new Date("2025-08-11") },
    { id: "iface-23", sourceId: "sys-data-handling", targetId: "sys-navigation", sourcePort: "rc", targetPort: "lc", code: "INT-23", name: "Data handling system -> Navigation system", sourceName: "Data handling system", targetName: "Navigation system", createdAt: new Date("2024-11-04"), updatedAt: new Date("2025-08-11") },
    { id: "iface-22", sourceId: "sys-data-handling", targetId: "sys-navigation", sourcePort: "rc", targetPort: "lc", code: "INT-22", name: "Data handling system -> Navigation system", sourceName: "Data handling system", targetName: "Navigation system", createdAt: new Date("2024-11-01"), updatedAt: new Date("2025-08-11") },
    { id: "iface-20", sourceId: "sys-attitude-control", targetId: "sys-data-handling", sourcePort: "rc", targetPort: "lc", code: "INT-20", name: "Attitude control system -> Data handling system", sourceName: "Attitude control system", targetName: "Data handling system", createdAt: new Date("2024-11-01"), updatedAt: new Date("2025-08-11") },
    { id: "iface-21", sourceId: "sys-attitude-control", targetId: "sys-navigation", sourcePort: "rc", targetPort: "lc", code: "INT-21", name: "Attitude control system -> Navigation system", sourceName: "Attitude control system", targetName: "Navigation system", createdAt: new Date("2024-11-01"), updatedAt: new Date("2025-08-11") },
    { id: "iface-5", sourceId: "sys-example", targetId: "sys-1-2", sourcePort: "rc", targetPort: "lc", code: "INT-5", name: "Example -> Stage 2", sourceName: "", createdAt: new Date("2024-10-21"), updatedAt: new Date("2025-08-13") }
];
let archInterfaceIdNext = 36;

// Port name -> (x ratio 0-1, y ratio 0-1) for dot position on box border/center
const ARCH_PORT_POS = {
    tl: [0, 0], tc: [0.5, 0], tr: [1, 0], rc: [1, 0.5], br: [1, 1], bc: [0.5, 1], bl: [0, 1], lc: [0, 0.5], center: [0.5, 0.5]
};

// Dot size in CSS is 10px; extend connector into dot so line visibly meets it
const ARCH_DOT_RADIUS = 5;

// positionOverride: optional { left, top, width, height } to avoid reading DOM (lag-proof during drag)
function getDotPositionInCanvas(boxEl, port, positionOverride) {
    let left, top, w, h;
    if (positionOverride) {
        left = positionOverride.left;
        top = positionOverride.top;
        w = positionOverride.width ?? ARCH.LEAF_W;
        h = positionOverride.height ?? ARCH.LEAF_H;
    } else {
        left = parseInt(boxEl.style.left) || 0;
        top = parseInt(boxEl.style.top) || 0;
        w = parseInt(boxEl.style.width) || ARCH.LEAF_W;
        h = parseInt(boxEl.style.height) || ARCH.LEAF_H;
    }
    const [px, py] = ARCH_PORT_POS[port] || [0.5, 0.5];
    return { x: left + px * w, y: top + py * h };
}

// Find the closest port on a box to a given canvas point
function findClosestPort(boxEl, canvasPoint) {
    let bestPort = "rc";
    let bestDist = Infinity;
    for (const port of Object.keys(ARCH_PORT_POS)) {
        if (port === "center") continue; // skip center for auto-snap
        const pos = getDotPositionInCanvas(boxEl, port);
        const dist = Math.hypot(pos.x - canvasPoint.x, pos.y - canvasPoint.y);
        if (dist < bestDist) {
            bestDist = dist;
            bestPort = port;
        }
    }
    return bestPort;
}

// Find the best pair of ports between two boxes (closest pair)
function findBestPortPair(boxElA, boxElB) {
    let bestPortA = "rc", bestPortB = "lc";
    let bestDist = Infinity;
    const portsToCheck = Object.keys(ARCH_PORT_POS).filter(p => p !== "center");
    for (const pA of portsToCheck) {
        const posA = getDotPositionInCanvas(boxElA, pA);
        for (const pB of portsToCheck) {
            const posB = getDotPositionInCanvas(boxElB, pB);
            const dist = Math.hypot(posA.x - posB.x, posA.y - posB.y);
            if (dist < bestDist) {
                bestDist = dist;
                bestPortA = pA;
                bestPortB = pB;
            }
        }
    }
    return { portA: bestPortA, portB: bestPortB };
}

// Find the closest box + port to a canvas point (excluding a specific box)
function findClosestBoxPort(canvasPoint, excludeBoxEl) {
    let bestEntry = null;
    let bestPort = "rc";
    let bestDist = Infinity;
    const portsToCheck = Object.keys(ARCH_PORT_POS).filter(p => p !== "center");
    for (const entry of archBoxElements) {
        if (entry.el === excludeBoxEl) continue;
        for (const port of portsToCheck) {
            const pos = getDotPositionInCanvas(entry.el, port);
            const dist = Math.hypot(pos.x - canvasPoint.x, pos.y - canvasPoint.y);
            if (dist < bestDist) {
                bestDist = dist;
                bestEntry = entry;
                bestPort = port;
            }
        }
    }
    return { entry: bestEntry, port: bestPort, dist: bestDist };
}

function clientToCanvas(clientX, clientY) {
    const viewport = document.getElementById("archViewport");
    if (!viewport) return { x: 0, y: 0 };
    const rect = viewport.getBoundingClientRect();
    return {
        x: (clientX - rect.left - panX) / zoomLevel,
        y: (clientY - rect.top - panY) / zoomLevel
    };
}

// Extend a point along a direction by ARCH_DOT_RADIUS so the line visibly enters the dot
function extendPoint(x, y, fromX, fromY, outward) {
    const dx = x - fromX;
    const dy = y - fromY;
    const len = Math.hypot(dx, dy) || 1;
    const k = (outward ? 1 : -1) * ARCH_DOT_RADIUS / len;
    return { x: x + dx * k, y: y + dy * k };
}

// Smart elbow connector: chooses routing direction based on port positions.
// Path is extended into both dots so the line visibly connects (no gap).
function elbowPath(x1, y1, x2, y2, portA, portB) {
    const verticalPorts = new Set(["tc", "bc"]);
    const horizontalPorts = new Set(["lc", "rc"]);
    const isSourceVertical = verticalPorts.has(portA);
    const isTargetVertical = verticalPorts.has(portB);
    const isSourceHorizontal = horizontalPorts.has(portA);
    const isTargetHorizontal = horizontalPorts.has(portB);

    let d;

    if (isSourceVertical && isTargetVertical) {
        const midY = (y1 + y2) / 2;
        const extStart = extendPoint(x1, y1, x1, midY, false);
        const extEnd = extendPoint(x2, y2, x2, midY, true);
        d = `M ${extStart.x} ${extStart.y} L ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2} L ${extEnd.x} ${extEnd.y}`;
    } else if (isSourceHorizontal && isTargetHorizontal) {
        const midX = (x1 + x2) / 2;
        const extStart = extendPoint(x1, y1, midX, y1, false);
        const extEnd = extendPoint(x2, y2, midX, y2, true);
        d = `M ${extStart.x} ${extStart.y} L ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2} L ${extEnd.x} ${extEnd.y}`;
    } else if (isSourceVertical && isTargetHorizontal) {
        const extStart = extendPoint(x1, y1, x1, y2, false);
        const extEnd = extendPoint(x2, y2, x1, y2, true);
        d = `M ${extStart.x} ${extStart.y} L ${x1} ${y1} L ${x1} ${y2} L ${x2} ${y2} L ${extEnd.x} ${extEnd.y}`;
    } else if (isSourceHorizontal && isTargetVertical) {
        const extStart = extendPoint(x1, y1, x2, y1, false);
        const extEnd = extendPoint(x2, y2, x2, y1, true);
        d = `M ${extStart.x} ${extStart.y} L ${x1} ${y1} L ${x2} ${y1} L ${x2} ${y2} L ${extEnd.x} ${extEnd.y}`;
    } else {
        const dx = Math.abs(x2 - x1);
        const dy = Math.abs(y2 - y1);
        if (dy > dx) {
            const midY = (y1 + y2) / 2;
            const extStart = extendPoint(x1, y1, x1, midY, false);
            const extEnd = extendPoint(x2, y2, x2, midY, true);
            d = `M ${extStart.x} ${extStart.y} L ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2} L ${extEnd.x} ${extEnd.y}`;
        } else {
            const midX = (x1 + x2) / 2;
            const extStart = extendPoint(x1, y1, midX, y1, false);
            const extEnd = extendPoint(x2, y2, midX, y2, true);
            d = `M ${extStart.x} ${extStart.y} L ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2} L ${extEnd.x} ${extEnd.y}`;
        }
    }
    return d;
}

// SVG chevron for expand indicator
const svgChevronRight = `<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M3 1.5L7 5L3 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const svgChevronDown = `<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 3L5 7L8.5 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Checkbox icon (square outline, color from node) for arch box header
function archCheckboxIcon(color) {
    return `<svg viewBox="0 0 12 12" fill="none"><rect x="1" y="1" width="10" height="10" rx="1.5" stroke="${color}" stroke-width="1.2" fill="none"/></svg>`;
}
// Small checkmark for footer pill
const svgCheckmark = `<svg viewBox="0 0 12 12" width="10" height="10"><path d="M2 6l3 3 5-6" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// Document icon for footer pill
const svgDocument = `<svg viewBox="0 0 12 14" width="10" height="12"><path d="M2 1h6l2 2v10H2V1z" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M8 1v2h2" stroke="currentColor" stroke-width="1.2" fill="none"/></svg>`;

// Create a single box DOM element (no children DOM — all are siblings in canvas)
function createBoxEl(node, x, y, w, h, depth) {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = archExpanded.has(node.id);
    const isSelected = node.id === selectedId;

    const box = document.createElement("div");
    box.className = `arch-box arch-depth-${Math.min(depth, 4)}${isSelected ? " arch-box-selected" : ""}`;
    box.dataset.id = node.id;
    box.style.left = `${x}px`;
    box.style.top = `${y}px`;
    box.style.width = `${w}px`;
    box.style.height = `${h}px`;

    if (hasChildren && isExpanded) {
        box.classList.add("arch-parent");
    }
    if (hasChildren && !isExpanded) {
        box.classList.add("arch-collapsed-parent");
    }

    // Connection dots on the border (9: 4 corners + 4 side midpoints + center) for interfaces
    const dotPositions = [
        "tl", "tc", "tr", "rc", "br", "bc", "bl", "lc", "center"
    ];
    dotPositions.forEach(pos => {
        const dot = document.createElement("div");
        dot.className = `arch-box-dot arch-box-dot-${pos}`;
        dot.dataset.port = pos;
        dot.title = "Drag to connect to another system";
        box.appendChild(dot);
    });

    // Header: checkbox + name + [spacer] + avatar + optional chevron/count/badge
    const header = document.createElement("div");
    header.className = "arch-box-header";

    const checkbox = document.createElement("span");
    checkbox.className = "arch-box-checkbox";
    const boxColor = node.isRoot || depth === 0 ? "#F7931E" : (node.color || "#94a3b8");
    checkbox.innerHTML = archCheckboxIcon(boxColor);

    const name = document.createElement("div");
    name.className = "arch-box-name";
    name.textContent = node.name;

    header.appendChild(checkbox);
    header.appendChild(name);

    const headerRight = document.createElement("div");
    headerRight.className = "arch-box-header-right";
    const avatar = document.createElement("span");
    avatar.className = "arch-box-avatar";
    const owner = node.owner || "—";
    avatar.textContent = owner === "—" ? "?" : owner.charAt(0);
    avatar.title = owner;
    headerRight.appendChild(avatar);

    if (hasChildren) {
        const chevron = document.createElement("span");
        chevron.className = "arch-box-chevron";
        chevron.innerHTML = isExpanded ? svgChevronDown : svgChevronRight;
        headerRight.appendChild(chevron);
    }

    const count = document.createElement("div");
    count.className = "arch-box-count";
    count.textContent = node.count;
    headerRight.appendChild(count);

    if (hasChildren && !isExpanded) {
        const childBadge = document.createElement("div");
        childBadge.className = "arch-box-child-badge";
        childBadge.textContent = `${node.children.length} sub`;
        headerRight.appendChild(childBadge);
    }

    header.appendChild(headerRight);
    box.appendChild(header);

    // Footer with two pills only for leaf blocks (no children)
    if (!hasChildren) {
        const footer = document.createElement("div");
        footer.className = "arch-box-footer";
        const pill1 = document.createElement("span");
        pill1.className = "arch-box-pill";
        pill1.innerHTML = svgCheckmark;
        const pill1Num = document.createElement("span");
        pill1Num.textContent = node.count;
        pill1.appendChild(pill1Num);
        const pill2 = document.createElement("span");
        pill2.className = "arch-box-pill";
        pill2.innerHTML = svgDocument;
        const pill2Num = document.createElement("span");
        pill2Num.textContent = "1";
        pill2.appendChild(pill2Num);
        footer.appendChild(pill1);
        footer.appendChild(pill2);
        box.appendChild(footer);
    }

    return box;
}

// Find a tree node by id (for interface labels)
function findNodeById(node, id) {
    if (node.id === id) return node;
    if (node.children) {
        for (const child of node.children) {
            const found = findNodeById(child, id);
            if (found) return found;
        }
    }
    return null;
}

// Find the parent tree node of the node with the given id (null if root or not found)
function getParentNode(node, targetId, parent = null) {
    if (node.id === targetId) return parent;
    if (node.children) {
        for (const child of node.children) {
            const found = getParentNode(child, targetId, node);
            if (found !== null) return found;
        }
    }
    return null;
}

// Collect all descendant ids for group dragging
function getDescendantIds(node) {
    const ids = [];
    if (node.children) {
        node.children.forEach(child => {
            ids.push(child.id);
            ids.push(...getDescendantIds(child));
        });
    }
    return ids;
}

// Recursively lay out and create box elements, appending to flat list
function layoutNode(node, x, y, depth, canvas) {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = archExpanded.has(node.id);
    const size = node._size || { w: ARCH.LEAF_W, h: ARCH.LEAF_H };

    // Apply persistent offset
    const off = archOffsets[node.id] || { dx: 0, dy: 0 };
    const bx = x + off.dx;
    const by = y + off.dy;

    let boxX = bx, boxY = by;
    // For expanded parents, position the box so it wraps children (same as during drag)
    if (hasChildren && isExpanded && node._baseXs && node._baseYs && node._childSizes) {
        let minChildLeft = Infinity, minChildTop = Infinity;
        node.children.forEach((child, i) => {
            const childSize = node._childSizes[i];
            const childOff = archOffsets[child.id] || { dx: 0, dy: 0 };
            const left = bx + node._baseXs[i] + childOff.dx;
            const top = by + node._baseYs[i] + childOff.dy;
            if (left < minChildLeft) minChildLeft = left;
            if (top < minChildTop) minChildTop = top;
        });
        boxX = minChildLeft - ARCH.PAD;
        boxY = minChildTop - ARCH.HEADER_H - ARCH.PAD;
    }

    const box = createBoxEl(node, boxX, boxY, size.w, size.h, depth);
    canvas.appendChild(box);
    archBoxElements.push({ el: box, node, depth });

    // Layout children inside this box only if expanded (sideways / horizontal)
    if (hasChildren && isExpanded) {
        let cx = bx + ARCH.PAD;

        node.children.forEach(child => {
            const childSize = child._size || { w: ARCH.LEAF_W, h: ARCH.LEAF_H };
            const childY = by + ARCH.HEADER_H + ARCH.PAD + (Math.max(...node._childSizes.map(s => s.h)) - childSize.h) / 2;
            layoutNode(child, cx, childY, depth + 1, canvas);
            cx += childSize.w + ARCH.GAP;
        });
    }
}

// ===== Pan & Zoom State =====
let panX = 0, panY = 0, zoomLevel = 1;
const ZOOM_MIN = 0.3, ZOOM_MAX = 2, ZOOM_STEP = 0.08;

function applyCanvasTransform() {
    const canvas = document.getElementById("archCanvas");
    canvas.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
}

function renderArchitecture() {
    const canvas = document.getElementById("archCanvas");
    canvas.innerHTML = "";
    archBoxElements = [];
    // Reset persistent interface layer refs (DOM was cleared)
    _ifaceLayer = null;
    _ifaceSvg = null;
    _ifacePaths = [];
    _ifacePills = [];

    const root = systemsData[0];
    const topLevel = root ? root.children : [];
    if (topLevel.length === 0) return;

    // Measure pass
    topLevel.forEach(n => measureNode(n));

    // Layout top-level nodes side by side
    let startX = ARCH.PAD * 2;
    const startY = ARCH.PAD * 2;

    topLevel.forEach(node => {
        const size = node._size || { w: ARCH.LEAF_W, h: ARCH.LEAF_H };
        layoutNode(node, startX, startY, 0, canvas);
        startX += size.w + ARCH.TOP_GAP;
    });

    // Set canvas size
    let maxRight = 0, maxBottom = 0;
    archBoxElements.forEach(({ el }) => {
        const r = parseInt(el.style.left) + parseInt(el.style.width);
        const b = parseInt(el.style.top) + parseInt(el.style.height);
        if (r > maxRight) maxRight = r;
        if (b > maxBottom) maxBottom = b;
    });
    canvas.style.width = `${maxRight + ARCH.PAD * 4}px`;
    canvas.style.height = `${maxBottom + ARCH.PAD * 4}px`;

    applyCanvasTransform();
    initArchInteractions();
    renderArchitectureInterfaces();
    updateMinimap();
}

// Persistent interface layer elements (reused across renders to avoid DOM churn)
let _ifaceLayer = null;
let _ifaceSvg = null;
let _ifacePaths = [];  // SVG path elements, one per interface
let _ifacePills = [];  // pill div elements, one per interface

// boxPositionOverrides: optional Map<boxEl, { left, top, width?, height? }> for lag-free updates during drag
function renderArchitectureInterfaces(boxPositionOverrides) {
    const canvas = document.getElementById("archCanvas");
    if (!canvas) return;

    // If no interfaces, remove layer if it exists and bail
    if (archInterfaces.length === 0) {
        if (_ifaceLayer && _ifaceLayer.parentNode) _ifaceLayer.remove();
        _ifaceLayer = null;
        _ifaceSvg = null;
        _ifacePaths = [];
        _ifacePills = [];
        return;
    }

    const cw = parseInt(canvas.style.width) || 800;
    const ch = parseInt(canvas.style.height) || 600;

    // Create layer + SVG once, then reuse
    if (!_ifaceLayer || !_ifaceLayer.parentNode) {
        _ifaceLayer = document.createElement("div");
        _ifaceLayer.className = "arch-interface-layer";
        _ifaceSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        _ifaceSvg.setAttribute("class", "arch-interface-svg");
        _ifaceSvg.setAttribute("preserveAspectRatio", "none");
        _ifaceLayer.appendChild(_ifaceSvg);
        canvas.appendChild(_ifaceLayer);
        _ifacePaths = [];
        _ifacePills = [];
    }

    // Update SVG dimensions if canvas resized
    _ifaceSvg.setAttribute("viewBox", `0 0 ${cw} ${ch}`);
    _ifaceSvg.style.width = cw + "px";
    _ifaceSvg.style.height = ch + "px";

    const root = systemsData[0];
    const count = archInterfaces.length;

    // Grow or shrink path/pill pools to match interface count
    while (_ifacePaths.length < count) {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("class", "arch-interface-line");
        path.setAttribute("fill", "none");
        _ifaceSvg.appendChild(path);
        _ifacePaths.push(path);

        const pill = document.createElement("div");
        pill.className = "arch-interface-pill";
        _ifaceLayer.appendChild(pill);
        _ifacePills.push(pill);
    }
    while (_ifacePaths.length > count) {
        _ifacePaths.pop().remove();
        _ifacePills.pop().remove();
    }

    // When not using overrides, force synchronous layout so box positions are current (lag-proof)
    if (!boxPositionOverrides && canvas.offsetParent) void canvas.offsetHeight;

    // Update positions in-place (no DOM creation)
    archInterfaces.forEach((iface, i) => {
        const srcEntry = archBoxElements.find(b => b.node.id === iface.sourceId);
        const tgtEntry = archBoxElements.find(b => b.node.id === iface.targetId);
        if (!srcEntry || !tgtEntry) {
            _ifacePaths[i].setAttribute("d", "");
            _ifacePills[i].style.display = "none";
            return;
        }

        // Always pick the nearest dot pair to optimize blue line length when systems move
        const best = findBestPortPair(srcEntry.el, tgtEntry.el);
        const portA = best.portA;
        const portB = best.portB;
        iface.sourcePort = portA;
        iface.targetPort = portB;
        const p1 = getDotPositionInCanvas(srcEntry.el, portA, boxPositionOverrides?.get(srcEntry.el));
        const p2 = getDotPositionInCanvas(tgtEntry.el, portB, boxPositionOverrides?.get(tgtEntry.el));

        _ifacePaths[i].setAttribute("d", elbowPath(p1.x, p1.y, p2.x, p2.y, portA, portB));
        _ifacePaths[i].dataset.ifaceIndex = String(i);
        _ifacePaths[i].classList.add("arch-interface-path");

        const midX = (p1.x + p2.x) / 2;
        const midY = (p1.y + p2.y) / 2;
        _ifacePills[i].style.left = midX + "px";
        _ifacePills[i].style.top = midY + "px";
        _ifacePills[i].style.display = "";

        // Only update text if it changed (avoid layout thrash)
        const srcNode = findNodeById(root, iface.sourceId);
        const tgtNode = findNodeById(root, iface.targetId);
        const label = `${srcNode ? srcNode.name : iface.sourceId} → ${tgtNode ? tgtNode.name : iface.targetId}`;
        if (_ifacePills[i].textContent !== label) {
            _ifacePills[i].textContent = label;
        }
    });
}

// RAF-throttled versions for use during drag (hot path)
let _pendingInterfaceRender = false;
function renderArchitectureInterfacesThrottled() {
    if (_pendingInterfaceRender) return;
    _pendingInterfaceRender = true;
    requestAnimationFrame(() => {
        renderArchitectureInterfaces();
        _pendingInterfaceRender = false;
    });
}

let _pendingMinimapUpdate = false;
function updateMinimapThrottled() {
    if (_pendingMinimapUpdate) return;
    _pendingMinimapUpdate = true;
    requestAnimationFrame(() => {
        updateMinimap();
        _pendingMinimapUpdate = false;
    });
}

// ===== Interaction System (pan, box drag, dblclick, zoom, minimap) =====
let _archCleanup = null;

function initArchInteractions() {
    const viewport = document.getElementById("archViewport");
    const canvas = document.getElementById("archCanvas");

    if (_archCleanup) _archCleanup();

    let dragging = null;   // box drag state
    let panning = null;    // canvas pan state
    let connectingFrom = null; // { box, node, port } when dragging from a dot to create an interface
    let previewLineEl = null;  // SVG line shown during connection drag
    let reconnecting = null;   // { ifaceIndex, end: "source"|"target", fixed: {entry, port} } when retargeting an existing interface
    let snapTarget = null;     // { entry, port } current auto-snap target during connection drag
    let highlightedDot = null; // DOM element of currently highlighted snap dot
    function ensurePreviewSvg() {
        const cw = parseInt(canvas.style.width) || 800;
        const ch = parseInt(canvas.style.height) || 600;
        previewLineEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        previewLineEl.setAttribute("class", "arch-interface-preview");
        previewLineEl.setAttribute("viewBox", `0 0 ${cw} ${ch}`);
        previewLineEl.setAttribute("preserveAspectRatio", "none");
        previewLineEl.style.cssText = `position:absolute;left:0;top:0;width:${cw}px;height:${ch}px;pointer-events:none;z-index:1000`;
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("class", "arch-interface-preview-line");
        path.setAttribute("fill", "none");
        previewLineEl.appendChild(path);
        canvas.appendChild(previewLineEl);
    }

    // --- Start retargeting an existing interface by dragging its line ---
    function onPointerDownInterface(e) {
        if (archInterfaces.length === 0) return false;
        const pt = clientToCanvas(e.clientX, e.clientY);
        const hitThreshold = 8 / Math.max(zoomLevel, 0.0001); // ~8px in screen space

        function distPointToSegment(p, a, b) {
            const vx = b.x - a.x, vy = b.y - a.y;
            const wx = p.x - a.x, wy = p.y - a.y;
            const c1 = vx * wx + vy * wy;
            if (c1 <= 0) return Math.hypot(p.x - a.x, p.y - a.y);
            const c2 = vx * vx + vy * vy;
            if (c2 <= c1) return Math.hypot(p.x - b.x, p.y - b.y);
            const t = c1 / c2;
            const px = a.x + t * vx, py = a.y + t * vy;
            return Math.hypot(p.x - px, p.y - py);
        }

        // Parse an SVG path "d" attribute into an array of {x, y} points
        function parsePathPoints(d) {
            if (!d) return [];
            const nums = d.match(/-?[\d.]+/g);
            if (!nums) return [];
            const pts = [];
            for (let j = 0; j < nums.length; j += 2) {
                pts.push({ x: parseFloat(nums[j]), y: parseFloat(nums[j + 1]) });
            }
            return pts;
        }

        // Find closest interface elbow polyline to pointer
        let bestIdx = -1;
        let bestDist = Infinity;
        for (let i = 0; i < archInterfaces.length; i++) {
            const iface = archInterfaces[i];
            const srcEntry = archBoxElements.find(b => b.node.id === iface.sourceId);
            const tgtEntry = archBoxElements.find(b => b.node.id === iface.targetId);
            if (!srcEntry || !tgtEntry) continue;
            // Use same dynamic port pair as the rendered line
            const { portA, portB } = findBestPortPair(srcEntry.el, tgtEntry.el);
            const p1 = getDotPositionInCanvas(srcEntry.el, portA);
            const p2 = getDotPositionInCanvas(tgtEntry.el, portB);
            // Build the same path as rendered and decompose into segments
            const pathD = elbowPath(p1.x, p1.y, p2.x, p2.y, portA, portB);
            const pts = parsePathPoints(pathD);
            let dist = Infinity;
            for (let j = 0; j < pts.length - 1; j++) {
                dist = Math.min(dist, distPointToSegment(pt, pts[j], pts[j + 1]));
            }
            if (dist < bestDist) {
                bestDist = dist;
                bestIdx = i;
            }
        }

        if (bestIdx === -1 || bestDist > hitThreshold) return false;

        const iface = archInterfaces[bestIdx];
        const srcEntry = archBoxElements.find(b => b.node.id === iface.sourceId);
        const tgtEntry = archBoxElements.find(b => b.node.id === iface.targetId);
        if (!srcEntry || !tgtEntry) return false;
        const { portA: hitPortA, portB: hitPortB } = findBestPortPair(srcEntry.el, tgtEntry.el);
        const p1 = getDotPositionInCanvas(srcEntry.el, hitPortA);
        const p2 = getDotPositionInCanvas(tgtEntry.el, hitPortB);
        const d1 = Math.hypot(pt.x - p1.x, pt.y - p1.y);
        const d2 = Math.hypot(pt.x - p2.x, pt.y - p2.y);
        const end = d1 <= d2 ? "source" : "target";
        const fixed = end === "source"
            ? { entry: tgtEntry, port: hitPortB }
            : { entry: srcEntry, port: hitPortA };
        reconnecting = { ifaceIndex: bestIdx, end, fixed };

        if (previewLineEl && previewLineEl.parentNode) previewLineEl.remove();
        ensurePreviewSvg();
        // initialize preview
        const fixedPos = getDotPositionInCanvas(fixed.entry.el, fixed.port);
        const previewPath = previewLineEl.querySelector("path");
        if (previewPath) previewPath.setAttribute("d", elbowPath(fixedPos.x, fixedPos.y, pt.x, pt.y));

        e.preventDefault();
        e.stopPropagation();
        return true;
    }

    // --- Start connection (drag from dot) ---
    function onPointerDownDot(e) {
        const dot = e.target.closest(".arch-box-dot");
        if (!dot) return false;
        const box = dot.closest(".arch-box");
        if (!box || !box.dataset.id) return false;
        const entry = archBoxElements.find(b => b.el === box);
        if (!entry) return false;
        const port = dot.dataset.port || "center";
        const pos = getDotPositionInCanvas(box, port);
        connectingFrom = { box, node: entry.node, port };
        if (previewLineEl && previewLineEl.parentNode) previewLineEl.remove();
        ensurePreviewSvg();
        const path = previewLineEl.querySelector("path");
        if (path) path.setAttribute("d", elbowPath(pos.x, pos.y, pos.x, pos.y));
        e.preventDefault();
        e.stopPropagation();
        return true;
    }

    // --- Box drag (entire box: header + any white space; not when clicking a connection dot) ---
    function onPointerDown(e) {
        // Dots first (they are inside boxes, most specific target)
        if (onPointerDownDot(e)) return;
        // Box drag takes priority over interface retargeting
        const box = e.target.closest(".arch-box");
        if (box) {
            if (!box.dataset.id) return;
            const entry = archBoxElements.find(b => b.el === box);
            if (!entry) return;

            const descIds = getDescendantIds(entry.node);
            const descEls = archBoxElements
                .filter(b => descIds.includes(b.node.id))
                .map(b => ({
                    el: b.el,
                    origLeft: parseInt(b.el.style.left),
                    origTop: parseInt(b.el.style.top),
                }));

            dragging = {
                el: box, node: entry.node,
                startX: e.clientX, startY: e.clientY,
                origLeft: parseInt(box.style.left),
                origTop: parseInt(box.style.top),
                descendants: descEls,
                moved: false,
            };
            box.classList.add("arch-dragging");
            descEls.forEach(d => d.el.classList.add("arch-dragging-child"));
            e.preventDefault();
            e.stopPropagation();
            return;
        }

        // --- Interface retarget (only on empty area, not on boxes) ---
        if (onPointerDownInterface(e)) return;

        // --- Canvas pan (on empty area) ---
        panning = {
            startX: e.clientX, startY: e.clientY,
            origPanX: panX, origPanY: panY,
        };
        viewport.classList.add("panning");
        e.preventDefault();
    }

    function onPointerMove(e) {
        if (reconnecting && previewLineEl) {
            const pt = clientToCanvas(e.clientX, e.clientY);
            const fixedPos = getDotPositionInCanvas(reconnecting.fixed.entry.el, reconnecting.fixed.port);

            // snap to closest box+port (excluding the fixed box)
            const SNAP_RADIUS = 80;
            const closest = findClosestBoxPort(pt, reconnecting.fixed.entry.el);

            if (highlightedDot) {
                highlightedDot.classList.remove("arch-box-dot-snap");
                highlightedDot = null;
            }

            let endX = pt.x, endY = pt.y;
            if (closest.entry && closest.dist < SNAP_RADIUS) {
                snapTarget = { entry: closest.entry, port: closest.port };
                const snapPos = getDotPositionInCanvas(closest.entry.el, closest.port);
                endX = snapPos.x;
                endY = snapPos.y;
                const dotEl = closest.entry.el.querySelector(`.arch-box-dot-${closest.port}`);
                if (dotEl) {
                    dotEl.classList.add("arch-box-dot-snap");
                    highlightedDot = dotEl;
                }
            } else {
                snapTarget = null;
            }

            const fixedPort = reconnecting.fixed.port;
            const snapPort = snapTarget ? snapTarget.port : null;
            const previewPortA = reconnecting.end === "source" ? snapPort : fixedPort;
            const previewPortB = reconnecting.end === "source" ? fixedPort : snapPort;
            const path = previewLineEl.querySelector("path");
            if (path) path.setAttribute("d", elbowPath(fixedPos.x, fixedPos.y, endX, endY, previewPortA, previewPortB));
            return;
        }
        if (connectingFrom && previewLineEl) {
            const pt = clientToCanvas(e.clientX, e.clientY);

            // Auto-snap source port to the closest port on source box toward cursor
            const srcPort = findClosestPort(connectingFrom.box, pt);
            connectingFrom.port = srcPort;
            const start = getDotPositionInCanvas(connectingFrom.box, srcPort);

            // Find closest box+port to snap to (within snap radius)
            const SNAP_RADIUS = 80;
            const closest = findClosestBoxPort(pt, connectingFrom.box);

            // Clear previous highlight
            if (highlightedDot) {
                highlightedDot.classList.remove("arch-box-dot-snap");
                highlightedDot = null;
            }

            let endX, endY;
            if (closest.entry && closest.dist < SNAP_RADIUS) {
                snapTarget = { entry: closest.entry, port: closest.port };
                const snapPos = getDotPositionInCanvas(closest.entry.el, closest.port);
                endX = snapPos.x;
                endY = snapPos.y;
                // Highlight the snap dot
                const dotEl = closest.entry.el.querySelector(`.arch-box-dot-${closest.port}`);
                if (dotEl) {
                    dotEl.classList.add("arch-box-dot-snap");
                    highlightedDot = dotEl;
                }
            } else {
                snapTarget = null;
                endX = pt.x;
                endY = pt.y;
            }

            const snapPortB = snapTarget ? snapTarget.port : null;
            const path = previewLineEl.querySelector("path");
            if (path) path.setAttribute("d", elbowPath(start.x, start.y, endX, endY, srcPort, snapPortB));
            return;
        }
        if (dragging) {
            if (!dragging.moved && (Math.abs(e.clientX - dragging.startX) > 4 || Math.abs(e.clientY - dragging.startY) > 4)) {
                dragging.moved = true;
            }
            const dx = e.clientX - dragging.startX;
            const dy = e.clientY - dragging.startY;
            const curLeft = dragging.origLeft + dx / zoomLevel;
            const curTop = dragging.origTop + dy / zoomLevel;
            dragging.el.style.left = `${curLeft}px`;
            dragging.el.style.top = `${curTop}px`;

            const boxPositionOverrides = new Map();
            boxPositionOverrides.set(dragging.el, {
                left: curLeft,
                top: curTop,
                width: parseInt(dragging.el.style.width) || ARCH.LEAF_W,
                height: parseInt(dragging.el.style.height) || ARCH.LEAF_H
            });
            dragging.descendants.forEach(d => {
                const l = d.origLeft + dx / zoomLevel;
                const t = d.origTop + dy / zoomLevel;
                d.el.style.left = `${l}px`;
                d.el.style.top = `${t}px`;
                boxPositionOverrides.set(d.el, {
                    left: l,
                    top: t,
                    width: parseInt(d.el.style.width) || ARCH.LEAF_W,
                    height: parseInt(d.el.style.height) || ARCH.LEAF_H
                });
            });

            // Resize and reposition parent (and ancestors) so border tightly follows children; top-left is not fixed
            let nodeId = dragging.node.id;
            let parentNode = getParentNode(systemsData[0], nodeId);
            while (parentNode) {
                const parentEntry = archBoxElements.find(b => b.node.id === parentNode.id);
                if (parentEntry && parentNode.children && parentNode.children.length > 0) {
                    const childIds = parentNode.children.map(c => c.id);
                    const childEntries = archBoxElements.filter(b => childIds.includes(b.node.id));
                    if (childEntries.length > 0) {
                        let minLeft = Infinity, minTop = Infinity, maxRight = -Infinity, maxBottom = -Infinity;
                        childEntries.forEach(({ el }) => {
                            const l = parseInt(el.style.left) || 0;
                            const t = parseInt(el.style.top) || 0;
                            const w = parseInt(el.style.width) || ARCH.LEAF_W;
                            const h = parseInt(el.style.height) || ARCH.LEAF_H;
                            if (l < minLeft) minLeft = l;
                            if (t < minTop) minTop = t;
                            if (l + w > maxRight) maxRight = l + w;
                            if (t + h > maxBottom) maxBottom = t + h;
                        });
                        const parentLeft = minLeft - ARCH.PAD;
                        const parentTop = minTop - ARCH.HEADER_H - ARCH.PAD;
                        const parentWidth = (maxRight - minLeft) + ARCH.PAD * 2;
                        const parentHeight = (maxBottom - minTop) + ARCH.HEADER_H + ARCH.PAD * 2;
                        parentEntry.el.style.left = `${parentLeft}px`;
                        parentEntry.el.style.top = `${parentTop}px`;
                        parentEntry.el.style.width = `${parentWidth}px`;
                        parentEntry.el.style.height = `${parentHeight}px`;
                        boxPositionOverrides.set(parentEntry.el, {
                            left: parentLeft,
                            top: parentTop,
                            width: parentWidth,
                            height: parentHeight
                        });
                    }
                }
                nodeId = parentNode.id;
                parentNode = getParentNode(systemsData[0], nodeId);
            }
            renderArchitectureInterfaces(boxPositionOverrides);
            updateMinimap();
            return;
        }
        if (panning) {
            panX = panning.origPanX + (e.clientX - panning.startX);
            panY = panning.origPanY + (e.clientY - panning.startY);
            applyCanvasTransform();
            updateMinimap();
        }
    }

    function onPointerUp(e) {
        if (reconnecting) {
            if (highlightedDot) {
                highlightedDot.classList.remove("arch-box-dot-snap");
                highlightedDot = null;
            }

            let targetEntry = null;
            let targetPort = "center";
            if (snapTarget && snapTarget.entry) {
                targetEntry = snapTarget.entry;
                targetPort = snapTarget.port;
            } else {
                const dot = e.target.closest(".arch-box-dot");
                if (dot) {
                    const targetBox = dot.closest(".arch-box");
                    targetEntry = targetBox ? archBoxElements.find(b => b.el === targetBox) : null;
                    targetPort = dot.dataset.port || "center";
                }
            }

            if (targetEntry) {
                const iface = archInterfaces[reconnecting.ifaceIndex];
                if (iface) {
                    if (reconnecting.end === "source") {
                        iface.sourceId = targetEntry.node.id;
                        iface.sourcePort = targetPort;
                    } else {
                        iface.targetId = targetEntry.node.id;
                        iface.targetPort = targetPort;
                    }
                    renderArchitectureInterfaces();
                }
            }

            if (previewLineEl && previewLineEl.parentNode) previewLineEl.remove();
            previewLineEl = null;
            reconnecting = null;
            snapTarget = null;
            return;
        }
        if (connectingFrom) {
            // Clear highlight
            if (highlightedDot) {
                highlightedDot.classList.remove("arch-box-dot-snap");
                highlightedDot = null;
            }
            // Use auto-snapped target if available, otherwise check if directly on a dot
            let targetEntry = null;
            let targetPort = "center";
            if (snapTarget && snapTarget.entry) {
                targetEntry = snapTarget.entry;
                targetPort = snapTarget.port;
            } else {
                const dot = e.target.closest(".arch-box-dot");
                if (dot) {
                    const targetBox = dot.closest(".arch-box");
                    targetEntry = targetBox ? archBoxElements.find(b => b.el === targetBox) : null;
                    targetPort = dot.dataset.port || "center";
                }
            }
            if (targetEntry && targetEntry.el !== connectingFrom.box) {
                const root = systemsData[0];
                const srcNode = findNodeById(root, connectingFrom.node.id);
                const tgtNode = findNodeById(root, targetEntry.node.id);
                const name = `${srcNode ? srcNode.name : connectingFrom.node.id} -> ${tgtNode ? tgtNode.name : targetEntry.node.id}`;
                const code = `INT-${archInterfaceIdNext}`;
                const now = new Date();
                archInterfaces.push({
                    id: `iface-${archInterfaceIdNext}`,
                    sourceId: connectingFrom.node.id,
                    sourcePort: connectingFrom.port,
                    targetId: targetEntry.node.id,
                    targetPort,
                    code,
                    name,
                    requirementId: null,
                    requirementLabel: null,
                    interfaceType: null,
                    createdAt: now,
                    updatedAt: now
                });
                archInterfaceIdNext++;
                renderArchitectureInterfaces();
            }
            if (previewLineEl && previewLineEl.parentNode) previewLineEl.remove();
            previewLineEl = null;
            connectingFrom = null;
            snapTarget = null;
            return;
        }
        if (dragging) {
            const dx = e.clientX - dragging.startX;
            const dy = e.clientY - dragging.startY;
            const wasClick = !dragging.moved;
            const prev = archOffsets[dragging.node.id] || { dx: 0, dy: 0 };
            archOffsets[dragging.node.id] = { dx: prev.dx + dx / zoomLevel, dy: prev.dy + dy / zoomLevel };
            dragging.el.classList.remove("arch-dragging");
            dragging.descendants.forEach(d => d.el.classList.remove("arch-dragging-child"));
            const nodeId = dragging.node.id;
            dragging = null;
            renderArchitectureInterfaces();
            updateMinimap();
            if (wasClick) {
                selectedId = nodeId;
                // In interfaces mode keep sidebar as interface tree; only update architecture highlight
                if (currentMode !== "interfaces") {
                    const treeContainer = document.getElementById("sidebarTree");
                    if (treeContainer) {
                        treeContainer.innerHTML = "";
                        renderTree(systemsData, 0, treeContainer);
                    }
                    const tableBody = document.getElementById("tableBody");
                    if (tableBody) {
                        tableBody.innerHTML = "";
                        renderTable(systemsData, 0, tableBody);
                    }
                }
                updateArchitectureSelectionOnly();
            }
        }
        if (panning) {
            viewport.classList.remove("panning");
            panning = null;
        }
    }

    // --- Scroll to zoom ---
    function onWheel(e) {
        e.preventDefault();
        const rect = viewport.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        const oldZoom = zoomLevel;
        if (e.deltaY < 0) {
            zoomLevel = Math.min(ZOOM_MAX, zoomLevel + ZOOM_STEP);
        } else {
            zoomLevel = Math.max(ZOOM_MIN, zoomLevel - ZOOM_STEP);
        }

        // Zoom toward cursor
        const scale = zoomLevel / oldZoom;
        panX = mx - scale * (mx - panX);
        panY = my - scale * (my - panY);

        applyCanvasTransform();
        updateMinimap();
    }

    // --- Double-click to expand/collapse ---
    function onDblClick(e) {
        const header = e.target.closest(".arch-box-header");
        if (!header) return;
        const box = header.parentElement;
        if (!box || !box.dataset.id) return;
        const entry = archBoxElements.find(b => b.el === box);
        if (!entry) return;
        const hasChildren = entry.node.children && entry.node.children.length > 0;
        if (!hasChildren) return;

        if (archExpanded.has(entry.node.id)) {
            archExpanded.delete(entry.node.id);
        } else {
            archExpanded.add(entry.node.id);
        }
        renderArchitecture();
        e.preventDefault();
    }

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointerleave", onPointerUp);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("dblclick", onDblClick);

    _archCleanup = () => {
        viewport.removeEventListener("pointerdown", onPointerDown);
        viewport.removeEventListener("pointermove", onPointerMove);
        viewport.removeEventListener("pointerup", onPointerUp);
        viewport.removeEventListener("pointerleave", onPointerUp);
        viewport.removeEventListener("wheel", onWheel);
        viewport.removeEventListener("dblclick", onDblClick);
    };

    // Init minimap drag
    initMinimapDrag();
}

// ===== Minimap =====
function updateMinimap() {
    const minimapEl = document.getElementById("archMinimap");
    const minimapCanvas = document.getElementById("minimapCanvas");
    const viewrect = document.getElementById("minimapViewrect");
    const viewport = document.getElementById("archViewport");
    const canvas = document.getElementById("archCanvas");

    if (!minimapEl || !viewport) return;

    const mmW = minimapEl.clientWidth;
    const mmH = minimapEl.clientHeight;

    // Compute world bounds from all boxes
    let worldW = 100, worldH = 100;
    archBoxElements.forEach(({ el }) => {
        const r = parseInt(el.style.left) + parseInt(el.style.width);
        const b = parseInt(el.style.top) + parseInt(el.style.height);
        if (r > worldW) worldW = r;
        if (b > worldH) worldH = b;
    });
    worldW += ARCH.PAD * 4;
    worldH += ARCH.PAD * 4;

    const scaleX = mmW / worldW;
    const scaleY = mmH / worldH;
    const scale = Math.min(scaleX, scaleY);

    // Draw minimap
    minimapCanvas.width = mmW * 2;  // retina
    minimapCanvas.height = mmH * 2;
    minimapCanvas.style.width = mmW + "px";
    minimapCanvas.style.height = mmH + "px";
    const ctx = minimapCanvas.getContext("2d");
    ctx.scale(2, 2);
    ctx.clearRect(0, 0, mmW, mmH);

    // Draw background
    ctx.fillStyle = "#f5f6f8";
    ctx.fillRect(0, 0, mmW, mmH);

    // Draw boxes
    archBoxElements.forEach(({ el, node, depth }) => {
        const x = parseInt(el.style.left) * scale;
        const y = parseInt(el.style.top) * scale;
        const w = parseInt(el.style.width) * scale;
        const h = parseInt(el.style.height) * scale;

        // Depth-based fill
        const fills = ["#ffffff", "#f0f0f0", "#e4e4e4", "#d8d8d8", "#cccccc"];
        ctx.fillStyle = fills[Math.min(depth, 4)];
        ctx.fillRect(x, y, w, h);

        // Border in node color
        ctx.strokeStyle = node.color || "#999";
        ctx.lineWidth = depth === 0 ? 1.5 : 0.8;
        ctx.strokeRect(x, y, w, h);
    });

    // Draw viewport rectangle
    const vpW = viewport.clientWidth;
    const vpH = viewport.clientHeight;

    const vx = (-panX / zoomLevel) * scale;
    const vy = (-panY / zoomLevel) * scale;
    const vw = (vpW / zoomLevel) * scale;
    const vh = (vpH / zoomLevel) * scale;

    viewrect.style.left = `${vx}px`;
    viewrect.style.top = `${vy}px`;
    viewrect.style.width = `${Math.min(vw, mmW)}px`;
    viewrect.style.height = `${Math.min(vh, mmH)}px`;

    // Store scale for minimap drag
    minimapEl._worldW = worldW;
    minimapEl._worldH = worldH;
    minimapEl._scale = scale;
}

function initMinimapDrag() {
    const minimapEl = document.getElementById("archMinimap");
    const viewrect = document.getElementById("minimapViewrect");
    const viewport = document.getElementById("archViewport");
    let mmDrag = null;

    function onDown(e) {
        const rect = minimapEl.getBoundingClientRect();
        mmDrag = {
            startX: e.clientX, startY: e.clientY,
            origPanX: panX, origPanY: panY,
        };
        e.preventDefault();
        e.stopPropagation();
    }

    function onMove(e) {
        if (!mmDrag) return;
        const scale = minimapEl._scale || 1;
        const dx = e.clientX - mmDrag.startX;
        const dy = e.clientY - mmDrag.startY;
        panX = mmDrag.origPanX - (dx / scale) * zoomLevel;
        panY = mmDrag.origPanY - (dy / scale) * zoomLevel;
        applyCanvasTransform();
        updateMinimap();
    }

    function onUp() {
        mmDrag = null;
    }

    viewrect.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
}

// ===== View Switching =====
function switchView(view) {
    currentView = view;

    // Toggle view containers
    document.getElementById("tableView").classList.toggle("active", view === "table");
    document.getElementById("architectureView").classList.toggle("active", view === "architecture");

    // Toggle button states
    document.querySelectorAll(".view-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.view === view);
    });

    // Update panel title
    const panelTitle = document.querySelector(".panel-title");
    if (view === "architecture") {
        panelTitle.textContent = "Architecture View";
    } else {
        panelTitle.textContent = currentMode === "interfaces" ? "Interfaces" : "Systems Overview";
    }

    // Render architecture if switching to it
    if (view === "architecture") {
        requestAnimationFrame(() => {
            renderArchitecture();
            updateMinimap();
        });
    }
}

// Bind view buttons
document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        switchView(btn.dataset.view);
    });
});

// Re-render architecture on window resize
window.addEventListener("resize", () => {
    if (currentView === "architecture") {
        renderArchitecture();
    }
});

// Update only the selected state on existing architecture boxes (no re-render)
function updateArchitectureSelectionOnly() {
    if (currentView !== "architecture") return;
    document.querySelectorAll(".arch-box").forEach(el => {
        el.classList.toggle("arch-box-selected", el.dataset.id === selectedId);
    });
}

// ===== Rebuild Everything =====
function rebuildAll() {
    const treeContainer = document.getElementById("sidebarTree");
    treeContainer.innerHTML = "";

    if (currentMode === "interfaces") {
        const isInterfaceSelection = archInterfaces.some(i => i.id === selectedId || (i.id + "-req") === selectedId);
        if (!isInterfaceSelection && archInterfaces.length > 0) {
            selectedId = archInterfaces[0].id;
        }
        const interfaceTreeData = buildInterfaceTreeData();
        renderInterfaceTree(interfaceTreeData, 0, treeContainer);
    } else {
        renderTree(systemsData, 0, treeContainer);
    }

    const systemsTable = document.getElementById("systemsTable");
    const interfacesTable = document.getElementById("interfacesTable");
    if (currentMode === "interfaces") {
        if (systemsTable) systemsTable.style.display = "none";
        if (interfacesTable) interfacesTable.style.display = "table";
        renderInterfacesTable();
    } else {
        if (systemsTable) systemsTable.style.display = "table";
        if (interfacesTable) interfacesTable.style.display = "none";
        const tableBody = document.getElementById("tableBody");
        if (tableBody) {
            tableBody.innerHTML = "";
            renderTable(systemsData, 0, tableBody);
        }
    }

    if (currentView === "architecture") {
        renderArchitecture();
    }
}

// ===== Dropdown Selector =====
const dropdownTrigger = document.getElementById("dropdownTrigger");
const dropdownMenu = document.getElementById("dropdownMenu");
const dropdownLabel = document.getElementById("dropdownLabel");
const dropdownItems = document.querySelectorAll(".dropdown-item");

// Map dropdown values to display labels
const dropdownLabels = {
    systems: "Systems",
    requirements: "Requirements",
    interfaces: "Interfaces"
};

dropdownTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dropdownMenu.classList.contains("visible");
    if (isOpen) {
        closeDropdown();
    } else {
        dropdownMenu.classList.add("visible");
        dropdownTrigger.classList.add("open");
    }
});

function closeDropdown() {
    dropdownMenu.classList.remove("visible");
    dropdownTrigger.classList.remove("open");
}

// Update UI based on sidebar mode (show/hide architecture button, search placeholder, panel title)
function updateModeUI() {
    const archBtn = document.querySelector('.view-btn[data-view="architecture"]');
    const searchInput = document.querySelector(".sidebar-search .search-input");
    if (searchInput) {
        searchInput.placeholder = currentMode === "interfaces" ? "Search interfaces..." : "Search systems...";
    }

    if (currentMode === "interfaces") {
        archBtn.style.display = "";
    } else {
        archBtn.style.display = "none";
        // If currently viewing architecture, force back to table
        if (currentView === "architecture") {
            switchView("table");
        }
    }

    const panelTitle = document.querySelector(".panel-title");
    if (panelTitle && currentView === "table") {
        panelTitle.textContent = currentMode === "interfaces" ? "Interfaces" : "Systems Overview";
    }
}

dropdownItems.forEach(item => {
    item.addEventListener("click", () => {
        const value = item.dataset.value;
        dropdownItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
        dropdownLabel.textContent = dropdownLabels[value];
        currentMode = value;
        updateModeUI();
        rebuildAll();
        closeDropdown();
    });
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
    if (!e.target.closest(".sidebar-dropdown")) {
        closeDropdown();
    }
});

// ===== Initial Render =====
rebuildAll();
updateModeUI();
