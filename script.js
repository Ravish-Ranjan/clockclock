// drawing--------------------------------------------------------------------

const root = document.getElementById("root");

const lineElem = document.createElement("span");
lineElem.className = "line";

let boxElem = document.createElement("div");
boxElem.className = "box";

let digitElem = document.createElement("div");
digitElem.className = "digit";

let charElem = document.createElement("div");
charElem.className = "chars";

let numElem = document.createElement("div");
numElem.className = "number";

let wordElem = document.createElement("div");
wordElem.className = "word";

let timeElem = document.createElement("div");
timeElem.className = "time";

const dateElem = document.createElement("div");
dateElem.className = "date";

function getNPartContainer(container, part, n) {
	const ct = container.cloneNode(true);
	for (let i = 0; i < n; i++) {
		ct.append(part.cloneNode(true));
	}
	return ct;
}

boxElem = getNPartContainer(boxElem, lineElem, 2);

digitElem = getNPartContainer(digitElem, boxElem, 24);
charElem = getNPartContainer(charElem, boxElem, 35);

const yearElem = getNPartContainer(numElem, digitElem, 4);
numElem = getNPartContainer(numElem, digitElem, 2);
wordElem = getNPartContainer(wordElem, charElem, 3);

timeElem = getNPartContainer(timeElem, numElem, 3); // hour,min,sec

dateElem.append(wordElem.cloneNode(true)); // day
dateElem.append(numElem.cloneNode(true)); // date
dateElem.append(wordElem.cloneNode(true)); // mon
dateElem.append(yearElem.cloneNode(true)); // year

root.append(timeElem);
root.append(dateElem);

start();

// working--------------------------------------------------------------------

const timedigits = document.querySelectorAll(".time .digit");
const datechars = document.querySelectorAll(".date .chars");
const datedigits = document.querySelectorAll(".date .digit");

function setBoxClockAngle(box, angle) {
	box.children[0].style.transform = `rotate(${angleMap[angle][0]}deg)`;
	box.children[1].style.transform = `rotate(${angleMap[angle][1]}deg)`;
}

const angleMap = {
	ud: [-90, 90],
	lr: [0, 180],
	ur: [0, -90],
	dr: [0, 90],
	dl: [90, 180],
	ul: [-90, 180],
	rs: [135, 135],
};

const digitMap = {
	0: "dr,lr,lr,dl,ud,dr,dl,ud,ud,ud,ud,ud,ud,ud,ud,ud,ud,ur,ul,ud,ur,lr,lr,ul",
	1: "dr,lr,dl,rs,ur,dl,ud,rs,rs,ud,ud,rs,rs,ud,ud,rs,dr,ul,ur,dl,ur,lr,lr,ul",
	2: "dr,lr,lr,dl,ur,lr,dl,ud,dr,lr,ul,ud,ud,dr,lr,ul,ud,ur,lr,dl,ur,lr,lr,ul",
	3: "dr,lr,lr,dl,ur,lr,dl,ud,dr,lr,ul,ud,ur,lr,dl,ud,dr,lr,ul,ud,ur,lr,lr,ul",
	4: "dr,dl,dr,dl,ud,ud,ud,ud,ud,ur,ul,ud,ur,lr,dl,ud,rs,rs,ud,ud,rs,rs,ur,ul",
	5: "dr,lr,lr,dl,ud,dr,lr,ul,ud,ur,lr,dl,ur,lr,dl,ud,dr,lr,ul,ud,ur,lr,lr,ul",
	6: "dr,lr,lr,dl,ud,dr,lr,ul,ud,ur,lr,dl,ud,dr,dl,ud,ud,ur,ul,ud,ur,lr,lr,ul",
	7: "dr,lr,lr,dl,ur,lr,dl,ud,rs,rs,ud,ud,rs,rs,ud,ud,rs,rs,ud,ud,rs,rs,ur,ul",
	8: "dr,lr,lr,dl,ud,dr,dl,ud,ud,ur,ul,ud,ud,dr,dl,ud,ud,ur,ul,ud,ur,lr,lr,ul",
	9: "dr,lr,lr,dl,ud,dr,dl,ud,ud,ur,ul,ud,ur,lr,dl,ud,dr,lr,ul,ud,ur,lr,lr,ul",
};

