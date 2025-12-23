export function colorBoxGenerator() {
	class Box {
		constructor(Class, p) {
			this.Class = Class;
			this.p = p;
		}
	}
	const Box1 = new Box(`color-box`, `#ffffff`);
	const Box2 = new Box(`color-box`, `#ffffff`);
	const Box3 = new Box(`color-box`, `#ffffff`);
	const Box4 = new Box(`color-box`, `#ffffff`);
	const Box5 = new Box(`color-box`, `#ffffff`);
	const boxes = [Box1, Box2, Box3, Box4, Box5];
	const colorPalette = document.querySelector(`color-palette`);

	boxes.forEach((box) => {
		const colorBoxElement = document.createElement('div');
		colorBoxElement.className = box.Class;
		const pElement = document.createElement('p');
		pElement.textContent = box.p;
		colorBoxElement.appendChild(pElement);
		colorPalette.appendChild(colorBoxElement);
	});
}
