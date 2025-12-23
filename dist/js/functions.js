export function colorGenerator() {
	const red = Math.floor(Math.random() * 256);
	const green = Math.floor(Math.random() * 256);
	const blue = Math.floor(Math.random() * 256);
	// const a = Math.random().toFixed(1);
	const newColor = `rgba(${red}, ${green}, ${blue})`;
	function getBrightness(red, green, blue) {
		// YIQ formula: weights colors based on human perception
		return (red * 299 + green * 587 + blue * 114) / 1000;
	}
	getBrightness();
	let invertedColor;
	if (getBrightness(red, green, blue) < getBrightness(0, 255, 0)) {
		invertedColor = `#f2f2f2`;
	} else {
		invertedColor = `#333`;
	}

	console.log(newColor);
	const generateHexColor = (red, green, blue, a) => {
		const R = red.toString(16).padStart(2, '0');
		const G = green.toString(16).padStart(2, '0');
		const B = blue.toString(16).padStart(2, '0');
		// const A = (a * 255).toString(16).padStart(2, '0');
		return `#${R}${G}${B}`.toUpperCase();
	};
	const hexColor = generateHexColor(red, green, blue);
	return {
		newColor,
		invertedColor,
		hexColor,
	};
}
export function colorPaletteGenerator(callback) {
	const colorPalette = document.querySelectorAll(`.color-box`);
	colorPalette.forEach((box) => {
		const colorData = callback();
		box.style.backgroundColor = colorData.newColor;
		box.textContent = colorData.hexColor;
		box.style.color = colorData.invertedColor;
		console.log(
			`[Inverted Color: ${colorData.invertedColor}, Hex Color: ${colorData.hexColor}]`
		);
	});
}