const charMap = {
	A: "dr,lr,lr,lr,dl,ud,dr,lr,dl,ud,ud,ud,rs,ud,ud,ud,ur,lr,ul,ud,ud,dr,lr,dl,ud,ud,ud,rs,ud,ud,ur,ul,rs,ur,ul",
	B: "dr,lr,lr,dl,rs,ud,dr,dl,ur,dl,ud,ur,ul,dr,ul,ud,dr,dl,ur,dl,ud,ud,ur,dl,ud,ud,ur,lr,ul,ud,ur,lr,lr,lr,ul",
	C: "dr,lr,lr,lr,dl,ud,dr,lr,lr,ul,ud,ud,rs,rs,rs,ud,ud,rs,rs,rs,ud,ud,rs,rs,rs,ud,ur,lr,lr,dl,ur,lr,lr,lr,ul",
	D: "dr,lr,lr,dl,rs,ud,dr,dl,ur,dl,ud,ud,ur,dl,ud,ud,ud,rs,ud,ud,ud,ud,dr,ul,ud,ud,ur,ul,dr,ul,ur,lr,lr,ul,rs",
	E: "dr,lr,lr,lr,dl,ud,dr,lr,lr,ul,ud,ur,lr,lr,dl,ud,dr,lr,lr,ul,ud,ud,rs,rs,rs,ud,ur,lr,lr,dl,ur,lr,lr,lr,ul",
	F: "dr,lr,lr,lr,dl,ud,dr,lr,lr,ul,ud,ur,lr,lr,dl,ud,dr,lr,lr,ul,ud,ud,rs,rs,rs,ud,ud,rs,rs,rs,ur,ul,rs,rs,rs",
	G: "dr,lr,lr,lr,dl,ud,dr,lr,lr,ul,ud,ud,rs,rs,rs,ud,ud,dr,lr,dl,ud,ud,ur,dl,ud,ud,ur,lr,ul,ud,ur,lr,lr,lr,ul",
	H: "dr,dl,rs,dr,dl,ud,ud,rs,ud,ud,ud,ur,lr,ul,ud,ud,dr,lr,dl,ud,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ur,ul,rs,ur,ul",
	I: "dr,lr,lr,lr,dl,ur,dl,rs,dr,ul,rs,ud,rs,ud,rs,rs,ud,rs,ud,rs,rs,ud,rs,ud,rs,dr,ul,rs,ur,dl,ur,lr,lr,lr,ul",
	J: "dr,lr,lr,lr,dl,ur,lr,dl,dr,ul,rs,rs,ud,ud,rs,rs,rs,ud,ud,rs,dr,dl,ud,ud,rs,ud,ur,ul,ud,rs,ur,lr,lr,ul,rs",
	K: "dr,dl,rs,dr,dl,ud,ud,dr,ul,ud,ud,ur,ul,dr,ul,ud,rs,rs,ud,rs,ud,dr,dl,ur,dl,ud,ud,ur,dl,ud,ur,ul,rs,ur,ul",
	L: "dr,dl,rs,rs,rs,ud,ud,rs,rs,rs,ud,ud,rs,rs,rs,ud,ud,rs,rs,rs,ud,ud,rs,rs,rs,ud,ur,lr,lr,dl,ur,lr,lr,lr,ul",
	M: "dr,dl,rs,dr,dl,ud,ur,lr,ul,ud,ud,rs,rs,rs,ud,ud,dr,lr,dl,ud,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ur,ul,rs,ur,ul",
	N: "dr,dl,rs,dr,dl,ud,ur,dl,ud,ud,ud,rs,ur,ul,ud,ud,dr,dl,rs,ud,ud,ud,ur,dl,ud,ud,ud,rs,ud,ud,ur,ul,rs,ur,ul",
	O: "dr,lr,lr,lr,dl,ud,dr,lr,dl,ud,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ud,ur,lr,ul,ud,ur,lr,lr,lr,ul",
	P: "dr,lr,lr,lr,dl,ud,dr,lr,dl,ud,ud,ur,lr,ul,ud,ud,dr,lr,lr,ul,ud,ud,rs,rs,rs,ud,ud,rs,rs,rs,ur,ul,rs,rs,rs",
	Q: "dr,lr,lr,lr,dl,ud,dr,lr,dl,ud,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ud,ur,lr,ul,ud,ur,lr,dl,rs,ud,rs,rs,ur,lr,ul",
	R: "dr,lr,lr,lr,dl,ud,dr,lr,dl,ud,ud,ur,lr,ul,ud,ud,rs,rs,dr,ul,ud,dr,dl,ur,dl,ud,ud,ur,dl,ud,ur,ul,rs,ur,ul",
	S: "dr,lr,lr,lr,dl,ud,dr,lr,lr,ul,ud,ur,lr,lr,dl,ur,lr,lr,dl,ud,rs,rs,rs,ud,ud,dr,lr,lr,ul,ud,ur,lr,lr,lr,ul",
	T: "dr,lr,lr,lr,dl,ur,dl,rs,dr,ul,rs,ud,rs,ud,rs,rs,ud,rs,ud,rs,rs,ud,rs,ud,rs,rs,ud,rs,ud,rs,rs,ur,lr,ul,rs",
	U: "dr,dl,rs,dr,dl,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ud,ur,lr,ul,ud,ur,lr,lr,lr,ul",
	V: "dr,dl,rs,dr,dl,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ud,ur,lr,ul,ud,ur,dl,rs,dr,ul,rs,ur,lr,ul,rs",
	W: "dr,dl,rs,dr,dl,ud,ud,rs,ud,ud,ud,ud,rs,ud,ud,ud,ur,lr,ul,ud,ud,rs,rs,rs,ud,ud,dr,lr,dl,ud,ur,ul,rs,ur,ul",
	X: "dr,dl,rs,dr,dl,ud,ur,lr,ul,ud,ur,dl,rs,dr,ul,rs,ud,rs,ud,rs,dr,ul,rs,ur,dl,ud,dr,lr,dl,ud,ur,ul,rs,ur,ul",
	Y: "dr,dl,rs,dr,dl,ud,ud,rs,ud,ud,ud,ur,lr,ul,ud,ur,dl,rs,dr,ul,rs,ud,rs,ud,rs,rs,ud,rs,ud,rs,rs,ur,lr,ul,rs",
	Z: "dr,lr,lr,lr,dl,ur,lr,lr,dl,ud,rs,rs,dr,ul,ud,rs,dr,ul,dr,ul,dr,ul,dr,ul,rs,ud,rs,ur,lr,dl,ur,lr,lr,lr,ul",
};

