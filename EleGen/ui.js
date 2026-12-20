// Small application widgets built on the ElementalJS core. The graph code
// updates individual nodes immediately, so mounting preserves existing nodes.
const withEleWidgets = Base => class extends Base {
    constructor(...args) {
        super(...args);
        this.useLevelSystem = false;
        this.render();
        if (typeof this.onClick === "function") this.html.onclick = event => this.onClick(event);
    }

    get htmlEl() { return this.html; }
    get style() { return this.html.style; }

    appendChild(child) {
        if (child instanceof Element) this.html.appendChild(child.html);
        else if (child instanceof Node) this.html.appendChild(child);
        else if (typeof child === "string") {
            const template = document.createElement("template");
            template.innerHTML = child;
            this.html.appendChild(template.content);
        }
        return child;
    }

    set onClick(handler) {
        this.html.onclick = handler;
    }
};

class EleElement extends withEleWidgets(Element) {
    constructor() { super({ tag: "div" }); }
}

class EleLayout extends withEleWidgets(Layout) {
    constructor(direction = "column") {
        super({ classes: [direction] });
    }

    setGrid({ columns, rows, gap }) {
        Object.assign(this.style, { gridTemplateColumns: columns, gridTemplateRows: rows, gap });
    }
}

class EleCard extends withEleWidgets(Card) {
    constructor(width) {
        super();
        if (width) this.style.width = width + "px";
    }
}

class EleText extends EleElement {
    constructor(value) {
        super();
        this.html.textContent = value;
    }
}

class EleBlockLine extends EleElement {
    constructor(direction, start, end) {
        super();
        this.html.classList.add("blockLine");
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        const line = document.createElementNS(svg.namespaceURI, "polyline");
        const middle = [(start.x + end.x) / 2, (start.y + end.y) / 2];
        const points = direction === "v"
            ? [start, { x: start.x, y: middle[1] }, { x: end.x, y: middle[1] }, end]
            : [start, { x: middle[0], y: start.y }, { x: middle[0], y: end.y }, end];
        line.setAttribute("points", points.map(p => `${p.x},${p.y}`).join(" "));
        svg.appendChild(line);
        this.html.appendChild(svg);
    }
}

class EleMenuItem {
    constructor(label, callback) {
        this.label = label;
        this.callback = callback;
    }
}

class EleSearchItem {
    constructor(label) { this.label = label; this.onsearch = null; }
    callback() { this.onsearch?.(this.input?.value || ""); }
}

class EleMenu extends EleElement {
    addHead(label) { this.heading = label; }

    appendChildren(items) {
        this.items = items;
        this.html.classList.add("menu");
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = this.heading;
        details.appendChild(summary);
        const panel = document.createElement("div");
        panel.className = "menuPanel";
        details.appendChild(panel);
        for (const item of items) {
            if (item instanceof EleSearchItem) {
                const form = document.createElement("form");
                item.input = document.createElement("input");
                item.input.type = "search";
                item.input.placeholder = item.label;
                item.input.setAttribute("aria-label", item.label);
                const button = document.createElement("button");
                button.textContent = item.label;
                form.append(item.input, button);
                form.addEventListener("submit", event => {
                    event.preventDefault();
                    this.select(item);
                    details.open = false;
                    item.callback();
                });
                panel.appendChild(form);
            } else {
                const button = document.createElement("button");
                button.textContent = item.label;
                button.addEventListener("click", () => {
                    this.select(item);
                    details.open = false;
                    item.callback();
                });
                panel.appendChild(button);
            }
        }
        this.html.appendChild(details);
    }

    select(item) { this.selected = item; }
}
