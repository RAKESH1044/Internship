import { svgUp, svgDown } from "../rakesh-copy/utils/svg";
import {
  createEl,
  parseOptions,
  addStyles,
  closeOnOutsideClick,
} from "../rakesh-copy/utils/utils";

class MultiDropdown extends HTMLElement {
  static get observedAttributes() {
    return ["options", "bg", "hovercolor", "activecolor", "theme"];
  }
  private selectedItems: string[] = [];
  private displayBox: HTMLElement;
  private optionsList: HTMLElement;
  private toggleArrow: HTMLElement;
  private itemWrapper: HTMLElement;
  private optionLabels: string[] = [];

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });

    const wrapper = createEl("div", "dropdown-container");
    const dropdownBox = createEl("div", "dropdown");

    this.displayBox = createEl("div", "dropdown-selected");
    this.itemWrapper = createEl("div", "selected-items-wrapper");
    this.displayBox.appendChild(this.itemWrapper);

    this.toggleArrow = createEl("div", "dropdown-arrow");
    this.toggleArrow.innerHTML = svgDown;
    this.displayBox.appendChild(this.toggleArrow);

    this.optionsList = createEl("div", "dropdown-options");

    const optionsAttr = this.getAttribute("options");
    this.optionLabels = parseOptions(optionsAttr);

    this.optionLabels.forEach((label) => {
      const optionItem = createEl("div", "dropdown-option", label);
      this.optionsList.appendChild(optionItem);
    });

    const resetButton = createEl("button", "dropdown-reset", "Reset");
    dropdownBox.appendChild(this.displayBox);
    dropdownBox.appendChild(this.optionsList);
    wrapper.appendChild(dropdownBox);
    wrapper.appendChild(resetButton);
    shadow.appendChild(wrapper);

    const styleLink = document.createElement("link");
    styleLink.setAttribute("rel", "stylesheet");
    styleLink.setAttribute("href", "./index.css");
    shadow.appendChild(styleLink);
    shadow.appendChild(wrapper);
  }

  connectedCallback() {
    console.log("Element is Added to the dom");
    this.updateDisplayText();

    this.displayBox.addEventListener("click", (e) => {
      e.stopPropagation();
      const isVisible = this.optionsList.classList.toggle("show");
      this.toggleArrow.innerHTML = isVisible ? svgUp : svgDown;
    });

    this.optionsList.querySelectorAll(".dropdown-option").forEach((opt) => {
      const label = opt.textContent || "";
      opt.addEventListener("click", () =>
        this.toggleOption(label, opt as HTMLElement),
      );
    });

    const resetBtn = this.shadowRoot?.querySelector(
      ".dropdown-reset",
    ) as HTMLElement;
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        this.selectedItems = [];
        this.updateDisplayText();
        this.optionsList.classList.remove("show");
        this.toggleArrow.innerHTML = svgDown;
        this.optionsList
          .querySelectorAll(".dropdown-option")
          .forEach((opt) => opt.classList.remove("selected", "choosen"));

        const multiselect = this.getAttribute("theme");
        if (multiselect) this.changeMultiSelect();
      });
    }

    closeOnOutsideClick(this.shadowRoot!.host as HTMLElement, () => {
      this.optionsList.classList.remove("show");
      this.toggleArrow.innerHTML = svgDown;
    });

    const bg = this.getAttribute("bg");
    if (bg) this.changeBackground(bg);

    const hoverbg = this.getAttribute("hovercolor");
    if (hoverbg) this.changehoverBackground(hoverbg);

    const activebg = this.getAttribute("activecolor");
    if (activebg) this.changeactiveBackground(activebg);

    const multiselect = this.getAttribute("theme");
    if (multiselect === "multi-check") this.changeMultiSelect();
  }

  private updateDisplayText() {
    this.itemWrapper.innerHTML = "";

    if (this.selectedItems.length === 0) {
      const placeholder = createEl("span", "", "Select options");
      this.itemWrapper.appendChild(placeholder);
      return;
    }

    this.selectedItems.forEach((label) => {
      const itemSpan = createEl("span", "selected-item", label);
      itemSpan.addEventListener("click", (e) => e.stopPropagation());

      const closeBtn = createEl("span", "close-btn", "x");
      closeBtn.title = `Remove ${label}`;
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.removeItem(label, itemSpan);
      });

      itemSpan.appendChild(closeBtn);
      this.itemWrapper.appendChild(itemSpan);
    });
  }

  private toggleOption(label: string, optionItem: HTMLElement) {
    const idx = this.selectedItems.indexOf(label);
    if (idx > -1) {
      this.selectedItems.splice(idx, 1);
      optionItem.classList.remove("selected", "choosen");
    } else {
      this.selectedItems.push(label);
      optionItem.classList.add("selected", "choosen");
    }
    this.updateDisplayText();
  }

  changeBackground(bg: string): void {
    addStyles(
      this.shadowRoot!,
      `.dropdown-option {
        background: ${bg};
      } `,
    );
  }

  changehoverBackground(bg: string): void {
    addStyles(
      this.shadowRoot!,
      `.dropdown-option:hover {
        background: ${bg};
      }`,
    );
  }

  changeactiveBackground(bg: string): void {
    const existing = this.shadowRoot?.querySelector("#active-style");
    if (existing) existing.remove();

    addStyles(
      this.shadowRoot!,
      `.dropdown-option.choosen {
        background: ${bg};
      }`,
    );
  }

  changeMultiSelect(): void {
    this.optionsList.innerHTML = "";

    const selectAllItem = createEl("div", "dropdown-option");
    const selectAllCheckbox = document.createElement("input");
    selectAllCheckbox.type = "checkbox";
    selectAllCheckbox.className = "option-checkbox select-all-checkbox";
    selectAllCheckbox.checked =
      this.selectedItems.length === this.optionLabels.length &&
      this.optionLabels.length > 0;

    const selectAllLabel = createEl("span", "", "Select All");
    selectAllItem.appendChild(selectAllCheckbox);
    selectAllItem.appendChild(selectAllLabel);
    selectAllItem.addEventListener("click", (e) => {
      if ((e.target as HTMLElement).tagName.toLowerCase() === "input") return;
      selectAllCheckbox.checked = !selectAllCheckbox.checked;
      this.toggleSelectAll(selectAllCheckbox.checked);
    });

    selectAllCheckbox.addEventListener("change", (e) => {
      this.toggleSelectAll(selectAllCheckbox.checked);
    });

    if (selectAllCheckbox.checked) {
      selectAllItem.classList.add("selected", "choosen");
    }

    this.optionsList.appendChild(selectAllItem);

    this.optionLabels.forEach((label) => {
      const optionItem = createEl("div", "dropdown-option");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "option-checkbox";
      checkbox.checked = this.selectedItems.includes(label);

      checkbox.addEventListener("change", (e) => {
        this.toggleOption(label, optionItem);
        selectAllCheckbox.checked =
          this.selectedItems.length === this.optionLabels.length;

        if (selectAllCheckbox.checked) {
          selectAllItem.classList.add("selected", "choosen");
        } else {
          selectAllItem.classList.remove("selected", "choosen");
        }
      });

      const labelSpan = createEl("span", "", label);

      optionItem.appendChild(checkbox);
      optionItem.appendChild(labelSpan);

      optionItem.addEventListener("click", (e) => {
        if ((e.target as HTMLElement).tagName.toLowerCase() === "input") return;
        checkbox.checked = !checkbox.checked;
        this.toggleOption(label, optionItem);
        selectAllCheckbox.checked =
          this.selectedItems.length === this.optionLabels.length;
        if (selectAllCheckbox.checked) {
          selectAllItem.classList.add("selected", "choosen");
        } else {
          selectAllItem.classList.remove("selected", "choosen");
        }
      });

      if (checkbox.checked) {
        optionItem.classList.add("selected", "choosen");
      }

      this.optionsList.appendChild(optionItem);
    });
  }

  private toggleSelectAll(selectAll: boolean): void {
    if (selectAll) {
      this.selectedItems = [...this.optionLabels];
    } else {
      this.selectedItems = [];
    }
    this.updateDisplayText();

    this.optionsList.querySelectorAll(".dropdown-option").forEach((opt) => {
      const labelSpan = opt.querySelector("span");
      if (!labelSpan) return;
      const label = labelSpan.textContent || "";

      const checkbox = opt.querySelector(
        "input[type='checkbox']",
      ) as HTMLInputElement;
      if (!checkbox) return;

      if (label === "Select All") {
        if (selectAll) {
          opt.classList.add("selected", "choosen");
          checkbox.checked = true;
        } else {
          opt.classList.remove("selected", "choosen");
          checkbox.checked = false;
        }
        return;
      }

      if (selectAll) {
        checkbox.checked = true;
        opt.classList.add("selected", "choosen");
      } else {
        checkbox.checked = false;
        opt.classList.remove("selected", "choosen");
      }
    });
  }

  private removeItem(label: string, itemSpan: HTMLElement) {
    const idx = this.selectedItems.indexOf(label);
    if (idx > -1) {
      this.selectedItems.splice(idx, 1);
      itemSpan.remove();
      this.optionsList.querySelectorAll(".dropdown-option").forEach((opt) => {
        const labelSpan = opt.querySelector("span");
        if (!labelSpan) return;
        const optionLabel = labelSpan.textContent || "";

        if (optionLabel === label) {
          opt.classList.remove("selected", "choosen");

          const checkbox = opt.querySelector(
            "input[type='checkbox']",
          ) as HTMLInputElement;
          if (checkbox) checkbox.checked = false;
        }
      });

      const selectAllCheckbox = this.optionsList.querySelector(
        ".select-all-checkbox",
      ) as HTMLInputElement;
      const selectAllOption =
        this.optionsList.querySelectorAll(".dropdown-option")[0];

      if (selectAllCheckbox && selectAllOption) {
        selectAllCheckbox.checked = false;
        selectAllOption.classList.remove("selected", "choosen");
      }
    }

    this.updateDisplayText();
  }
}

customElements.define("multi-dropdown", MultiDropdown);
