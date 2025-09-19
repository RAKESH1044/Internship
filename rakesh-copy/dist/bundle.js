(() => {
  var m = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" fill="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
</svg>`,
    a = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" fill="currentColor" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
</svg>`;
  function c(r, t, e) {
    let s = document.createElement(r);
    return (t && (s.className = t), e && (s.textContent = e), s);
  }
  function u(r) {
    if (!r) return [];
    try {
      let t = JSON.parse(r);
      return Array.isArray(t) ? t : [];
    } catch {
      return [];
    }
  }
  function h(r, t) {
    let e = document.createElement("style");
    ((e.textContent = t), r.appendChild(e));
  }
  function L(r, t) {
    document.addEventListener("click", (e) => {
      r.contains(e.target) || t();
    });
  }
  var p = class extends HTMLElement {
    static get observedAttributes() {
      return ["options", "bg", "hovercolor", "activecolor", "theme"];
    }
    selectedItems = [];
    displayBox;
    optionsList;
    toggleArrow;
    itemWrapper;
    optionLabels = [];
    constructor() {
      super();
      let t = this.attachShadow({ mode: "open" }),
        e = c("div", "dropdown-container"),
        s = c("div", "dropdown");
      ((this.displayBox = c("div", "dropdown-selected")),
        (this.itemWrapper = c("div", "selected-items-wrapper")),
        this.displayBox.appendChild(this.itemWrapper),
        (this.toggleArrow = c("div", "dropdown-arrow")),
        (this.toggleArrow.innerHTML = a),
        this.displayBox.appendChild(this.toggleArrow),
        (this.optionsList = c("div", "dropdown-options")));
      let i = this.getAttribute("options");
      ((this.optionLabels = u(i)),
        this.optionLabels.forEach((l) => {
          let d = c("div", "dropdown-option", l);
          this.optionsList.appendChild(d);
        }));
      let n = c("button", "dropdown-reset", "Reset");
      (s.appendChild(this.displayBox),
        s.appendChild(this.optionsList),
        e.appendChild(s),
        e.appendChild(n),
        t.appendChild(e));
      let o = document.createElement("link");
      (o.setAttribute("rel", "stylesheet"),
        o.setAttribute("href", "./index.css"),
        t.appendChild(o),
        t.appendChild(e));
    }
    connectedCallback() {
      (console.log("Element is Added to the dom"),
        this.updateDisplayText(),
        this.displayBox.addEventListener("click", (o) => {
          o.stopPropagation();
          let l = this.optionsList.classList.toggle("show");
          this.toggleArrow.innerHTML = l ? m : a;
        }),
        this.optionsList.querySelectorAll(".dropdown-option").forEach((o) => {
          let l = o.textContent || "";
          o.addEventListener("click", () => this.toggleOption(l, o));
        }));
      let t = this.shadowRoot?.querySelector(".dropdown-reset");
      (t &&
        t.addEventListener("click", () => {
          ((this.selectedItems = []),
            this.updateDisplayText(),
            this.optionsList.classList.remove("show"),
            (this.toggleArrow.innerHTML = a),
            this.optionsList
              .querySelectorAll(".dropdown-option")
              .forEach((l) => l.classList.remove("selected", "choosen")),
            this.getAttribute("theme") && this.changeMultiSelect());
        }),
        L(this.shadowRoot.host, () => {
          (this.optionsList.classList.remove("show"),
            (this.toggleArrow.innerHTML = a));
        }));
      let e = this.getAttribute("bg");
      e && this.changeBackground(e);
      let s = this.getAttribute("hovercolor");
      s && this.changehoverBackground(s);
      let i = this.getAttribute("activecolor");
      (i && this.changeactiveBackground(i),
        this.getAttribute("theme") === "multi-check" &&
          this.changeMultiSelect());
    }
    updateDisplayText() {
      if (
        ((this.itemWrapper.innerHTML = ""), this.selectedItems.length === 0)
      ) {
        let t = c("span", "", "Select options");
        this.itemWrapper.appendChild(t);
        return;
      }
      this.selectedItems.forEach((t) => {
        let e = c("span", "selected-item", t);
        e.addEventListener("click", (i) => i.stopPropagation());
        let s = c("span", "close-btn", "x");
        ((s.title = `Remove ${t}`),
          s.addEventListener("click", (i) => {
            (i.stopPropagation(), this.removeItem(t, e));
          }),
          e.appendChild(s),
          this.itemWrapper.appendChild(e));
      });
    }
    toggleOption(t, e) {
      let s = this.selectedItems.indexOf(t);
      (s > -1
        ? (this.selectedItems.splice(s, 1),
          e.classList.remove("selected", "choosen"))
        : (this.selectedItems.push(t), e.classList.add("selected", "choosen")),
        this.updateDisplayText());
    }
    changeBackground(t) {
      h(
        this.shadowRoot,
        `.dropdown-option {
        background: ${t};
      } `,
      );
    }
    changehoverBackground(t) {
      h(
        this.shadowRoot,
        `.dropdown-option:hover {
        background: ${t};
      }`,
      );
    }
    changeactiveBackground(t) {
      let e = this.shadowRoot?.querySelector("#active-style");
      (e && e.remove(),
        h(
          this.shadowRoot,
          `.dropdown-option.choosen {
        background: ${t};
      }`,
        ));
    }
    changeMultiSelect() {
      this.optionsList.innerHTML = "";
      let t = c("div", "dropdown-option"),
        e = document.createElement("input");
      ((e.type = "checkbox"),
        (e.className = "option-checkbox select-all-checkbox"),
        (e.checked =
          this.selectedItems.length === this.optionLabels.length &&
          this.optionLabels.length > 0));
      let s = c("span", "", "Select All");
      (t.appendChild(e),
        t.appendChild(s),
        t.addEventListener("click", (i) => {
          i.target.tagName.toLowerCase() !== "input" &&
            ((e.checked = !e.checked), this.toggleSelectAll(e.checked));
        }),
        e.addEventListener("change", (i) => {
          this.toggleSelectAll(e.checked);
        }),
        e.checked && t.classList.add("selected", "choosen"),
        this.optionsList.appendChild(t),
        this.optionLabels.forEach((i) => {
          let n = c("div", "dropdown-option"),
            o = document.createElement("input");
          ((o.type = "checkbox"),
            (o.className = "option-checkbox"),
            (o.checked = this.selectedItems.includes(i)),
            o.addEventListener("change", (d) => {
              (this.toggleOption(i, n),
                (e.checked =
                  this.selectedItems.length === this.optionLabels.length),
                e.checked
                  ? t.classList.add("selected", "choosen")
                  : t.classList.remove("selected", "choosen"));
            }));
          let l = c("span", "", i);
          (n.appendChild(o),
            n.appendChild(l),
            n.addEventListener("click", (d) => {
              d.target.tagName.toLowerCase() !== "input" &&
                ((o.checked = !o.checked),
                this.toggleOption(i, n),
                (e.checked =
                  this.selectedItems.length === this.optionLabels.length),
                e.checked
                  ? t.classList.add("selected", "choosen")
                  : t.classList.remove("selected", "choosen"));
            }),
            o.checked && n.classList.add("selected", "choosen"),
            this.optionsList.appendChild(n));
        }));
    }
    toggleSelectAll(t) {
      (t
        ? (this.selectedItems = [...this.optionLabels])
        : (this.selectedItems = []),
        this.updateDisplayText(),
        this.optionsList.querySelectorAll(".dropdown-option").forEach((e) => {
          let s = e.querySelector("span");
          if (!s) return;
          let i = s.textContent || "",
            n = e.querySelector("input[type='checkbox']");
          if (n) {
            if (i === "Select All") {
              t
                ? (e.classList.add("selected", "choosen"), (n.checked = !0))
                : (e.classList.remove("selected", "choosen"), (n.checked = !1));
              return;
            }
            t
              ? ((n.checked = !0), e.classList.add("selected", "choosen"))
              : ((n.checked = !1), e.classList.remove("selected", "choosen"));
          }
        }));
    }
    removeItem(t, e) {
      let s = this.selectedItems.indexOf(t);
      if (s > -1) {
        (this.selectedItems.splice(s, 1),
          e.remove(),
          this.optionsList.querySelectorAll(".dropdown-option").forEach((o) => {
            let l = o.querySelector("span");
            if (!l) return;
            if ((l.textContent || "") === t) {
              o.classList.remove("selected", "choosen");
              let g = o.querySelector("input[type='checkbox']");
              g && (g.checked = !1);
            }
          }));
        let i = this.optionsList.querySelector(".select-all-checkbox"),
          n = this.optionsList.querySelectorAll(".dropdown-option")[0];
        i && n && ((i.checked = !1), n.classList.remove("selected", "choosen"));
      }
      this.updateDisplayText();
    }
  };
  customElements.define("multi-dropdown", p);
})();
