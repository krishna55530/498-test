const words = [{q: "مرحبا", a: "Hello"},{q: "كبير", a: "Big"},{q: "صغير", a: "Small"},
    {q: "جميل", a: "Beautiful"}, {q: "تفاحة", a: "Apple"}, {q: "برتقال", a: "Orange"}, {q: "موز", a: "Banana"},
    {q: "أحمر", a: "Red"},{q: "أزرق", a: "Blue"},{q: "أخضر", a: "Green"}, {q: "أصفر", a: "Yellow"},{q: "أسود", a: "Black"},{q: "أبيض", a: "White"},
    {q: "قطة", a: "Cat"},{q: "كلب", a: "Dog"},{q: "حصان", a: "Horse"},{q: "فأر", a: "Mouse"},{q: "عصفور", a: "Bird"},
    {q: "سيارة", a: "Car"},{q: "دراجة", a: "Bicycle"},{q: "حافلة", a: "Bus"},{q: "قطار", a: "Train"},{q: "طائرة", a: "Airplane"},
    {q: "بيت", a: "House"},{q: "شقة", a: "Apartment"},{q: "غرفة", a: "Room"},{q: "مطبخ", a: "Kitchen"},{q: "حمام", a: "Bathroom"},
    {q: "كتاب", a: "Book"},{q: "قلم", a: "Pen"},{q: "ورقة", a: "Paper"},{q: "دفتر", a: "Notebook"},{q: "ممحاة", a: "Eraser"}
]; //integration: pull from saved like flash.js

/* TRANSLATION IS THE ENGLISH WORD, IS THE ANSWER */

//let words = [];
let index = 0;
let mistakes = 0;

const currWords = Array.from(document.querySelectorAll('.word'));
const currTrans = Array.from(document.querySelectorAll('.translation'));
const counterElement = document.getElementById('counter');
const mistakesElement = document.getElementById('mistakes');
const nextButton = document.getElementById("next");

const total = words.length;

document.addEventListener("DOMContentLoaded", () => {
    //load initial
    newQuiz();
});

/* something is selected in EITHER word or translation div.
        when button has been clicked: it is now selected.
        change color, no func until SECOND OPP DIV 
   only allow one at a time in each.
   when second thing is selected in OPPPOSITE div, call match()
   to verify if this word/trans pair is correct
        if correct: disable both elements */

//add selected class to clicked element, remove from others in same div
//CHECK if the other div has a selected element, if so call match() to verify
function select(element) {
    // Remove selected class from all elements in the same div
    const parentDiv = element.parentElement;
    const siblings = Array.from(parentDiv.children);
    siblings.forEach(sib => sib.classList.remove('selected'));

    // Add selected class to clicked element
    element.classList.add('selected');

    if (parentDiv.classList.contains('word-container')) {
        const transSelected = currTrans.find(el => el.classList.contains('selected'));
        if (transSelected) {
            match(element, transSelected);
        }  
    } else if (parentDiv.classList.contains('translation-container')) {
        const wordSelected = currWords.find(el => el.classList.contains('selected'));
        if (wordSelected) {
            match(wordSelected, element);
        }
    }
}

//better way?
function incorrect(wordSelected, transSelected) {
    wordSelected.classList.add('incorrect');
    transSelected.classList.add('incorrect');

    setTimeout(() => {
        wordSelected.classList.remove('incorrect');
        transSelected.classList.remove('incorrect');
    }, 1000);
}

function correct(wordSelected, transSelected) {
    wordSelected.classList.add('correct');
    transSelected.classList.add('correct');

    setTimeout(() => {
        wordSelected.classList.remove('correct');
        transSelected.classList.remove('correct');
    }, 1000);
}

//IMPROVE LOGIC
//smth is broken
function match(wordSelected, transSelected) {
    const pair = words.find(element => element.q === wordSelected.textContent);
    if (!pair) {
        return;
    }

    if (pair.a === transSelected.textContent) {
        correct(wordSelected, transSelected);
        wordSelected.classList.add('disabled');
        transSelected.classList.add('disabled');
    } else {
        incorrect(wordSelected, transSelected);
        mistakes++;
    }

    //remove selected class from both elements
    wordSelected.classList.remove('selected');
    transSelected.classList.remove('selected');

    mistakesElement.textContent = `Mistakes: ${mistakes}`;
}

function newQuiz() {
    //clear previous selections and states
    currWords.forEach(el => {
        el.classList.remove('selected', 'correct', 'incorrect', 'disabled');
        el.style.pointerEvents = 'auto';
    });

    currTrans.forEach(el => {
        el.classList.remove('selected', 'correct', 'incorrect', 'disabled');
        el.style.pointerEvents = 'auto';
    });

    //stop if there are no more words
    if (index >= total) {
        counterElement.textContent = `${total} / ${total}`;
        nextButton.disabled = true;
        return;
    }

    const n = Math.min(6, total - index);

    //fill the six slots
    for (let i = 0; i < 6; i++) {
        if (i < n) {
            currWords[i].textContent = words[index + i].q;
            currTrans[i].textContent = words[index + i].a;
            currWords[i].style.display = '';
            currTrans[i].style.display = '';
        } else {
            // Hide unused slots in the final quiz
            currWords[i].style.display = 'none';
            currTrans[i].style.display = 'none';
        }
    }

    //RANDOMIZE ORDER OF WORDS AND TRANSLATIONS

    index += n;
    counterElement.textContent = `Words Seen: ${index} / ${total}`;
    mistakesElement.textContent = `Mistakes: ${mistakes}`;
}

function reset(){
    index = 0;
    mistakes = 0;
    nextButton.disabled = false;
    //shuffle array of words
    //words.sort(() => Math.random() - 0.5);

    newQuiz();
}