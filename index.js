const transliteChar = {
  А: "A",
  Б: "B",
  В: "V",
  Г: "G",
  Д: "D",
  Е: "E",
  Ё: "YO",
  Ж: "Zh",
  З: "Z",
  И: "I",
  Й: "Y",
  К: "K",
  Л: "L",
  М: "M",
  Н: "N",
  О: "O",
  П: "P",
  Р: "R",
  С: "S",
  Т: "T",
  У: "U",
  Ф: "F",
  Х: "Kh",
  Ц: "Ts",
  Ч: "Ch",
  Ш: "Sh",
  Щ: "Sch",
  Ъ: "",
  Ы: "Y",
  Ь: "'",
  Э: "E",
  Ю: "Yu",
  Я: "Ya",
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ё: "yo",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "kh",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "sch",
  ъ: "",
  ы: "y",
  ь: "'",
  э: "e",
  ю: "yu",
  я: "ya",
  " ": " ",
};
const inputWord = document.querySelector(".inputText");
const buttonForWord = document.querySelector(".inputDone");
const generalLeft = document.querySelector(".left");
const generalRight = document.querySelector(".right");
//транслит русских букв
function translite(input) {
  let result = "";
  for (let i = 0; i < input.length; i++) {
    const meaning = input[i];
    if (meaning in transliteChar) {
      result += transliteChar[meaning];
    } else {
      result += meaning;
    }
  }
  return result;
}
//возвращение значения из поля ввода по кнопке "Добавть" или Enter
function inputIntoField(event) {
  if (
    event.type === "click" ||
    (event.type === "keyup" && event.key === "Enter")
  ) {
    return inputWord.value;
  }
}
//слушатель на кнопку "Добавить", передача значения в генеральную функцию, очистка поля ввода
buttonForWord.addEventListener("click", () => {
  const value = inputIntoField({ type: "click" });
  if (value) {
    generateBlock(value);
    inputWord.value = "";
  }
});
//слушатель на Enter, передача значения в генеральную функцию, очистка поля ввода
inputWord.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    const value = inputIntoField(event);
    if (value) {
      generateBlock(value);
      inputWord.value = "";
    }
  }
});
//генерация главного блока, в который вносятся левая строка, правая строка и кнопка удалить строку
function generateBlock() {
  const newLeftBlock = document.createElement("div");
  newLeftBlock.className = "left-block";
  const newLeftNumber = createNumber("number-rus");
  newLeftBlock.appendChild(newLeftNumber);
  const newRusWord = createRusWord();
  newLeftBlock.appendChild(newRusWord);
  generalLeft.appendChild(newLeftBlock);

  const newRightBlock = document.createElement("div");
  newRightBlock.className = "right-block";
  const newRightNumber = createNumber("number-en");
  newRightBlock.appendChild(newRightNumber);
  const newEnWord = createEnWord();
  generalRight.appendChild(newRightBlock);
  newRightBlock.appendChild(newEnWord);

  const deleteIcon = document.createElement("img");
  deleteIcon.src = "./icons/Group_1.png";
  deleteIcon.className = "del";
  deleteIcon.alt = "Очистить";
  newRightBlock.appendChild(deleteIcon);
  generalRight.appendChild(newRightBlock);
}
//генерация порядкового номера строки
function createNumber(className) {
  const numbers = document.querySelectorAll(`.${className}`);
  const nextNumber = numbers.length + 1;
  const newNumber = document.createElement("div");
  newNumber.className = className;
  newNumber.dataset.number = nextNumber;
  newNumber.textContent = nextNumber.toString();
  return newNumber;
}
//создание левой строки с русским словом + проверка на ввод русских букв и обрезка длинных слов
function createRusWord() {
  const rusWords = document.createElement("div");
  rusWords.className = "rus";
  const originalValue = inputWord.value;
  rusWords.textContent = originalValue;
  if (originalValue.length > 7) {
    rusWords.textContent = originalValue.slice(0, 7) + "...";
    rusWords.classList.add("long");
  }
  rusWords.dataset.tooltip = originalValue;
  return rusWords;
}
//создание правой строки с транслит словом + обрезка длинных слов
function createEnWord() {
  const enWords = document.createElement("div");
  enWords.className = "en";
  const translatedValue = translite(inputWord.value);
  enWords.textContent = translatedValue;
  if (translatedValue.length > 7) {
    enWords.textContent = translatedValue.slice(0, 7) + "...";
    enWords.classList.add("long");
  }
  enWords.dataset.tooltip = translatedValue;
  return enWords;
}
// обновление номера строк, если какая то из них удалена
function updateNumbers() {
  const leftBlocks = document.querySelectorAll(".left-block");
  const rightBlocks = document.querySelectorAll(".right-block");
  for (let i = 0; i < Math.min(leftBlocks.length, rightBlocks.length); i++) {
    leftBlocks[i].querySelector(".number-rus").dataset.number = i + 1;
    leftBlocks[i].querySelector(".number-rus").innerText = i + 1;
    rightBlocks[i].querySelector(".number-en").dataset.number = i + 1;
    rightBlocks[i].querySelector(".number-en").innerText = i + 1;
  }
}
//удаление строк по клику на кнопку внутри строки
generalRight.addEventListener("click", function (event) {
  if (event.target && event.target.classList.contains("del")) {
    const index = Array.from(generalRight.children).indexOf(
      event.target.closest(".right-block")
    );
    if (index >= 1) {
      generalLeft.children[index].remove();
      generalRight.children[index].remove();
      updateNumbers();
    }
  }
});
//удаление всех созданных строк по клику на кнопку "Очистить всё"
const butDeleteDone = document.querySelector(".deleteDone");
butDeleteDone.addEventListener("click", clearAll);
function clearAll() {
  const leftBlocks = document.querySelectorAll(".left-block");
  const rightBlocks = document.querySelectorAll(".right-block");
  for (let i = 1; i < leftBlocks.length; i++) {
    leftBlocks[i].remove();
    rightBlocks[i].remove();
  }
}