function setTime(timeDigits) {
	for (let i = 0; i < 6; i++) {
		const angleCodes = digitMap[timeDigits[i]].split(",");
		const boxes = timedigits[i].children;
		for (let j = 0; j < 24; j++) {
			setBoxClockAngle(boxes[j], angleCodes[j]);
		}
	}
}

function setDate(dateDigits, dateChars) {
	for (let i = 0; i < 6; i++) {
		const angleCodes = digitMap[dateDigits[i]].split(",");
		const boxes = datedigits[i].children;
		for (let j = 0; j < 24; j++) {
			setBoxClockAngle(boxes[j], angleCodes[j]);
		}
	}
	for (let i = 0; i < 6; i++) {
		const angleCodes = charMap[dateChars[i]].split(",");
		const boxes = datechars[i].children;
		for (let j = 0; j < 35; j++) {
			setBoxClockAngle(boxes[j], angleCodes[j]);
		}
	}
}

function start() {
	setInterval(() => {
		const now = Temporal.Now.zonedDateTimeISO();
		let hh = String(now.hour % 12 || 12).padStart(2, "0");
		let mm = String(now.minute).padStart(2, "0");
		let ss = String(now.second).padStart(2, "0");

		const date = String(now.day).padStart(2, "0");
		const year = String(now.year).padStart(4, "0");

		const monthShort = now
			.toLocaleString("en-US", { month: "short" })
			.toUpperCase();
		const dayShort = now
			.toLocaleString("en-US", { weekday: "short" })
			.toUpperCase();

		const time = hh + mm + ss;
		const datedigits = date + year;
		const datechars = dayShort + monthShort;
		setTime(time);
		setDate(datedigits, datechars);
	}, 1000);
}

// persitence -----------------------------------------------------------------

document.getElementById("line").addEventListener("change", (e) => {
	document.documentElement.style.setProperty("--line-colour", e.target.value);
	const config = JSON.parse(localStorage.getItem("clock-clock"));
	const colConfig = { line: e.target.value, bg: "#111111" };
	if (config && config.line && config.bg) {
		colConfig.bg = config.bg;
	}
	localStorage.setItem("clock-clock", JSON.stringify(colConfig));
});

document.getElementById("bg").addEventListener("change", (e) => {
	document.documentElement.style.setProperty("--bg-colour", e.target.value);
	const config = JSON.parse(localStorage.getItem("clock-clock"));
	const colConfig = { bg: e.target.value, line: "#ffff00" };
	if (config && config.line && config.bg) {
		colConfig.line = config.line;
	}
	localStorage.setItem("clock-clock", JSON.stringify(colConfig));
});

const config = JSON.parse(localStorage.getItem("clock-clock"));

if (config && config.bg && config.line) {
	document.documentElement.style.setProperty("--line-colour", config.line);
	document.documentElement.style.setProperty("--bg-colour", config.bg);
	document.getElementById("line").value = config.line;
	document.getElementById("bg").value = config.bg;
} else {
	localStorage.removeItem("clock-clock");
	localStorage.setItem(
		"clock-clock",
		JSON.stringify({ line: "#ffff00", bg: "#111111" }),
	);
}

document.getElementById("toggle-fullscreen").addEventListener("click", () => {
	if (!document.fullscreenElement) {
		document.documentElement.requestFullscreen(); // full page
	} else {
		document.exitFullscreen();
	}
});
