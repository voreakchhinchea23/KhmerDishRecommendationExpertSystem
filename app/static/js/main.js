document.addEventListener("DOMContentLoaded", () => {
  initPasswordFeedback();
  initIngredientPicker();
  initDishCatalog();
  initDishEditor();
});

function initIngredientPicker() {
  const form = document.querySelector("#ingredientForm");
  if (!form) return;

  const checkboxes = [...form.querySelectorAll('input[name="ingredients"]')];
  const selectedList = document.querySelector("#selectedIngredients");
  const emptySelection = document.querySelector("#emptySelection");
  const selectedCount = document.querySelector("#selectedCount");
  const clearButton = document.querySelector("#clearSelections");
  const findButton = document.querySelector("#findDishesButton");
  const search = document.querySelector("#ingredientSearch");
  const tabs = [...document.querySelectorAll("#categoryTabs button")];
  const sections = [...document.querySelectorAll(".ingredient-section")];
  const noResults = document.querySelector("#noSearchResults");
  const maxSelections = 20;

  const renderSelections = () => {
    const selected = checkboxes.filter((checkbox) => checkbox.checked);
    selectedList.querySelectorAll(".selected-chip").forEach((chip) => chip.remove());
    emptySelection.hidden = selected.length > 0;

    selected.forEach((checkbox, index) => {
      const chip = document.createElement("div");
      chip.className = "selected-chip";
      chip.innerHTML = `
        <span class="chip-number">${index + 1}</span>
        <span>${escapeHtml(checkbox.dataset.label)}</span>
        <button type="button" aria-label="លុប ${escapeHtml(checkbox.dataset.label)}">
          <i class="fa-solid fa-xmark"></i>
        </button>`;
      chip.querySelector("button").addEventListener("click", () => {
        checkbox.checked = false;
        checkbox.dispatchEvent(new Event("change", { bubbles: true }));
      });
      selectedList.appendChild(chip);
    });

    selectedCount.textContent = selected.length;
    clearButton.disabled = selected.length === 0;
    findButton.disabled = selected.length === 0;
    const atLimit = selected.length >= maxSelections;
    checkboxes.forEach((checkbox) => {
      const item = checkbox.closest(".ingredient-item");
      checkbox.disabled = atLimit && !checkbox.checked;
      item.classList.toggle("is-disabled", checkbox.disabled);
    });
  };

  checkboxes.forEach((checkbox) => checkbox.addEventListener("change", renderSelections));
  clearButton.addEventListener("click", () => {
    checkboxes.forEach((checkbox) => { checkbox.checked = false; });
    renderSelections();
  });

  tabs.forEach((tab) => tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    search.value = "";
    const category = tab.dataset.category;
    sections.forEach((section) => {
      section.hidden = category !== "all" && section.dataset.category !== category;
      section.querySelectorAll(".ingredient-item").forEach((item) => { item.hidden = false; });
    });
    noResults.hidden = true;
  }));

  search.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase();
    tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.category === "all"));
    let visibleItems = 0;
    sections.forEach((section) => {
      let sectionMatches = 0;
      section.querySelectorAll(".ingredient-item").forEach((item) => {
        const matches = !query || item.dataset.name.includes(query);
        item.hidden = !matches;
        if (matches) sectionMatches += 1;
      });
      section.hidden = sectionMatches === 0;
      visibleItems += sectionMatches;
    });
    noResults.hidden = visibleItems !== 0;
  });

  document.querySelectorAll("[data-scroll-to]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.scrollTo);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => search.focus({ preventScroll: true }), 550);
    });
  });

  renderSelections();
  if (document.querySelector("#results")) {
    window.setTimeout(() => document.querySelector("#results").scrollIntoView({ behavior: "smooth" }), 150);
  }
}

function initPasswordFeedback() {
  const password = document.querySelector('input[name="password"]');
  if (!password) return;
  password.addEventListener("input", () => {
    const message = document.querySelector("#passwordHelp");
    if (!message) return;
    const value = password.value;
    const strong = value.length >= 8 && /[A-Z]/.test(value) && /[a-z]/.test(value)
      && /[0-9]/.test(value) && /[^A-Za-z0-9]/.test(value);
    message.textContent = strong
      ? "Strong password ✅"
      : "Use at least 8 characters with uppercase, lowercase, a number, and a symbol.";
    message.className = strong ? "form-text text-success" : "form-text text-danger";
  });
}

function initDishCatalog() {
  const search = document.querySelector("#dishSearch");
  if (!search) return;
  const cards = [...document.querySelectorAll("#dishCatalog .catalog-card")];
  const count = document.querySelector("#dishCount");
  const empty = document.querySelector("#dishSearchEmpty");

  search.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const matches = !query || card.dataset.search.includes(query);
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    count.textContent = `${visible} មុខម្ហូប`;
    empty.hidden = visible !== 0;
  });
}

function initDishEditor() {
  const form = document.querySelector("#dishEditorForm");
  if (!form) return;

  const checkboxes = [...form.querySelectorAll('input[name="ingredients"]')];
  const selectedList = document.querySelector("#editorSelectedList");
  const selectedEmpty = document.querySelector("#editorSelectedEmpty");
  const selectedCount = document.querySelector("#editorSelectedCount");
  const ingredientSearch = document.querySelector("#editorIngredientSearch");
  const groups = [...form.querySelectorAll(".editor-ingredient-group")];
  const recipe = form.querySelector('textarea[name="recipe_text"]');
  const stepCount = document.querySelector("#recipeStepCount");
  const imageInput = form.querySelector('input[name="image"]');
  const imagePreview = document.querySelector("#dishImagePreview");
  const imageFileName = document.querySelector("#imageFileName");

  const renderSelected = () => {
    const selected = checkboxes.filter((item) => item.checked);
    selectedList.querySelectorAll(".editor-selected-chip").forEach((chip) => chip.remove());
    selectedEmpty.hidden = selected.length > 0;
    selectedCount.textContent = selected.length;
    selected.forEach((checkbox) => {
      const chip = document.createElement("span");
      chip.className = "editor-selected-chip";
      chip.innerHTML = `${escapeHtml(checkbox.dataset.label)}<button type="button" aria-label="លុប ${escapeHtml(checkbox.dataset.label)}"><i class="fa-solid fa-xmark"></i></button>`;
      chip.querySelector("button").addEventListener("click", () => {
        checkbox.checked = false;
        checkbox.dispatchEvent(new Event("change", { bubbles: true }));
      });
      selectedList.appendChild(chip);
    });
  };

  checkboxes.forEach((checkbox) => checkbox.addEventListener("change", renderSelected));
  ingredientSearch.addEventListener("input", () => {
    const query = ingredientSearch.value.trim().toLocaleLowerCase();
    groups.forEach((group) => {
      let visible = 0;
      group.querySelectorAll(".editor-ingredient").forEach((item) => {
        const matches = !query || item.dataset.name.includes(query);
        item.hidden = !matches;
        if (matches) visible += 1;
      });
      group.hidden = visible === 0;
    });
  });

  const updateStepCount = () => {
    const lines = recipe.value.split(/\n+/).map((line) => line.trim()).filter(Boolean);
    stepCount.textContent = lines.length || (recipe.value.trim() ? 1 : 0);
  };
  recipe.addEventListener("input", updateStepCount);

  imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      imagePreview.style.backgroundImage = `url("${reader.result}")`;
      imageFileName.textContent = file.name;
    });
    reader.readAsDataURL(file);
  });

  renderSelected();
  updateStepCount();
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value || "";
  return element.innerHTML;
}
