import { colorGenerator, colorPaletteGenerator } from './functions.js';
import { colorBoxGenerator } from './boxes.js';
// import {  } from "./btns.js";// assigning variables to buttons
const generateBtn = document.querySelector(`#generateBtn`);
// calling color box generator function
colorBoxGenerator();
// function to change background color
generateBtn.addEventListener(
	`click`,
	colorPaletteGenerator.bind(null, colorGenerator)
);
