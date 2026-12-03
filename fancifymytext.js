"use strict";

function bigger() {
  alert("Hello, world!");
  document.getElementById("text").style.fontSize = "24pt";
}

function applyStyle() {
  const textArea = document.getElementById("text");
  const fancySelected = document.getElementById("fancy").checked;

  if (fancySelected) {
    alert("FancyShmancy selected!");
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } else {
    alert("BoringBetty selected!");
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}

function moo() {
  const textArea = document.getElementById("text");
  const sentences = textArea.value.toUpperCase().split(".");

  // Every segment before a period represents a sentence that ends with ".".
  for (let i = 0; i < sentences.length - 1; i++) {
    sentences[i] = sentences[i].replace(/(\S+)(\s*)$/, "$1-Moo$2");
  }

  textArea.value = sentences.join(".");
}
