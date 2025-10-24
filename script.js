class ColorPuzzleGame {
  constructor() {
    this.baseColors = [
      { color: "#FF6B6B", name: { ru: "Красный", en: "Red" } },
      { color: "#4ECDC4", name: { ru: "Бирюзовый", en: "Turquoise" } },
      { color: "#45B7D1", name: { ru: "Голубой", en: "Blue" } },
      { color: "#96CEB4", name: { ru: "Зеленый", en: "Green" } },
      { color: "#FFEAA7", name: { ru: "Желтый", en: "Yellow" } },
      { color: "#DDA0DD", name: { ru: "Фиолетовый", en: "Purple" } },
      { color: "#FFFFFF", name: { ru: "Белый", en: "White" } },
    ];

    this.colorRecipes = [
      // Основные смешивания
      {
        color1: "#FF6B6B",
        color2: "#FFEAA7",
        result: "#FFA500",
        name: { ru: "Оранжевый", en: "Orange" },
      },
      {
        color1: "#45B7D1",
        color2: "#FFEAA7",
        result: "#32CD32",
        name: { ru: "Лаймовый", en: "Lime" },
      },
      {
        color1: "#FF6B6B",
        color2: "#DDA0DD",
        result: "#C71585",
        name: { ru: "Пурпурный", en: "Magenta" },
      },
      {
        color1: "#4ECDC4",
        color2: "#96CEB4",
        result: "#20B2AA",
        name: { ru: "Морской волны", en: "Sea Green" },
      },
      // Новые смешивания
      {
        color1: "#FF6B6B",
        color2: "#4ECDC4",
        result: "#B86B9F",
        name: { ru: "Розово-сиреневый", en: "Pink Lilac" },
      },
      {
        color1: "#FFEAA7",
        color2: "#DDA0DD",
        result: "#EBC7E8",
        name: { ru: "Светло-лавандовый", en: "Light Lavender" },
      },
      {
        color1: "#96CEB4",
        color2: "#45B7D1",
        result: "#6BC1B8",
        name: { ru: "Мятно-голубой", en: "Mint Blue" },
      },
      {
        color1: "#FF6B6B",
        color2: "#96CEB4",
        result: "#CA9B7A",
        name: { ru: "Теплый беж", en: "Warm Beige" },
      },
      {
        color1: "#4ECDC4",
        color2: "#DDA0DD",
        result: "#96C1D7",
        name: { ru: "Нежно-голубой", en: "Soft Blue" },
      },
      {
        color1: "#FFEAA7",
        color2: "#FFFFFF",
        result: "#FFF4D4",
        name: { ru: "Кремовый", en: "Cream" },
      },
      {
        color1: "#DDA0DD",
        color2: "#FFFFFF",
        result: "#EED5EE",
        name: { ru: "Бледно-сиреневый", en: "Pale Lilac" },
      },
      {
        color1: "#45B7D1",
        color2: "#FFFFFF",
        result: "#9AD4E3",
        name: { ru: "Светло-голубой", en: "Light Blue" },
      },
      {
        color1: "#96CEB4",
        color2: "#FFFFFF",
        result: "#C3E6D3",
        name: { ru: "Светло-зеленый", en: "Light Green" },
      },
      {
        color1: "#FFA500",
        color2: "#45B7D1",
        result: "#A2C46B",
        name: { ru: "Салатовый", en: "Lettuce Green" },
      },
      {
        color1: "#32CD32",
        color2: "#DDA0DD",
        result: "#87C087",
        name: { ru: "Мятно-зеленый", en: "Mint Green" },
      },
      {
        color1: "#C71585",
        color2: "#FFEAA7",
        result: "#D47FA6",
        name: { ru: "Розово-персиковый", en: "Pink Peach" },
      },
      {
        color1: "#20B2AA",
        color2: "#FF6B6B",
        result: "#8F8E8E",
        name: { ru: "Серо-розовый", en: "Gray Pink" },
      },
      {
        color1: "#B86B9F",
        color2: "#FFEAA7",
        result: "#D9A7C7",
        name: { ru: "Пастельно-розовый", en: "Pastel Pink" },
      },
      {
        color1: "#EBC7E8",
        color2: "#96CEB4",
        result: "#C1D8C3",
        name: { ru: "Пыльно-зеленый", en: "Dusty Green" },
      },
      {
        color1: "#6BC1B8",
        color2: "#FF6B6B",
        result: "#B8968A",
        name: { ru: "Теплый серый", en: "Warm Gray" },
      },
    ];

    this.humanPixelArt = [
      "#FFFFFF",
      "#FFFFFF",
      "#FF6B6B",
      "#FF6B6B",
      "#FF6B6B",
      "#FF6B6B",
      "#FFFFFF",
      "#FFFFFF",
      "#FFFFFF",
      "#FF6B6B",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#FF6B6B",
      "#FFFFFF",
      "#FF6B6B",
      "#4ECDC4",
      "#FFEAA7",
      "#4ECDC4",
      "#4ECDC4",
      "#FFEAA7",
      "#4ECDC4",
      "#FF6B6B",
      "#FF6B6B",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#FF6B6B",
      "#FF6B6B",
      "#4ECDC4",
      "#DDA0DD",
      "#DDA0DD",
      "#DDA0DD",
      "#DDA0DD",
      "#4ECDC4",
      "#FF6B6B",
      "#FF6B6B",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#FF6B6B",
      "#FFFFFF",
      "#FF6B6B",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#4ECDC4",
      "#FF6B6B",
      "#FFFFFF",
      "#FFFFFF",
      "#FFFFFF",
      "#FF6B6B",
      "#FF6B6B",
      "#FF6B6B",
      "#FF6B6B",
      "#FFFFFF",
      "#FFFFFF",
    ];

    this.availableColors = [...this.baseColors];
    this.selectedColor = null;
    this.moves = 0;
    this.startTime = null;
    this.timerInterval = null;
    this.isGameCompleted = false;
    this.mixSlots = { slot1: null, slot2: null };
    this.gridSize = 4;
    this.currentMode = "random";
    this.currentLanguage = "ru";
    this.isMusicPlaying = false;
    this.isDarkTheme = false;

    this.translations = {
      ru: {
        title: "🎨 Цветовая комбинация",
        subtitle: "Соберите узор в соответствии с образцом",
        selectSize: "Выберите размер поля:",
        humanButton: "👤 Человек 8×8",
        pattern: "Образец",
        gameField: "Игровое поле",
        colorPalette: "Палитра цветов",
        mixButton: "Смешать",
        checkButton: "Проверить",
        newGameButton: "Новая игра",
        hintButton: "Подсказка",
        movesLabel: "Ходы:",
        timeLabel: "Время:",
        colorsLabel: "Цвета:",
        howToPlay: "Как играть:",
        instructionsText:
          "Выберите цвет из палитры и кликните на ячейку игрового поля, чтобы закрасить её. Для получения новых цветов перетащите два цвета в слоты смешивания!",
        newGameMessage: "Новая игра началась! Удачи!",
        humanGameMessage:
          "Нарисуйте человечка! Используйте цвета из палитры 👤",
        successMessage: "Поздравляем! Вы успешно собрали узор! 🎉",
        humanSuccessMessage: "Поздравляем! Вы нарисовали человечка! 👤🎉",
        continueMessage: "Продолжайте собирать узор!",
        alreadySolved: "Пазл уже решен! 🎉",
        hintMessage: "Подсказка: посмотрите на подсвеченные ячейки",
        mixError: "Выберите два цвета для смешивания!",
        sameColorError: "Выберите разные цвета для смешивания!",
        newColorMessage: "Поздравляем! Вы создали новый цвет: ",
        colorExistsMessage: "Этот цвет уже есть в вашей палитре!",
        cannotMixMessage: "Эти цвета нельзя смешать",
      },
      en: {
        title: "🎨 Color Puzzle",
        subtitle: "Match the pattern according to the sample",
        selectSize: "Select field size:",
        humanButton: "👤 Human 8×8",
        pattern: "Pattern",
        gameField: "Game Field",
        colorPalette: "Color Palette",
        mixButton: "Mix",
        checkButton: "Check",
        newGameButton: "New Game",
        hintButton: "Hint",
        movesLabel: "Moves:",
        timeLabel: "Time:",
        colorsLabel: "Colors:",
        howToPlay: "How to play:",
        instructionsText:
          "Select a color from the palette and click on a game field cell to fill it. To get new colors, drag two colors to the mixing slots!",
        newGameMessage: "New game started! Good luck!",
        humanGameMessage: "Draw a human! Use colors from the palette 👤",
        successMessage:
          "Congratulations! You successfully completed the pattern! 🎉",
        humanSuccessMessage: "Congratulations! You drew a human! 👤🎉",
        continueMessage: "Continue assembling the pattern!",
        alreadySolved: "Puzzle already solved! 🎉",
        hintMessage: "Hint: look at the highlighted cells",
        mixError: "Select two colors to mix!",
        sameColorError: "Select different colors to mix!",
        newColorMessage: "Congratulations! You created a new color: ",
        colorExistsMessage: "This color is already in your palette!",
        cannotMixMessage: "These colors cannot be mixed",
      },
    };

    this.init();
  }

  init() {
    this.setupTheme();
    this.setupMusicControl();
    this.setupLanguageSelector();
    this.setupSizeSelector();
    this.createTargetPattern();
    this.createGameGrid();
    this.createColorPalette();
    this.setupEventListeners();
    this.startTimer();
    this.updateStats();
  }

  setupTheme() {
    this.themeBtn = document.getElementById("theme-btn");

    // Проверяем сохраненную тему в localStorage
    const savedTheme = localStorage.getItem("colorPuzzleTheme");
    if (savedTheme === "dark") {
      this.isDarkTheme = true;
      document.body.classList.add("dark-theme");
      this.themeBtn.textContent = "☀️";
      this.themeBtn.title =
        this.currentLanguage === "ru" ? "Светлая тема" : "Light theme";
    }

    this.themeBtn.addEventListener("click", () => {
      this.toggleTheme();
    });
  }

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;

    if (this.isDarkTheme) {
      document.body.classList.add("dark-theme");
      this.themeBtn.textContent = "☀️";
      this.themeBtn.title =
        this.currentLanguage === "ru" ? "Светлая тема" : "Light theme";
      localStorage.setItem("colorPuzzleTheme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      this.themeBtn.textContent = "🌙";
      this.themeBtn.title =
        this.currentLanguage === "ru" ? "Тёмная тема" : "Dark theme";
      localStorage.setItem("colorPuzzleTheme", "light");
    }
  }

  setupMusicControl() {
    this.musicBtn = document.getElementById("music-btn");
    this.backgroundMusic = document.getElementById("background-music");

    this.musicBtn.addEventListener("click", () => {
      this.toggleMusic();
    });

    this.backgroundMusic.volume = 0.3;
  }

  toggleMusic() {
    if (this.isMusicPlaying) {
      this.pauseMusic();
    } else {
      this.playMusic();
    }
  }

  playMusic() {
    const playPromise = this.backgroundMusic.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.isMusicPlaying = true;
          this.musicBtn.classList.add("playing");
          this.musicBtn.classList.remove("muted");
          this.musicBtn.title =
            this.currentLanguage === "ru" ? "Выключить музыку" : "Mute music";
        })
        .catch((error) => {
          console.log("Автовоспроизведение заблокировано:", error);
          this.musicBtn.classList.add("muted");
          this.musicBtn.title =
            this.currentLanguage === "ru"
              ? "Автовоспроизведение заблокировано"
              : "Autoplay blocked";
        });
    }
  }

  pauseMusic() {
    this.backgroundMusic.pause();
    this.isMusicPlaying = false;
    this.musicBtn.classList.remove("playing");
    this.musicBtn.title =
      this.currentLanguage === "ru" ? "Включить музыку" : "Play music";
  }

  setupLanguageSelector() {
    const langButtons = document.querySelectorAll(".lang-btn");
    langButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        const lang = e.target.dataset.lang;
        this.changeLanguage(lang);

        langButtons.forEach((btn) => btn.classList.remove("active"));
        e.target.classList.add("active");
      });
    });
  }

  changeLanguage(lang) {
    this.currentLanguage = lang;
    document.documentElement.lang = lang;
    this.updateTexts();
    this.createColorPalette();
    this.setupMixing();

    // Обновляем подсказки кнопок
    if (this.isMusicPlaying) {
      this.musicBtn.title =
        this.currentLanguage === "ru" ? "Выключить музыку" : "Mute music";
    } else {
      this.musicBtn.title =
        this.currentLanguage === "ru" ? "Включить музыку" : "Play music";
    }

    if (this.isDarkTheme) {
      this.themeBtn.title =
        this.currentLanguage === "ru" ? "Светлая тема" : "Light theme";
    } else {
      this.themeBtn.title =
        this.currentLanguage === "ru" ? "Тёмная тема" : "Dark theme";
    }
  }

  updateTexts() {
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (this.translations[this.currentLanguage][key]) {
        element.textContent = this.translations[this.currentLanguage][key];
      }
    });
  }

  setupSizeSelector() {
    const sizeOptions = document.querySelectorAll(".size-option");
    sizeOptions.forEach((option) => {
      option.addEventListener("click", (e) => {
        const mode = e.target.dataset.size;

        sizeOptions.forEach((opt) => opt.classList.remove("active"));
        e.target.classList.add("active");

        this.changeGridMode(mode);
      });
    });
  }

  changeGridMode(mode) {
    if (mode === "4") {
      this.gridSize = 4;
      this.currentMode = "random";
    } else if (mode === "8") {
      this.gridSize = 8;
      this.currentMode = "random";
    } else if (mode === "16") {
      this.gridSize = 16;
      this.currentMode = "random";
    } else if (mode === "8-cat") {
      this.gridSize = 8;
      this.currentMode = "human";
    }

    this.resetGame();
  }

  getColorsForPattern() {
    return this.availableColors;
  }

  createTargetPattern() {
    const targetGrid = document.getElementById("target-grid");
    targetGrid.innerHTML = "";

    targetGrid.className = `target-grid size-${this.gridSize}${
      this.currentMode === "human" ? "-cat" : ""
    }`;

    const totalCells = this.gridSize * this.gridSize;
    const pattern = [];

    if (this.currentMode === "human" && this.gridSize === 8) {
      pattern.push(...this.humanPixelArt);
    } else {
      const colorsForPattern = this.getColorsForPattern();

      for (let i = 0; i < totalCells; i++) {
        const randomColor =
          colorsForPattern[Math.floor(Math.random() * colorsForPattern.length)];
        pattern.push(randomColor.color);
      }
    }

    pattern.forEach((color, index) => {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.style.background = color;
      cell.dataset.index = index;

      if (color === "#FFFFFF") {
        cell.style.border = "1px solid #000000";
      }

      const colorObj = this.availableColors.find((c) => c.color === color);
      if (colorObj && colorObj.name) {
        cell.title = colorObj.name[this.currentLanguage];
      }

      targetGrid.appendChild(cell);
    });

    this.targetPattern = pattern;
  }

  createGameGrid() {
    const gameGrid = document.getElementById("game-grid");
    gameGrid.innerHTML = "";

    gameGrid.className = `game-grid size-${this.gridSize}${
      this.currentMode === "human" ? "-cat" : ""
    }`;

    const totalCells = this.gridSize * this.gridSize;
    for (let i = 0; i < totalCells; i++) {
      const cell = document.createElement("div");
      cell.className = "cell game-cell";
      cell.dataset.index = i;
      cell.addEventListener("click", () => this.fillCell(cell, i));
      gameGrid.appendChild(cell);
    }

    this.gameGrid = Array(totalCells).fill(null);
  }

  createColorPalette() {
    const palette = document.getElementById("color-palette");
    palette.innerHTML = "";

    this.availableColors.forEach((colorObj, index) => {
      const colorOption = document.createElement("div");
      const isNewColor = !this.baseColors.some(
        (baseColor) => baseColor.color === colorObj.color
      );
      colorOption.className = `color-option ${isNewColor ? "new" : ""}`;
      colorOption.style.background = colorObj.color;
      colorOption.dataset.color = colorObj.color;
      colorOption.title = colorObj.name[this.currentLanguage];

      if (colorObj.color === "#FFFFFF") {
        colorOption.style.border = "1px solid #000000";
      }

      colorOption.addEventListener("click", () =>
        this.selectColor(colorOption, colorObj.color)
      );
      palette.appendChild(colorOption);
    });
  }

  selectColor(colorElement, color) {
    document.querySelectorAll(".color-option").forEach((opt) => {
      opt.classList.remove("active");
    });

    colorElement.classList.add("active");
    this.selectedColor = color;
  }

  fillCell(cell, index) {
    if (!this.selectedColor || this.isGameCompleted) return;

    if (this.gameGrid[index] === this.selectedColor) return;

    cell.style.background = this.selectedColor;
    cell.classList.add("filled");

    if (this.selectedColor === "#FFFFFF") {
      cell.style.border = "1px solid #000000";
    } else {
      cell.style.border = "3px solid transparent";
    }

    this.gameGrid[index] = this.selectedColor;

    this.moves++;
    document.getElementById("moves-count").textContent = this.moves;

    setTimeout(() => {
      cell.classList.remove("filled");
    }, 500);

    this.checkCompletion();
  }

  setupMixing() {
    const slots = document.querySelectorAll(".color-slot");
    slots.forEach((slot) => {
      slot.replaceWith(slot.cloneNode(true));
    });

    const newSlots = document.querySelectorAll(".color-slot");

    newSlots.forEach((slot) => {
      slot.addEventListener("dragover", (e) => {
        e.preventDefault();
        slot.classList.add("active");
      });

      slot.addEventListener("dragleave", () => {
        slot.classList.remove("active");
      });

      slot.addEventListener("drop", (e) => {
        e.preventDefault();
        slot.classList.remove("active");
        this.dropColorOnSlot(slot, e.dataTransfer.getData("text/plain"));
      });

      slot.addEventListener("dblclick", () => {
        this.clearMixSlot(slot);
      });
    });

    const colorOptions = document.querySelectorAll(".color-option");
    colorOptions.forEach((option) => {
      option.replaceWith(option.cloneNode(true));
    });

    const newColorOptions = document.querySelectorAll(".color-option");
    newColorOptions.forEach((option) => {
      option.draggable = true;
      option.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", e.target.dataset.color);
      });

      option.addEventListener("click", () => {
        this.selectColor(option, option.dataset.color);
      });
    });

    const mixBtn = document.getElementById("mix-btn");
    const newMixBtn = mixBtn.cloneNode(true);
    mixBtn.parentNode.replaceChild(newMixBtn, mixBtn);

    newMixBtn.addEventListener("click", () => {
      this.mixColors();
    });
  }

  dropColorOnSlot(slot, color) {
    const slotId = slot.id;

    if (slotId === "mix-slot-1") {
      this.mixSlots.slot1 = color;
    } else if (slotId === "mix-slot-2") {
      this.mixSlots.slot2 = color;
    }

    slot.style.background = color;
    slot.classList.add("filled");

    if (color === "#FFFFFF") {
      slot.style.border = "1px solid #000000";
    }
  }

  clearMixSlot(slot) {
    const slotId = slot.id;

    if (slotId === "mix-slot-1") {
      this.mixSlots.slot1 = null;
    } else if (slotId === "mix-slot-2") {
      this.mixSlots.slot2 = null;
    } else if (slotId === "mix-result") {
      slot.style.background = "#f8f9fa";
      slot.classList.remove("filled");
      slot.style.border = "2px dashed #6c757d";
      return;
    }

    slot.style.background = "#ffffff";
    slot.classList.remove("filled");
    slot.style.border = "2px dashed #6c757d";
  }

  mixColors() {
    const color1 = this.mixSlots.slot1;
    const color2 = this.mixSlots.slot2;

    if (!color1 || !color2) {
      this.showMessage(
        this.translations[this.currentLanguage].mixError,
        "error"
      );
      return;
    }

    if (color1 === color2) {
      this.showMessage(
        this.translations[this.currentLanguage].sameColorError,
        "error"
      );
      return;
    }

    const recipe = this.colorRecipes.find(
      (recipe) =>
        (recipe.color1 === color1 && recipe.color2 === color2) ||
        (recipe.color1 === color2 && recipe.color2 === color1)
    );

    if (recipe) {
      const colorExists = this.availableColors.some(
        (colorObj) => colorObj.color === recipe.result
      );

      if (!colorExists) {
        this.availableColors.push({
          color: recipe.result,
          name: recipe.name,
        });

        const resultSlot = document.getElementById("mix-result");
        resultSlot.style.background = recipe.result;
        resultSlot.classList.add("filled");

        this.createColorPalette();
        this.setupMixing();

        this.showMessage(
          this.translations[this.currentLanguage].newColorMessage +
            recipe.name[this.currentLanguage],
          "success"
        );
        this.updateStats();
      } else {
        this.showMessage(
          this.translations[this.currentLanguage].colorExistsMessage,
          "info"
        );
      }
    } else {
      this.showMessage(
        this.translations[this.currentLanguage].cannotMixMessage,
        "error"
      );
    }
  }

  checkCompletion() {
    const isComplete = this.gameGrid.every((color, index) => {
      return color === this.targetPattern[index];
    });

    if (isComplete) {
      this.isGameCompleted = true;
      this.stopTimer();

      let message = this.translations[this.currentLanguage].successMessage;
      if (this.currentMode === "human") {
        message = this.translations[this.currentLanguage].humanSuccessMessage;
      }

      this.showMessage(message, "success");
      this.celebrate();
    }
  }

  celebrate() {
    const cells = document.querySelectorAll(".game-cell");
    cells.forEach((cell, index) => {
      setTimeout(() => {
        cell.style.transform = "scale(1.2)";
        cell.style.transition = "transform 0.3s ease";

        setTimeout(() => {
          cell.style.transform = "scale(1)";
        }, 300);
      }, index * 100);
    });
  }

  showMessage(text, type) {
    const messageEl = document.getElementById("message");
    messageEl.textContent = text;
    messageEl.className = `message ${type} show`;

    setTimeout(() => {
      messageEl.classList.remove("show");
    }, 4000);
  }

  startTimer() {
    this.startTime = Date.now();
    this.timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      const minutes = Math.floor(elapsed / 60)
        .toString()
        .padStart(2, "0");
      const seconds = (elapsed % 60).toString().padStart(2, "0");
      document.getElementById("timer").textContent = `${minutes}:${seconds}`;
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  resetGame() {
    this.stopTimer();
    this.moves = 0;
    this.selectedColor = null;
    this.isGameCompleted = false;
    this.mixSlots = { slot1: null, slot2: null };

    document.querySelectorAll(".color-slot").forEach((slot) => {
      this.clearMixSlot(slot);
    });

    document.getElementById("moves-count").textContent = "0";
    document.getElementById("timer").textContent = "00:00";
    document.querySelectorAll(".color-option").forEach((opt) => {
      opt.classList.remove("active");
    });

    this.createTargetPattern();
    this.createGameGrid();
    this.startTimer();

    let message = this.translations[this.currentLanguage].newGameMessage;
    if (this.currentMode === "human") {
      message = this.translations[this.currentLanguage].humanGameMessage;
    }

    this.showMessage(message, "info");
  }

  provideHint() {
    if (this.isGameCompleted) return;

    const wrongIndex = this.gameGrid.findIndex((color, index) => {
      return color !== this.targetPattern[index];
    });

    if (wrongIndex !== -1) {
      const correctColor = this.targetPattern[wrongIndex];
      const gameCells = document.querySelectorAll(".game-cell");
      const targetCells = document.querySelectorAll("#target-grid .cell");

      const colorOptions = document.querySelectorAll(".color-option");
      colorOptions.forEach((opt) => {
        opt.classList.remove("active");
        if (opt.dataset.color === correctColor) {
          opt.classList.add("active");
          this.selectedColor = correctColor;
        }
      });

      targetCells[wrongIndex].style.animation = "pulse 0.5s ease 3";
      gameCells[wrongIndex].style.animation = "pulse 0.5s ease 3";

      this.showMessage(
        this.translations[this.currentLanguage].hintMessage,
        "info"
      );

      setTimeout(() => {
        targetCells[wrongIndex].style.animation = "";
        gameCells[wrongIndex].style.animation = "";
      }, 1500);
    }
  }

  updateStats() {
    document.getElementById("colors-count").textContent =
      this.availableColors.length;
  }

  setupEventListeners() {
    document.getElementById("reset-btn").addEventListener("click", () => {
      this.resetGame();
    });

    document.getElementById("check-btn").addEventListener("click", () => {
      if (this.isGameCompleted) {
        this.showMessage(
          this.translations[this.currentLanguage].alreadySolved,
          "success"
        );
      } else {
        this.checkCompletion();
        if (!this.isGameCompleted) {
          this.showMessage(
            this.translations[this.currentLanguage].continueMessage,
            "error"
          );
        }
      }
    });

    document.getElementById("hint-btn").addEventListener("click", () => {
      this.provideHint();
    });

    this.setupMixing();

    setTimeout(() => {
      const firstColor = document.querySelector(".color-option");
      if (firstColor) {
        firstColor.click();
      }
    }, 100);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new ColorPuzzleGame();
});
