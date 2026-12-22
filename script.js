const targetDate = new Date("2027-01-01T00:00:00+02:00").getTime();

// Висота передніх лапок на анімації 2 (менше число піднімає лапки вище)
const sittingFrontPawTopY = 170;
const sittingFrontPawCurveY = sittingFrontPawTopY - 22;

// Налаштування анімації 3 (біг)
const runCatScale = 1.2; // масштаб усього кота (1 означає базовий розмір)
const runHeadScale = 0.8; // масштаб голови відносно тіла (менше число зменшує голову)
const runCatSpeedPxPerSec = 400; // швидкість руху всього кота в пікселях за секунду
const runLegsDuration = "0.35s"; // тривалість одного маху лапок (менше число означає швидше)

const greetingSteps = [
  { text: "Привіт! З Новим 2027 роком!", state: 1 },
  { text: "Дякую тобі за тепло, сміх і всі наші спільні моменти.", state: 2 },
  { text: "Хай цей рік принесе тобі легкість, натхнення й купу щасливих днів.", state: 3 },
  { text: "Мені дуже пощастило зустрічати цей рік саме з тобою.", state: 4 },
  { text: "Нехай навіть узимку завжди буде затишно й трохи весело.", state: 5 },
  { text: "А тепер маю для тебе маленьке запрошення...", state: 6 }
];

const declineTexts = {
  3: "Досить",
  4: "Це неправильна відповідь",
  5: "Там є інша кнопка",
  6: "Та годі вже",
  7: "Я зараз розплачусь ((",
  8: "Ну перестань"
};

const furOrange = "#f28c38";
const furDark = "#b54d12";
const earPink = "#ffa3a8";
const nosePink = "#ff7582";
const eyeGreen = "#26b859";
const outline = "#1d1714";
const white = "#ffffff";
const snowBorder = "#66c7ff";

function createOrnateSnowflakeSvg(opacity, variant) {
  const baseAngles = variant === "corner" ? [-30, 30, 90, 150, 210, 270] : [0, 60, 120, 180, 240, 300];
  const buildLayer = (color, extra, circleAdd) => {
    let rays = "";
    baseAngles.forEach(angle => {
      rays += `
        <g transform="rotate(${angle} 100 100)">
          <line x1="100" y1="100" x2="196" y2="100" stroke="${color}" stroke-width="${3.2 + extra}" stroke-linecap="round"/>
          <path d="M126 100 L142 84 M126 100 L142 116" stroke="${color}" stroke-width="${2.6 + extra}" stroke-linecap="round" fill="none"/>
          <path d="M150 100 L170 78 M150 100 L170 122" stroke="${color}" stroke-width="${2.4 + extra}" stroke-linecap="round" fill="none"/>
          <path d="M174 100 L189 87 M174 100 L189 113" stroke="${color}" stroke-width="${2.2 + extra}" stroke-linecap="round" fill="none"/>
          <path d="M161 88 L163 79 M161 112 L163 121" stroke="${color}" stroke-width="${1.8 + extra}" stroke-linecap="round" fill="none"/>
          <circle cx="192" cy="100" r="${2.2 + circleAdd}" fill="${color}"/>
        </g>
      `;
    });
    return `
      ${rays}
      <polygon points="100,82 115.6,91 115.6,109 100,118 84.4,109 84.4,91" fill="none" stroke="${color}" stroke-width="${2.4 + extra}"/>
      <circle cx="100" cy="100" r="${7 + circleAdd}" fill="${color}"/>
    `;
  };

  return `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" opacity="${opacity}">
      ${buildLayer(snowBorder, 1.8, 0.9)}
      ${buildLayer(white, 0, 0)}
    </svg>
  `;
}

function initEdgeSnowflakes() {
  const cornerBL = document.getElementById("cornerSnowflakeBL");
  const cornerBR = document.getElementById("cornerSnowflakeBR");
  cornerBL.innerHTML = createOrnateSnowflakeSvg(0.88, "corner");
  cornerBR.innerHTML = createOrnateSnowflakeSvg(0.86, "normal");

  const field = document.getElementById("snowflakeField");
  const edgeSpecs = [
    { left: "-42px", top: "22%", size: 98, opacity: 0.84, rot: 12 },
    { left: "-24px", top: "38%", size: 70, opacity: 0.88, rot: 25 },
    { left: "18px", top: "49%", size: 54, opacity: 0.82, rot: 40 },
    { left: "-48px", top: "59%", size: 112, opacity: 0.86, rot: 18 },
    { left: "-18px", top: "73%", size: 76, opacity: 0.84, rot: 52 },
    { right: "-44px", top: "20%", size: 96, opacity: 0.84, rot: 15 },
    { right: "14px", top: "33%", size: 52, opacity: 0.82, rot: 35 },
    { right: "-32px", top: "45%", size: 88, opacity: 0.86, rot: 8 },
    { right: "-50px", top: "61%", size: 118, opacity: 0.88, rot: 28 },
    { right: "-16px", top: "76%", size: 72, opacity: 0.83, rot: 45 },
    { left: "18%", bottom: "-38px", size: 88, opacity: 0.85, rot: 14 },
    { left: "30%", bottom: "-24px", size: 62, opacity: 0.82, rot: 33 },
    { left: "41%", bottom: "-44px", size: 96, opacity: 0.84, rot: 21 },
    { left: "54%", bottom: "-30px", size: 70, opacity: 0.85, rot: 48 },
    { left: "66%", bottom: "-42px", size: 98, opacity: 0.86, rot: 11 },
    { left: "78%", bottom: "-28px", size: 66, opacity: 0.83, rot: 38 }
  ];

  edgeSpecs.forEach(spec => {
    const el = document.createElement("div");
    el.className = "edgeSnowflake";
    el.style.width = `${spec.size}px`;
    el.style.height = `${spec.size}px`;
    if(spec.left) el.style.left = spec.left;
    if(spec.right) el.style.right = spec.right;
    if(spec.top) el.style.top = spec.top;
    if(spec.bottom) el.style.bottom = spec.bottom;
    el.style.transform = `rotate(${spec.rot}deg)`;
    el.innerHTML = createOrnateSnowflakeSvg(spec.opacity, "normal");
    field.appendChild(el);
  });
}

function getCatState5FrontPawSvg() {
  return `
    <svg viewBox="0 0 220 240" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(6, -8)">
        <path d="M102 150 Q78 136 62 118" stroke="${outline}" stroke-width="20" stroke-linecap="round" fill="none"/>
        <path d="M102 150 Q78 136 62 118" stroke="${furOrange}" stroke-width="15" stroke-linecap="round" fill="none"/>
        <ellipse cx="58" cy="116" rx="13" ry="9.5" fill="${white}" stroke="${outline}" stroke-width="2.2"/>
      </g>
    </svg>
  `;
}

function getCatSvg(state) {
  if(state === 1) {
    return `
      <svg viewBox="0 0 240 168" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="s1HeadClip">
            <ellipse cx="120" cy="88" rx="73" ry="59"/>
          </clipPath>
        </defs>
        <path d="M50 74 Q40 16 54 12 Q66 9 94 46 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M57 65 Q50 28 58 24 Q65 22 84 48 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.6"/>
        <path d="M190 74 Q200 16 186 12 Q174 9 146 46 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M183 65 Q190 28 182 24 Q175 22 156 48 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.6"/>
        <ellipse cx="120" cy="88" rx="74" ry="60" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <g clip-path="url(#s1HeadClip)">
          <path d="M104 28 Q106 42 104 54" stroke="${furDark}" stroke-width="6" stroke-linecap="round" fill="none"/>
          <path d="M120 26 L120 50" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <path d="M136 28 Q134 42 136 54" stroke="${furDark}" stroke-width="6" stroke-linecap="round" fill="none"/>
          <path d="M44 82 Q60 80 70 84" stroke="${furDark}" stroke-width="5" stroke-linecap="round" fill="none"/>
          <path d="M46 96 Q60 94 68 98" stroke="${furDark}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <path d="M196 82 Q180 80 170 84" stroke="${furDark}" stroke-width="5" stroke-linecap="round" fill="none"/>
          <path d="M194 96 Q180 94 172 98" stroke="${furDark}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <ellipse cx="120" cy="112" rx="34" ry="22" fill="${white}" opacity="0.88"/>
        </g>
        <ellipse cx="74" cy="99" rx="11" ry="6.5" fill="${earPink}" opacity="0.72"/>
        <ellipse cx="166" cy="99" rx="11" ry="6.5" fill="${earPink}" opacity="0.72"/>
        <path d="M74 82 Q91 65 108 82" stroke="${outline}" stroke-width="4.2" fill="none" stroke-linecap="round"/>
        <path d="M132 82 Q149 65 166 82" stroke="${outline}" stroke-width="4.2" fill="none" stroke-linecap="round"/>
        <path d="M111 94 Q120 89 129 94 Q125 103 120 104 Q115 103 111 94 Z" fill="${nosePink}" stroke="${outline}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M120 104 L120 110 M103 108 Q112 121 120 110 Q128 121 137 108" stroke="${outline}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M84 102 Q50 92 14 91" stroke="${white}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M82 108 Q46 105 10 111" stroke="${white}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M85 114 Q52 119 22 132" stroke="${white}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M156 102 Q190 92 226 91" stroke="${white}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M158 108 Q194 105 230 111" stroke="${white}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M155 114 Q188 119 218 132" stroke="${white}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <ellipse cx="80" cy="149" rx="22" ry="14" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M73 144 Q73 152 74 159 M87 144 Q87 152 86 159" stroke="${outline}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <ellipse cx="160" cy="149" rx="22" ry="14" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M153 144 Q153 152 154 159 M167 144 Q167 152 166 159" stroke="${outline}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      </svg>
    `;
  }

  if(state === 2) {
    return `
      <svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="s2EyeL"><ellipse cx="96" cy="74" rx="14" ry="13"/></clipPath>
          <clipPath id="s2EyeR"><ellipse cx="144" cy="74" rx="14" ry="13"/></clipPath>
        </defs>
        <rect x="62" y="210" width="28" height="74" rx="14" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <rect x="150" y="210" width="28" height="74" rx="14" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <path d="M152 266 C214 264 232 192 204 142" stroke="${outline}" stroke-width="27" stroke-linecap="round" fill="none"/>
        <path d="M152 266 C214 264 232 192 204 142" stroke="${furOrange}" stroke-width="22" stroke-linecap="round" fill="none"/>
        <path d="M211 160 C209 152 206 146 204 142" stroke="${white}" stroke-width="22" stroke-linecap="round" fill="none"/>
        <ellipse cx="120" cy="204" rx="54" ry="82" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <ellipse cx="120" cy="208" rx="30" ry="58" fill="${white}" stroke="${outline}" stroke-width="1.8"/>
        <ellipse cx="70" cy="283" rx="22" ry="14" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M62 280 Q62 288 63 294 M75 280 Q75 288 75 294" stroke="${outline}" stroke-width="1.6" fill="none"/>
        <ellipse cx="170" cy="283" rx="22" ry="14" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M165 280 Q165 288 165 294 M178 280 Q178 288 177 294" stroke="${outline}" stroke-width="1.6" fill="none"/>
        <path d="M89 ${sittingFrontPawTopY} C88 ${sittingFrontPawCurveY} 113 ${sittingFrontPawCurveY} 113 ${sittingFrontPawTopY} L113 278 L89 278 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M127 ${sittingFrontPawTopY} C127 ${sittingFrontPawCurveY} 152 ${sittingFrontPawCurveY} 151 ${sittingFrontPawTopY} L151 278 L127 278 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="101" cy="283" rx="16" ry="13" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <ellipse cx="139" cy="283" rx="16" ry="13" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M96 281 L96 293 M106 281 L106 293 M134 281 L134 293 M144 281 L144 293" stroke="${outline}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M68 76 Q58 28 70 22 Q82 20 102 54 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M74 68 Q67 36 74 32 Q80 30 94 54 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.5"/>
        <path d="M172 76 Q182 28 170 22 Q158 20 138 54 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M166 68 Q173 36 166 32 Q160 30 146 54 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.5"/>
        <ellipse cx="120" cy="88" rx="55" ry="46" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <ellipse cx="120" cy="106" rx="26" ry="17" fill="${white}" opacity="0.88"/>
        <g clip-path="url(#s2EyeL)">
          <ellipse cx="96" cy="74" rx="14" ry="13" fill="${white}"/>
          <g id="s2PupilNormalL">
            <ellipse cx="96" cy="69" rx="9" ry="8.5" fill="${eyeGreen}"/>
            <ellipse cx="96" cy="67" rx="3.2" ry="6" fill="#0d1a0d"/>
            <circle cx="99" cy="65" r="2.2" fill="${white}"/>
          </g>
          <g id="s2PupilSadL" opacity="0">
            <ellipse cx="96" cy="75" rx="10" ry="10.2" fill="${eyeGreen}"/>
            <ellipse cx="96" cy="76" rx="7" ry="7.6" fill="#0d1a0d"/>
            <circle cx="99.5" cy="70.5" r="3" fill="${white}"/>
            <circle cx="92" cy="79" r="1.8" fill="${white}"/>
          </g>
          <rect x="80" y="60" width="32" height="0" fill="${furOrange}">
            <animate attributeName="height" values="0;0;28;0;28;0;0" keyTimes="0;0.80;0.83;0.86;0.89;0.92;1" dur="5s" repeatCount="indefinite"/>
          </rect>
        </g>
        <ellipse cx="96" cy="74" rx="14" ry="13" fill="none" stroke="${outline}" stroke-width="2.2"/>
        <path d="M84 74 Q96 82 108 74" stroke="${outline}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0">
          <animate attributeName="opacity" values="0;0;1;0;1;0;0" keyTimes="0;0.80;0.83;0.86;0.89;0.92;1" dur="5s" repeatCount="indefinite"/>
        </path>
        <g clip-path="url(#s2EyeR)">
          <ellipse cx="144" cy="74" rx="14" ry="13" fill="${white}"/>
          <g id="s2PupilNormalR">
            <ellipse cx="144" cy="69" rx="9" ry="8.5" fill="${eyeGreen}"/>
            <ellipse cx="144" cy="67" rx="3.2" ry="6" fill="#0d1a0d"/>
            <circle cx="147" cy="65" r="2.2" fill="${white}"/>
          </g>
          <g id="s2PupilSadR" opacity="0">
            <ellipse cx="144" cy="75" rx="10" ry="10.2" fill="${eyeGreen}"/>
            <ellipse cx="144" cy="76" rx="7" ry="7.6" fill="#0d1a0d"/>
            <circle cx="147.5" cy="70.5" r="3" fill="${white}"/>
            <circle cx="140" cy="79" r="1.8" fill="${white}"/>
          </g>
          <rect x="128" y="60" width="32" height="0" fill="${furOrange}">
            <animate attributeName="height" values="0;0;28;0;28;0;0" keyTimes="0;0.80;0.83;0.86;0.89;0.92;1" dur="5s" repeatCount="indefinite"/>
          </rect>
        </g>
        <ellipse cx="144" cy="74" rx="14" ry="13" fill="none" stroke="${outline}" stroke-width="2.2"/>
        <path d="M132 74 Q144 82 156 74" stroke="${outline}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0">
          <animate attributeName="opacity" values="0;0;1;0;1;0;0" keyTimes="0;0.80;0.83;0.86;0.89;0.92;1" dur="5s" repeatCount="indefinite"/>
        </path>
        <g id="s2SadOverlay" opacity="0">
          <path d="M80 62 Q94 52 108 59" stroke="${outline}" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M160 62 Q146 52 132 59" stroke="${outline}" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M82 82 Q88 86 104 84" stroke="#6bd3ff" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M136 84 Q152 86 158 82" stroke="#6bd3ff" stroke-width="3" fill="none" stroke-linecap="round"/>
          <g class="tearDrop">
            <path d="M86 84 C82 91 81 97 86 99 C91 97 90 91 86 84 Z" fill="#6bd3ff" stroke="#2d7cb0" stroke-width="1"/>
            <circle cx="84.5" cy="94" r="1.2" fill="#e8f9ff"/>
          </g>
          <g class="tearDropDelayed">
            <path d="M154 84 C150 91 149 97 154 99 C159 97 158 91 154 84 Z" fill="#6bd3ff" stroke="#2d7cb0" stroke-width="1"/>
            <circle cx="152.5" cy="94" r="1.2" fill="#e8f9ff"/>
          </g>
        </g>
        <path d="M113 90 Q120 86 127 90 Q123.5 97 120 98 Q116.5 97 113 90 Z" fill="${nosePink}" stroke="${outline}" stroke-width="1.6" stroke-linejoin="round"/>
        <g id="s2Mouth">
          <path d="M120 98 L120 102 M109 101 Q114.5 109 120 102 Q125.5 109 131 101" stroke="${outline}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </g>
        <path d="M90 98 Q64 90 36 92" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M90 104 Q62 102 34 109" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M150 98 Q176 90 204 92" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M150 104 Q178 102 206 109" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </svg>
    `;
  }

  if(state === 3) {
    return `
      <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="s3BodyClip">
            <ellipse cx="138" cy="126" rx="85" ry="45"/>
          </clipPath>
          <clipPath id="s3HeadClip">
            <circle cx="238" cy="96" r="46"/>
          </clipPath>
        </defs>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="25 86 146; -25 86 146; 25 86 146" dur="${runLegsDuration}" repeatCount="indefinite"/>
          <rect x="74" y="138" width="24" height="66" rx="12" fill="#d97524" stroke="${outline}" stroke-width="2.4"/>
          <ellipse cx="88" cy="205" rx="16" ry="11" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-25 178 146; 25 178 146; -25 178 146" dur="${runLegsDuration}" repeatCount="indefinite"/>
          <rect x="166" y="138" width="24" height="66" rx="12" fill="#d97524" stroke="${outline}" stroke-width="2.4"/>
          <ellipse cx="180" cy="205" rx="16" ry="11" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-8 60 118; 10 60 118; -8 60 118" dur="${runLegsDuration}" repeatCount="indefinite"/>
          <path d="M60 118 C22 108 12 68 24 40" stroke="${outline}" stroke-width="25" stroke-linecap="round" fill="none"/>
          <path d="M60 118 C22 108 12 68 24 40" stroke="${furOrange}" stroke-width="20" stroke-linecap="round" fill="none"/>
          <path d="M19 56 C19 49 21 44 24 40" stroke="${white}" stroke-width="20" stroke-linecap="round" fill="none"/>
        </g>
        <ellipse cx="138" cy="126" rx="86" ry="46" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <g clip-path="url(#s3BodyClip)">
          <path d="M98 76 Q106 100 100 124" stroke="${furDark}" stroke-width="8" stroke-linecap="round" fill="none"/>
          <path d="M130 76 Q138 100 132 126" stroke="${furDark}" stroke-width="8" stroke-linecap="round" fill="none"/>
          <path d="M162 78 Q170 100 164 124" stroke="${furDark}" stroke-width="8" stroke-linecap="round" fill="none"/>
          <ellipse cx="140" cy="166" rx="64" ry="18" fill="${white}" opacity="0.9"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-25 102 146; 25 102 146; -25 102 146" dur="${runLegsDuration}" repeatCount="indefinite"/>
          <rect x="90" y="138" width="24" height="66" rx="12" fill="${furOrange}" stroke="${outline}" stroke-width="2.4"/>
          <ellipse cx="104" cy="205" rx="16" ry="11" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="25 194 146; -25 194 146; 25 194 146" dur="${runLegsDuration}" repeatCount="indefinite"/>
          <rect x="182" y="138" width="24" height="66" rx="12" fill="${furOrange}" stroke="${outline}" stroke-width="2.4"/>
          <ellipse cx="196" cy="205" rx="16" ry="11" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        </g>
        <g transform="translate(212, 114) scale(${runHeadScale}) translate(-212, -114)">
          <path d="M226 55 Q232 18 242 20 Q248 26 246 56 Z" fill="#d97524" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M206 58 Q210 14 224 14 Q234 22 234 54 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M213 53 Q215 26 223 25 Q228 30 229 51 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.5"/>
          <circle cx="238" cy="96" r="47" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
          <g clip-path="url(#s3HeadClip)">
            <path d="M236 48 Q238 60 236 70" stroke="${furDark}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
            <path d="M250 50 Q252 62 250 70" stroke="${furDark}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
            <ellipse cx="272" cy="112" rx="22" ry="16" fill="${white}" opacity="0.9"/>
          </g>
          <ellipse cx="264" cy="84" rx="11.5" ry="10.5" fill="${white}" stroke="${outline}" stroke-width="2.2"/>
          <ellipse cx="268" cy="84" rx="6.5" ry="7.8" fill="${eyeGreen}"/>
          <ellipse cx="270" cy="84" rx="2.4" ry="5.5" fill="#0d1a0d"/>
          <circle cx="271.5" cy="81" r="1.8" fill="${white}"/>
          <path d="M281 94 Q291 92 291 100 Q289 106 281 104 Z" fill="${nosePink}" stroke="${outline}" stroke-width="1.9" stroke-linejoin="round"/>
          <path d="M276 105 Q248 97 220 100" stroke="${white}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
          <path d="M276 110 Q246 110 218 118" stroke="${white}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
          <path d="M275 115 Q248 122 224 134" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          <path d="M282 106 Q270 120 258 109" stroke="${outline}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  if(state === 4) {
    return `
      <svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="s4HeadClip"><ellipse cx="110" cy="88" rx="57" ry="47"/></clipPath>
          <clipPath id="s4EyeL"><ellipse cx="85" cy="80" rx="14" ry="13"/></clipPath>
          <clipPath id="s4EyeR"><ellipse cx="135" cy="80" rx="14" ry="13"/></clipPath>
        </defs>
        <g class="s4BodyHead">
          <g transform="translate(0, 24)">
            <ellipse cx="110" cy="166" rx="64" ry="50" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
            <ellipse cx="110" cy="166" rx="34" ry="34" fill="${white}" stroke="${outline}" stroke-width="1.6"/>
            <path d="M58 74 Q48 26 60 22 Q72 20 92 54 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M64 66 Q58 34 65 31 Q71 30 84 54 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.5"/>
            <path d="M162 74 Q172 26 160 22 Q148 20 128 54 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M156 66 Q162 34 155 31 Q149 30 136 54 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.5"/>
            <ellipse cx="110" cy="88" rx="58" ry="48" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
            <g clip-path="url(#s4HeadClip)">
              <path d="M98 40 L98 58 M110 38 L110 55 M122 40 L122 58" stroke="${furDark}" stroke-width="5.2" stroke-linecap="round" fill="none"/>
              <ellipse cx="110" cy="108" rx="28" ry="18" fill="${white}" opacity="0.88"/>
            </g>
            <g clip-path="url(#s4EyeL)">
              <ellipse cx="85" cy="80" rx="14" ry="13" fill="${white}"/>
              <g class="s4Gaze">
                <ellipse cx="85" cy="80" rx="8.5" ry="9" fill="${eyeGreen}"/>
                <ellipse cx="85" cy="80" rx="2.8" ry="6.2" fill="#0d1a0d"/>
                <circle cx="87.5" cy="76.5" r="2" fill="${white}"/>
              </g>
            </g>
            <ellipse cx="85" cy="80" rx="14" ry="13" fill="none" stroke="${outline}" stroke-width="2.2"/>
            <g clip-path="url(#s4EyeR)">
              <ellipse cx="135" cy="80" rx="14" ry="13" fill="${white}"/>
              <g class="s4Gaze">
                <ellipse cx="135" cy="80" rx="8.5" ry="9" fill="${eyeGreen}"/>
                <ellipse cx="135" cy="80" rx="2.8" ry="6.2" fill="#0d1a0d"/>
                <circle cx="137.5" cy="76.5" r="2" fill="${white}"/>
              </g>
            </g>
            <ellipse cx="135" cy="80" rx="14" ry="13" fill="none" stroke="${outline}" stroke-width="2.2"/>
            <path d="M103 95 Q110 91 117 95 Q113.5 102 110 103 Q106.5 102 103 95 Z" fill="${nosePink}" stroke="${outline}" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M110 103 L110 108 M100 108 Q105 113 110 108 Q115 113 120 108" stroke="${outline}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <path d="M82 102 Q54 94 26 96" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <path d="M82 108 Q52 106 24 112" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <path d="M138 102 Q166 94 194 96" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <path d="M138 108 Q168 106 196 112" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          </g>
        </g>
        <g class="s4PawRight">
          <rect x="139" y="160" width="34" height="36" rx="14" fill="${furOrange}" stroke="${outline}" stroke-width="2.4"/>
          <ellipse cx="156" cy="172" rx="22" ry="16" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
          <path d="M148 166 L148 180 M156 165 L156 181 M164 166 L164 180" stroke="${outline}" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        <g class="s4PawLeft">
          <rect x="47" y="160" width="34" height="36" rx="14" fill="${furOrange}" stroke="${outline}" stroke-width="2.4"/>
          <ellipse cx="64" cy="172" rx="22" ry="16" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
          <path d="M56 166 L56 180 M64 165 L64 181 M72 166 L72 180" stroke="${outline}" stroke-width="1.5" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  if(state === 5) {
    return `
      <svg viewBox="0 0 220 240" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="s5BodyClip"><ellipse cx="98" cy="160" rx="50" ry="72"/></clipPath>
          <clipPath id="s5HeadClip"><ellipse cx="84" cy="78" rx="44" ry="37"/></clipPath>
        </defs>
        <g transform="translate(6, -8)">
          <path d="M134 204 C186 206 202 156 184 126" stroke="${outline}" stroke-width="24" stroke-linecap="round" fill="none"/>
          <path d="M134 204 C186 206 202 156 184 126" stroke="${furOrange}" stroke-width="19" stroke-linecap="round" fill="none"/>
          <path d="M190 140 C188 134 186 129 184 126" stroke="${white}" stroke-width="19" stroke-linecap="round" fill="none"/>
          <ellipse cx="98" cy="160" rx="50" ry="72" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
          <g clip-path="url(#s5BodyClip)">
            <ellipse cx="76" cy="172" rx="27" ry="54" fill="${white}" stroke="${outline}" stroke-width="1.6"/>
            <path d="M110 128 Q134 130 152 138" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
            <path d="M116 150 Q138 152 156 160" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
            <path d="M112 172 Q134 174 152 182" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          </g>
          <path d="M90 132 Q66 124 52 108" stroke="${outline}" stroke-width="20" stroke-linecap="round" fill="none"/>
          <path d="M90 132 Q66 124 52 108" stroke="${furOrange}" stroke-width="15" stroke-linecap="round" fill="none"/>
          <ellipse cx="48" cy="105" rx="12" ry="9" fill="${white}" stroke="${outline}" stroke-width="2.2"/>
          <g class="s5HeadShake">
            <path d="M50 64 Q38 26 48 22 Q58 20 72 44 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M54 58 Q46 33 52 30 Q58 30 68 46 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
            <path d="M118 64 Q130 26 120 22 Q110 20 96 44 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M114 58 Q122 33 116 30 Q110 30 100 46 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
            <ellipse cx="84" cy="78" rx="45" ry="38" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
            <g clip-path="url(#s5HeadClip)">
              <path d="M74 38 L74 50 M84 36 L84 48 M94 38 L94 50" stroke="${furDark}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
              <ellipse cx="84" cy="92" rx="28" ry="18" fill="${white}" opacity="0.9"/>
            </g>
            <ellipse cx="67" cy="62" rx="10.5" ry="15" fill="${white}" stroke="${outline}" stroke-width="2.2"/>
            <ellipse cx="67" cy="67" rx="6.8" ry="9.5" fill="${eyeGreen}"/>
            <ellipse cx="67" cy="68" rx="2.4" ry="6.8" fill="#0d1a0d"/>
            <circle cx="69" cy="63" r="2" fill="${white}"/>
            <ellipse cx="101" cy="62" rx="10.5" ry="15" fill="${white}" stroke="${outline}" stroke-width="2.2"/>
            <ellipse cx="101" cy="67" rx="6.8" ry="9.5" fill="${eyeGreen}"/>
            <ellipse cx="101" cy="68" rx="2.4" ry="6.8" fill="#0d1a0d"/>
            <circle cx="103" cy="63" r="2" fill="${white}"/>
            <path d="M77 74 Q84 70 91 74 Q87.5 80 84 81 Q80.5 80 77 74 Z" fill="${nosePink}" stroke="${outline}" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M68 82 Q84 79 100 82 Q96 98 84 98 Q72 98 68 82 Z" fill="#4a1118" stroke="${outline}" stroke-width="2.2" stroke-linejoin="round"/>
            <polygon points="73,82 79,82 76,90" fill="${white}" stroke="${outline}" stroke-width="1"/>
            <polygon points="89,82 95,82 92,90" fill="${white}" stroke="${outline}" stroke-width="1"/>
            <polygon points="76,97 81,97 78.5,91" fill="${white}" stroke="${outline}" stroke-width="1"/>
            <polygon points="87,97 92,97 89.5,91" fill="${white}" stroke="${outline}" stroke-width="1"/>
            <path d="M56 78 Q30 70 6 72" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
            <path d="M56 84 Q28 82 4 90" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
            <path d="M112 78 Q138 70 162 72" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
            <path d="M112 84 Q140 82 164 90" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
          </g>
        </g>
        <ellipse cx="66" cy="224" rx="21" ry="13" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <ellipse cx="132" cy="224" rx="21" ry="13" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
      </svg>
    `;
  }

  if(state === 6) {
    return `
      <svg viewBox="0 0 260 165" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="s6BodyClip"><ellipse cx="150" cy="60" rx="63" ry="26"/></clipPath>
          <clipPath id="s6HeadClip"><ellipse cx="78" cy="50" rx="32" ry="26"/></clipPath>
        </defs>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-8 204 68; 10 204 68; -8 204 68" dur="2.8s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"/>
          <path d="M204 68 C228 84 224 126 214 152" stroke="${outline}" stroke-width="20" stroke-linecap="round" fill="none"/>
          <path d="M204 68 C228 84 224 126 214 152" stroke="${furOrange}" stroke-width="15" stroke-linecap="round" fill="none"/>
          <path d="M219 138 C217 143 215 148 214 152" stroke="${white}" stroke-width="15" stroke-linecap="round" fill="none"/>
        </g>
        <ellipse cx="150" cy="60" rx="64" ry="27" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <g clip-path="url(#s6BodyClip)">
          <path d="M126 30 Q130 46 126 58" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <path d="M150 30 Q154 46 150 60" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <path d="M174 32 Q178 46 174 58" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <ellipse cx="144" cy="77" rx="44" ry="12" fill="${white}" stroke="${outline}" stroke-width="1.6"/>
        </g>
        <ellipse cx="78" cy="84" rx="13" ry="10" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        <path d="M74 81 L74 91 M82 81 L82 91" stroke="${outline}" stroke-width="1.4" stroke-linecap="round"/>
        <ellipse cx="104" cy="84" rx="13" ry="10" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        <path d="M100 81 L100 91 M108 81 L108 91" stroke="${outline}" stroke-width="1.4" stroke-linecap="round"/>
        <ellipse cx="170" cy="84" rx="13" ry="10" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        <path d="M166 81 L166 91 M174 81 L174 91" stroke="${outline}" stroke-width="1.4" stroke-linecap="round"/>
        <ellipse cx="196" cy="84" rx="13" ry="10" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        <path d="M192 81 L192 91 M200 81 L200 91" stroke="${outline}" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M56 38 Q48 14 58 12 Q67 11 76 30 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M59 34 Q54 19 60 17 Q65 17 72 30 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
        <path d="M100 38 Q110 14 100 12 Q91 11 82 30 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M97 34 Q103 19 97 17 Q92 17 85 30 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
        <ellipse cx="78" cy="50" rx="33" ry="27" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <g clip-path="url(#s6HeadClip)">
          <path d="M70 24 L70 34 M78 22 L78 33 M86 24 L86 34" stroke="${furDark}" stroke-width="4" stroke-linecap="round" fill="none"/>
          <ellipse cx="72" cy="62.5" rx="13" ry="9" fill="${white}" opacity="0.9"/>
        </g>
        <ellipse cx="62" cy="46" rx="9" ry="9" fill="${white}" stroke="${outline}" stroke-width="2"/>
        <ellipse cx="60" cy="49" rx="5.5" ry="5.5" fill="${eyeGreen}"/>
        <ellipse cx="59" cy="50" rx="2" ry="3.8" fill="#0d1a0d"/>
        <circle cx="58" cy="46.5" r="1.5" fill="${white}"/>
        <ellipse cx="88" cy="46" rx="9" ry="9" fill="${white}" stroke="${outline}" stroke-width="2"/>
        <ellipse cx="86" cy="49" rx="5.5" ry="5.5" fill="${eyeGreen}"/>
        <ellipse cx="85" cy="50" rx="2" ry="3.8" fill="#0d1a0d"/>
        <circle cx="84" cy="46.5" r="1.5" fill="${white}"/>
        <path d="M67 56 Q72 52 77 56 Q74.5 61 72 62 Q69.5 61 67 56 Z" fill="${nosePink}" stroke="${outline}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M65 65 Q72 70 79 65" stroke="${outline}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M56 59 Q32 54 12 56" stroke="${white}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <path d="M56 64 Q30 63 10 70" stroke="${white}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <path d="M94 59 Q118 54 138 56" stroke="${white}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <path d="M94 64 Q120 63 140 70" stroke="${white}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      </svg>
    `;
  }
  return "";
}

function setInviteCatMood(mood) {
  const mouthEl = document.getElementById("s2Mouth");
  const sadOverlay = document.getElementById("s2SadOverlay");
  const pupilNormalL = document.getElementById("s2PupilNormalL");
  const pupilNormalR = document.getElementById("s2PupilNormalR");
  const pupilSadL = document.getElementById("s2PupilSadL");
  const pupilSadR = document.getElementById("s2PupilSadR");
  if(!mouthEl) return;

  if(mood === "flat") mouthEl.innerHTML = `<line x1="108" y1="104" x2="132" y2="104" stroke="${outline}" stroke-width="2.6" stroke-linecap="round"/>`;
  if(mood === "frown" || mood === "sadTears") mouthEl.innerHTML = `<path d="M107 108 Q120 97 133 108" stroke="${outline}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;

  const isSad = mood === "sadTears";
  if(sadOverlay) sadOverlay.setAttribute("opacity", isSad ? "1" : "0");
  if(pupilNormalL) pupilNormalL.setAttribute("opacity", isSad ? "0" : "1");
  if(pupilNormalR) pupilNormalR.setAttribute("opacity", isSad ? "0" : "1");
  if(pupilSadL) pupilSadL.setAttribute("opacity", isSad ? "1" : "0");
  if(pupilSadR) pupilSadR.setAttribute("opacity", isSad ? "1" : "0");
}

const soundEngine = {
  ctx: null,
  masterGain: null,
  muted: false,
  musicTimer: null,
  musicNoteIdx: 0,
  purrStopFn: null,
  growlStopFn: null,
  noiseBuffer: null,
  activeGrowlStopFn: null,
  brownNoiseBuffer: null,
  glottalWave: null,

  ensureStarted() {
    if(!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if(!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.72;
      this.masterGain.connect(this.ctx.destination);
      const len = this.ctx.sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      this.brownNoiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const brownData = this.brownNoiseBuffer.getChannelData(0);
      let brownLast = 0;
      for(let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        brownLast = (brownLast + 0.03 * w) / 1.03;
        brownData[i] = brownLast * 2.5;
      }

      const harmonics = 14;
      const real = new Float32Array(harmonics + 1);
      const imag = new Float32Array(harmonics + 1);
      for(let k = 1; k <= harmonics; k++) imag[k] = Math.pow(1 / k, 1.15);
      this.glottalWave = this.ctx.createPeriodicWave(real, imag);
      const data = this.noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for(let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.04 * w) / 1.04;
        data[i] = lastOut * 2.8;
      }
    }
    if(this.ctx.state === "suspended") this.ctx.resume();
    return true;
  },

  toggleMute() {
    this.muted = !this.muted;
    if(this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.05);
    return this.muted;
  },

  startMusic() {
    if(!this.ensureStarted() || this.musicTimer) return;
    const notes = [
      392.00, 523.25, 659.25, 587.33, 523.25, 659.25, 783.99, 659.25,
      587.33, 493.88, 392.00, 523.25, 440.00, 523.25, 659.25, 523.25,
      392.00, 523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33,
      523.25, 493.88, 440.00, 493.88, 523.25, 392.00, 329.63, 0
    ];
    const bassNotes = [
      130.81, 0, 0, 0, 164.81, 0, 0, 0,
      196.00, 0, 0, 0, 174.61, 0, 0, 0,
      130.81, 0, 0, 0, 174.61, 0, 0, 0,
      196.00, 0, 0, 0, 130.81, 0, 0, 0
    ];

    const playStep = () => {
      if(!this.ctx || this.muted) {
        this.musicNoteIdx = (this.musicNoteIdx + 1) % notes.length;
        return;
      }
      const now = this.ctx.currentTime;
      const freq = notes[this.musicNoteIdx];
      if(freq > 0) {
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        overtone.type = "triangle";
        overtone.frequency.value = freq * 2;
        const overtoneGain = this.ctx.createGain();
        overtoneGain.gain.value = 0.08;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.085, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        overtone.start(now);
        osc.stop(now + 0.9);
        overtone.stop(now + 0.9);
      }

      const bFreq = bassNotes[this.musicNoteIdx];
      if(bFreq > 0) {
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = "sine";
        bOsc.frequency.value = bFreq;
        bGain.gain.setValueAtTime(0.0001, now);
        bGain.gain.exponentialRampToValueAtTime(0.04, now + 0.08);
        bGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
        bOsc.connect(bGain);
        bGain.connect(this.masterGain);
        bOsc.start(now);
        bOsc.stop(now + 1.85);
      }

      this.musicNoteIdx = (this.musicNoteIdx + 1) % notes.length;
    };

    playStep();
    this.musicTimer = setInterval(playStep, 480);
  },

  playMeow(style = "warm") {
    if(!this.ensureStarted() || this.muted) return;
    const profiles = {
      warm: { dur: 0.62, p: [360, 620, 540, 380], f1: [480, 780, 560], f2: [1100, 1750, 1050], vol: 0.24, vibRate: 4.8, vibDepth: 8, sawMix: 0.25, trill: 0 },
      curious: { dur: 0.50, p: [380, 520, 820, 940], f1: [500, 760, 980], f2: [1150, 1700, 2250], vol: 0.22, vibRate: 5.2, vibDepth: 6, sawMix: 0.32, trill: 0 },
      lazy: { dur: 0.94, p: [390, 580, 490, 310], f1: [490, 760, 510], f2: [1080, 1680, 980], vol: 0.23, vibRate: 4.4, vibDepth: 9, sawMix: 0.28, trill: 0 },
      casual: { dur: 0.28, p: [410, 610, 560, 420], f1: [520, 790, 610], f2: [1180, 1780, 1200], vol: 0.23, vibRate: 5.0, vibDepth: 5, sawMix: 0.34, trill: 0 },
      annoyed: { dur: 0.44, p: [360, 390, 340, 260], f1: [490, 560, 430], f2: [1100, 1280, 880], vol: 0.26, vibRate: 7.2, vibDepth: 14, sawMix: 0.58, trill: 0 },
      tremble: { dur: 0.66, p: [560, 690, 550, 380], f1: [640, 820, 540], f2: [1460, 1880, 1080], vol: 0.22, vibRate: 8.2, vibDepth: 24, sawMix: 0.30, trill: 0 },
      chirp: { dur: 0.22, p: [450, 780, 860, 760], f1: [560, 940, 880], f2: [1300, 2160, 1920], vol: 0.21, vibRate: 6.0, vibDepth: 5, sawMix: 0.24, trill: 28 },
      sad: { dur: 0.88, p: [620, 760, 530, 310], f1: [680, 860, 480], f2: [1500, 1950, 920], vol: 0.25, vibRate: 6.8, vibDepth: 22, sawMix: 0.35, trill: 0 }
    };
    const cfg = profiles[style] || profiles.warm;
    const now = this.ctx.currentTime;
    const d = cfg.dur;

    const oscA = this.ctx.createOscillator();
    oscA.type = "triangle";
    const oscB = this.ctx.createOscillator();
    oscB.type = "sawtooth";
    const mixB = this.ctx.createGain();
    mixB.gain.value = cfg.sawMix;

    const vib = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    vib.frequency.value = cfg.vibRate;
    vibGain.gain.value = cfg.vibDepth;
    vib.connect(vibGain);
    vibGain.connect(oscA.frequency);
    vibGain.connect(oscB.frequency);

    [oscA, oscB].forEach(o => {
      o.frequency.setValueAtTime(cfg.p[0], now);
      o.frequency.exponentialRampToValueAtTime(cfg.p[1], now + d * 0.24);
      o.frequency.exponentialRampToValueAtTime(cfg.p[2], now + d * 0.65);
      o.frequency.exponentialRampToValueAtTime(cfg.p[3], now + d);
    });

    const trillBus = this.ctx.createGain();
    trillBus.gain.value = 1;

    if(cfg.trill > 0) {
      const trillOsc = this.ctx.createOscillator();
      trillOsc.frequency.value = cfg.trill;
      const trillDepth = this.ctx.createGain();
      trillDepth.gain.setValueAtTime(0.28, now);
      trillDepth.gain.linearRampToValueAtTime(0.0001, now + d * 0.45);
      trillOsc.connect(trillDepth);
      trillDepth.connect(trillBus.gain);
      trillOsc.start(now);
      trillOsc.stop(now + d + 0.04);
    }

    const f1 = this.ctx.createBiquadFilter();
    f1.type = "bandpass";
    f1.Q.value = 3.8;
    f1.frequency.setValueAtTime(cfg.f1[0], now);
    f1.frequency.exponentialRampToValueAtTime(cfg.f1[1], now + d * 0.3);
    f1.frequency.exponentialRampToValueAtTime(cfg.f1[2], now + d);

    const f2 = this.ctx.createBiquadFilter();
    f2.type = "bandpass";
    f2.Q.value = 5.2;
    f2.frequency.setValueAtTime(cfg.f2[0], now);
    f2.frequency.exponentialRampToValueAtTime(cfg.f2[1], now + d * 0.3);
    f2.frequency.exponentialRampToValueAtTime(cfg.f2[2], now + d);

    const f2Gain = this.ctx.createGain();
    f2Gain.gain.value = 0.55;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(cfg.vol, now + Math.min(0.055, d * 0.22));
    env.gain.exponentialRampToValueAtTime(cfg.vol * 0.72, now + d * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, now + d);

    oscA.connect(trillBus);
    oscB.connect(mixB);
    mixB.connect(trillBus);
    trillBus.connect(f1);
    trillBus.connect(f2);
    f1.connect(env);
    f2.connect(f2Gain);
    f2Gain.connect(env);
    env.connect(this.masterGain);

    oscA.start(now);
    oscB.start(now);
    vib.start(now);
    oscA.stop(now + d + 0.04);
    oscB.stop(now + d + 0.04);
    vib.stop(now + d + 0.04);
  },

stopLoops() {
    if(this.purrStopFn) {
      this.purrStopFn();
      this.purrStopFn = null;
    }
    if(this.growlStopFn) {
      this.growlStopFn();
      this.growlStopFn = null;
    }
    if(this.activeGrowlStopFn) {
      this.activeGrowlStopFn();
      this.activeGrowlStopFn = null;
    }
  },

  startPurr() {
    this.stopLoops();
    if(!this.ensureStarted() || this.muted) return;
    const now = this.ctx.currentTime;

    const sawOsc = this.ctx.createOscillator();
    sawOsc.type = "sawtooth";
    sawOsc.frequency.value = 26;

    const bodyFilter = this.ctx.createBiquadFilter();
    bodyFilter.type = "bandpass";
    bodyFilter.frequency.value = 230;
    bodyFilter.Q.value = 0.9;

    const sawGain = this.ctx.createGain();
    sawGain.gain.value = 0.92;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    noise.loop = true;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.value = 310;
    noiseFilter.Q.value = 1.1;

    const noiseTremolo = this.ctx.createGain();
    noiseTremolo.gain.value = 0.34;

    const pulseLfo = this.ctx.createOscillator();
    pulseLfo.frequency.value = 26;
    const pulseDepth = this.ctx.createGain();
    pulseDepth.gain.value = 0.22;

    const purrBus = this.ctx.createGain();
    purrBus.gain.setValueAtTime(0.08, now);

    pulseLfo.connect(pulseDepth);
    pulseDepth.connect(noiseTremolo.gain);

    sawOsc.connect(bodyFilter);
    bodyFilter.connect(sawGain);
    sawGain.connect(purrBus);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseTremolo);
    noiseTremolo.connect(purrBus);

    purrBus.connect(this.masterGain);

    sawOsc.start(now);
    noise.start(now);
    pulseLfo.start(now);

    let active = true;
    let cycleTimer = null;

    // Хвилі дихання (вдих і видих без повної тиші)
    const runCycle = () => {
      if(!active || !this.ctx) return;
      const t = this.ctx.currentTime;
      const dip = 0.11;
      const inhalePeak = 0.78;
      const exhalePeak = 0.62;

      purrBus.gain.cancelScheduledValues(t);
      purrBus.gain.setValueAtTime(Math.max(dip, purrBus.gain.value), t);
      purrBus.gain.linearRampToValueAtTime(inhalePeak, t + 0.56);
      purrBus.gain.linearRampToValueAtTime(inhalePeak * 0.86, t + 0.86);
      purrBus.gain.linearRampToValueAtTime(dip, t + 1.28);
      purrBus.gain.linearRampToValueAtTime(exhalePeak, t + 1.84);
      purrBus.gain.linearRampToValueAtTime(exhalePeak * 0.84, t + 2.16);
      purrBus.gain.linearRampToValueAtTime(dip, t + 2.62);

      sawOsc.frequency.cancelScheduledValues(t);
      sawOsc.frequency.setValueAtTime(25.5, t);
      sawOsc.frequency.linearRampToValueAtTime(28, t + 0.65);
      sawOsc.frequency.linearRampToValueAtTime(25, t + 1.28);
      sawOsc.frequency.linearRampToValueAtTime(26.5, t + 1.85);
      sawOsc.frequency.linearRampToValueAtTime(24.5, t + 2.62);

      bodyFilter.frequency.cancelScheduledValues(t);
      bodyFilter.frequency.setValueAtTime(215, t);
      bodyFilter.frequency.linearRampToValueAtTime(285, t + 0.65);
      bodyFilter.frequency.linearRampToValueAtTime(205, t + 1.28);
      bodyFilter.frequency.linearRampToValueAtTime(255, t + 1.85);
      bodyFilter.frequency.linearRampToValueAtTime(195, t + 2.62);

      cycleTimer = setTimeout(runCycle, 2620);
    };

    runCycle();

    this.purrStopFn = () => {
      active = false;
      if(cycleTimer) clearTimeout(cycleTimer);
      const stopAt = this.ctx.currentTime;
      purrBus.gain.cancelScheduledValues(stopAt);
      sawOsc.frequency.cancelScheduledValues(stopAt);
      bodyFilter.frequency.cancelScheduledValues(stopAt);
      purrBus.gain.setValueAtTime(Math.max(0.0001, purrBus.gain.value), stopAt);
      purrBus.gain.linearRampToValueAtTime(0.0001, stopAt + 0.08);
      setTimeout(() => {
        try {
          sawOsc.stop();
          noise.stop();
          pulseLfo.stop();
        } catch(e) {
        }
      }, 110);
    };
  },

makeWarmCurve(drive) {
    const samples = 512;
    const curve = new Float32Array(samples);
    const norm = Math.tanh(drive);
    for(let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = Math.tanh(x * drive) / norm;
    }
    return curve;
  },

  playGrowlBurst(duration = 0.95, withCrunch = false) {
    if(this.activeGrowlStopFn) this.activeGrowlStopFn();
    if(!this.ensureStarted() || this.muted) return;
    const now = this.ctx.currentTime;
    const d = duration;
    const mid = Math.min(0.5625, d * 0.6);

    const osc = this.ctx.createOscillator();
    osc.setPeriodicWave(this.glottalWave);
    osc.frequency.setValueAtTime(74, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + mid);
    osc.frequency.exponentialRampToValueAtTime(67, now + d);

    const subOsc = this.ctx.createOscillator();
    subOsc.type = "triangle";
    subOsc.frequency.setValueAtTime(37, now);
    subOsc.frequency.exponentialRampToValueAtTime(35, now + mid);
    subOsc.frequency.exponentialRampToValueAtTime(33.5, now + d);

    const oscGain = this.ctx.createGain();
    oscGain.gain.value = 0.72;
    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.30;

    const flutterLfo = this.ctx.createOscillator();
    flutterLfo.type = "triangle";
    flutterLfo.frequency.value = 26;

    const driftSrc = this.ctx.createBufferSource();
    driftSrc.buffer = this.brownNoiseBuffer;
    driftSrc.loop = true;
    const driftLp = this.ctx.createBiquadFilter();
    driftLp.type = "lowpass";
    driftLp.frequency.value = 4;
    const driftGain = this.ctx.createGain();
    driftGain.gain.value = 2.8;
    driftSrc.connect(driftLp);
    driftLp.connect(driftGain);
    driftGain.connect(flutterLfo.frequency);

    const pitchVibGain = this.ctx.createGain();
    pitchVibGain.gain.value = 3.0;
    flutterLfo.connect(pitchVibGain);
    pitchVibGain.connect(osc.frequency);

    const depth = 0.78;
    const ampModNode = this.ctx.createGain();
    ampModNode.gain.value = 1 - depth * 0.5;
    const ampDepth = this.ctx.createGain();
    ampDepth.gain.value = depth * 0.5;
    flutterLfo.connect(ampDepth);
    ampDepth.connect(ampModNode.gain);

    const throatNoise = this.ctx.createBufferSource();
    throatNoise.buffer = this.brownNoiseBuffer;
    throatNoise.loop = true;
    const throatBp = this.ctx.createBiquadFilter();
    throatBp.type = "bandpass";
    throatBp.frequency.value = 320;
    throatBp.Q.value = 1.0;
    const throatNoiseGain = this.ctx.createGain();
    throatNoiseGain.gain.value = 0.18;

    const shaper = this.ctx.createWaveShaper();
    shaper.curve = this.makeWarmCurve(1.55);

    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 45;

    const fChest = this.ctx.createBiquadFilter();
    fChest.type = "peaking";
    fChest.frequency.value = 185;
    fChest.Q.value = 1.2;
    fChest.gain.value = 6;

    const fMouth = this.ctx.createBiquadFilter();
    fMouth.type = "peaking";
    fMouth.Q.value = 2.0;
    fMouth.gain.value = 7;
    fMouth.frequency.setValueAtTime(420, now);
    fMouth.frequency.exponentialRampToValueAtTime(400, now + mid);
    fMouth.frequency.exponentialRampToValueAtTime(377, now + d);

    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 880;
    lp.Q.value = 0.8;

    const vol = 0.38;
    const atk = Math.min(0.1, d * 0.3);
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(vol, now + atk);
    env.gain.linearRampToValueAtTime(vol * 0.85, now + d * 0.74);
    env.gain.exponentialRampToValueAtTime(0.0001, now + d);

    osc.connect(oscGain);
    subOsc.connect(subGain);
    throatNoise.connect(throatBp);
    throatBp.connect(throatNoiseGain);

    oscGain.connect(ampModNode);
    subGain.connect(ampModNode);
    throatNoiseGain.connect(ampModNode);

    ampModNode.connect(shaper);
    shaper.connect(hp);
    hp.connect(fChest);
    fChest.connect(fMouth);
    fMouth.connect(lp);
    lp.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    subOsc.start(now);
    flutterLfo.start(now);
    driftSrc.start(now);
    throatNoise.start(now);

    osc.stop(now + d + 0.08);
    subOsc.stop(now + d + 0.08);
    flutterLfo.stop(now + d + 0.08);
    driftSrc.stop(now + d + 0.08);
    throatNoise.stop(now + d + 0.08);

    let stopped = false;
    const stopBurst = () => {
      if(stopped) return;
      stopped = true;
      if(this.activeGrowlStopFn === stopBurst) this.activeGrowlStopFn = null;
      const stopAt = this.ctx.currentTime;
      env.gain.cancelScheduledValues(stopAt);
      env.gain.setValueAtTime(Math.max(0.0001, env.gain.value), stopAt);
      env.gain.linearRampToValueAtTime(0.0001, stopAt + 0.05);
      setTimeout(() => {
        try {
          osc.stop();
          subOsc.stop();
          flutterLfo.stop();
          driftSrc.stop();
          throatNoise.stop();
        } catch(e) {
        }
      }, 70);
    };

    osc.onended = () => {
      if(this.activeGrowlStopFn === stopBurst) this.activeGrowlStopFn = null;
    };
    this.activeGrowlStopFn = stopBurst;

    if(withCrunch) {
      [d * 0.22, d * 0.55].forEach(offset => {
        const pop = this.ctx.createOscillator();
        const popGain = this.ctx.createGain();
        pop.type = "triangle";
        pop.frequency.setValueAtTime(1450 + Math.random() * 420, now + offset);
        pop.frequency.exponentialRampToValueAtTime(420, now + offset + 0.045);
        popGain.gain.setValueAtTime(0.075, now + offset);
        popGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.05);
        pop.connect(popGain);
        popGain.connect(this.masterGain);
        pop.start(now + offset);
        pop.stop(now + offset + 0.055);
      });
    }
  },

  startGrowl() {
    this.stopLoops();
    if(!this.ensureStarted() || this.muted) return;
    let active = true;
    let timerId = null;

    // 950 мс ричання плюс 500 мс паузи між повторами
    const loop = () => {
      if(!active) return;
      this.playGrowlBurst(0.95, true);
      timerId = setTimeout(loop, 1450);
    };

    loop();
    this.growlStopFn = () => {
      active = false;
      if(timerId) clearTimeout(timerId);
    };
  }
};

const envelopeScreen = document.getElementById("envelopeScreen");
const catScreen = document.getElementById("catScreen");
const inviteScreen = document.getElementById("inviteScreen");
const finalScreen = document.getElementById("finalScreen");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const envelope = document.getElementById("envelope");
const messageFrame = document.getElementById("messageFrame");
const messageText = document.getElementById("messageText");
const catUnderCard = document.getElementById("catUnderCard");
const catOnCard = document.getElementById("catOnCard");
const catOnScreen = document.getElementById("catOnScreen");
const catState5Back = document.getElementById("catState5Back");
const catState5Front = document.getElementById("catState5Front");
const inviteCat = document.getElementById("inviteCat");
const inviteText = document.getElementById("inviteText");
const finalCat = document.getElementById("finalCat");
const acceptBtn = document.getElementById("acceptBtn");
const declineBtn = document.getElementById("declineBtn");
const soundToggle = document.getElementById("soundToggle");

let stepIndex = 0;
let declineCount = 0;
let inviteAccepted = false;
let timerInterval = null;
const isTestMode = new URLSearchParams(window.location.search).get("test") === "1";

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  screen.classList.add("active");
}

function padZero(value) {
  return String(value).padStart(2, "0");
}

function updateTimer() {
  const diff = targetDate - Date.now();
  if(diff <= 0 || isTestMode) {
    if(timerInterval) clearInterval(timerInterval);
    showScreen(envelopeScreen);
    return;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  daysEl.textContent = padZero(days);
  hoursEl.textContent = padZero(hours);
  minutesEl.textContent = padZero(minutes);
  secondsEl.textContent = padZero(seconds);
}

function clearCatSlots() {
  catUnderCard.innerHTML = "";
  catUnderCard.className = "catUnderCard";
  catOnCard.innerHTML = "";
  catOnCard.className = "catOnCard";
  catOnScreen.innerHTML = "";
  catOnScreen.className = "catOnScreen";
  catOnScreen.style.animationDuration = "";
  catOnScreen.style.width = "";
  catOnScreen.style.height = "";
  catState5Back.innerHTML = "";
  catState5Front.innerHTML = "";
  messageFrame.classList.remove("hasCatOnTop");
}

function renderGreetingStep() {
  const step = greetingSteps[stepIndex];
  clearCatSlots();
  soundEngine.stopLoops();
  messageText.textContent = step.text;

  if(step.state === 1) {
    catUnderCard.className = "catUnderCard cat-state-1";
    catUnderCard.innerHTML = getCatSvg(1);
    soundEngine.playMeow("chirp");
    return;
  }

  if(step.state === 2) {
    catOnScreen.className = "catOnScreen cat-state-2";
    catOnScreen.innerHTML = getCatSvg(2);
    soundEngine.playMeow("warm");
    return;
  }

  if(step.state === 3) {
    const baseW = window.innerWidth <= 480 ? 235 : 307;
    const baseH = window.innerWidth <= 480 ? 161 : 211;
    const distance = window.innerWidth / 2 + 320;
    const durationSec = Math.max(1.8, distance / runCatSpeedPxPerSec);
    catOnScreen.className = "catOnScreen cat-state-3";
    catOnScreen.style.width = `${Math.round(baseW * runCatScale)}px`;
    catOnScreen.style.height = `${Math.round(baseH * runCatScale)}px`;
    catOnScreen.style.animationDuration = `${durationSec.toFixed(2)}s`;
    catOnScreen.innerHTML = getCatSvg(3);
    soundEngine.playMeow("casual");
    return;
  }

  if(step.state === 4) {
    catOnScreen.className = "catOnScreen cat-state-4";
    catOnScreen.innerHTML = getCatSvg(4);
    soundEngine.playMeow("lazy");
    return;
  }

  if(step.state === 5) {
    catState5Back.innerHTML = getCatSvg(5);
    catState5Front.innerHTML = getCatState5FrontPawSvg();
    soundEngine.startGrowl();
    return;
  }

  if(step.state === 6) {
    messageFrame.classList.add("hasCatOnTop");
    catOnCard.className = "catOnCard cat-state-6";
    catOnCard.innerHTML = getCatSvg(6);
    soundEngine.startPurr();
  }
}

function triggerAccept() {
  if(inviteAccepted) return;
  inviteAccepted = true;
  soundEngine.stopLoops();
  soundEngine.startMusic();
  soundEngine.playMeow("warm");
  declineBtn.style.display = "none";
  finalCat.className = "catUnderCard cat-state-1";
  finalCat.innerHTML = getCatSvg(1);
  showScreen(finalScreen);
  launchConfetti();
}

function moveDeclineButtonRandomly() {
  const padding = 24;
  const btnRect = declineBtn.getBoundingClientRect();
  const acceptRect = acceptBtn.getBoundingClientRect();
  const maxX = Math.max(padding, window.innerWidth - btnRect.width - padding);
  const maxY = Math.max(padding, window.innerHeight - btnRect.height - padding);

  let randomX = padding;
  let randomY = padding;
  for(let attempt = 0; attempt < 12; attempt++) {
    randomX = Math.floor(padding + Math.random() * Math.max(1, maxX - padding));
    randomY = Math.floor(padding + Math.random() * Math.max(1, maxY - padding));
    const hitsAccept =
      randomX + btnRect.width > acceptRect.left - 12 &&
      randomX < acceptRect.right + 12 &&
      randomY + btnRect.height > acceptRect.top - 12 &&
      randomY < acceptRect.bottom + 12;
    const hitsSound = randomX > window.innerWidth - 84 && randomY < 76;
    if(!hitsAccept && !hitsSound) break;
  }

  declineBtn.style.position = "fixed";
  declineBtn.style.margin = "0";
  declineBtn.style.left = `${randomX}px`;
  declineBtn.style.top = `${randomY}px`;
}

function interceptDeclineWithAccept() {
  const acceptRect = acceptBtn.getBoundingClientRect();
  const declineRect = declineBtn.getBoundingClientRect();
  const targetX = Math.max(10, Math.min(window.innerWidth - acceptRect.width - 10, declineRect.left + declineRect.width / 2 - acceptRect.width / 2));
  const targetY = Math.max(10, Math.min(window.innerHeight - acceptRect.height - 10, declineRect.top + declineRect.height / 2 - acceptRect.height / 2));

  acceptBtn.style.pointerEvents = "none";
  declineBtn.style.pointerEvents = "none";
  acceptBtn.style.position = "fixed";
  acceptBtn.style.left = `${acceptRect.left}px`;
  acceptBtn.style.top = `${acceptRect.top}px`;
  acceptBtn.style.width = `${acceptRect.width}px`;
  acceptBtn.style.margin = "0";
  acceptBtn.style.zIndex = "65";
  void acceptBtn.offsetWidth;
  acceptBtn.style.transition = "left 0.28s cubic-bezier(0.22, 1, 0.36, 1), top 0.28s cubic-bezier(0.22, 1, 0.36, 1), transform 0.28s ease";
  acceptBtn.style.left = `${targetX}px`;
  acceptBtn.style.top = `${targetY}px`;
  acceptBtn.style.transform = "scale(1.06)";

  setTimeout(() => triggerAccept(), 560);
}

soundToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  const isMuted = soundEngine.toggleMute();
  soundToggle.textContent = isMuted ? "🔇" : "🔊";
  if(!isMuted) {
    soundEngine.startMusic();
    if(catScreen.classList.contains("active")) {
      const state = greetingSteps[stepIndex].state;
      if(state === 6) soundEngine.startPurr();
      if(state === 5) soundEngine.startGrowl();
    }
  }
});

envelope.addEventListener("click", (e) => {
  e.stopPropagation();
  if(envelope.classList.contains("open")) return;
  soundEngine.startMusic();
  envelope.classList.add("open");
  setTimeout(() => envelope.classList.add("fadeOut"), 800);
  setTimeout(() => {
    stepIndex = 0;
    renderGreetingStep();
    showScreen(catScreen);
  }, 1220);
});

document.addEventListener("click", (e) => {
  if(!catScreen.classList.contains("active")) return;
  if(e.target.closest("#soundToggle")) return;
  soundEngine.startMusic();
  stepIndex += 1;
  if(stepIndex < greetingSteps.length) {
    renderGreetingStep();
    return;
  }
  clearCatSlots();
  soundEngine.stopLoops();
  inviteCat.className = "catOnScreen cat-state-2";
  inviteCat.innerHTML = getCatSvg(2);
  showScreen(inviteScreen);
  soundEngine.playMeow("curious");
});

declineBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if(inviteAccepted) return;
  soundEngine.startMusic();
  declineCount += 1;

  if(declineCount >= 10) {
    interceptDeclineWithAccept();
    return;
  }

  if(declineTexts[declineCount]) inviteText.textContent = declineTexts[declineCount];

  if(declineCount === 1) setInviteCatMood("flat");
  if(declineCount === 3) {
    setInviteCatMood("frown");
    soundEngine.playMeow("annoyed");
  }
  if(declineCount === 5 || declineCount === 6) soundEngine.playGrowlBurst(0.54, false);
  if(declineCount === 7) {
    setInviteCatMood("sadTears");
    soundEngine.playMeow("sad");
  }
  if(declineCount === 8) {
    setInviteCatMood("frown");
    soundEngine.playMeow("tremble");
  }

  moveDeclineButtonRandomly();
});

acceptBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  triggerAccept();
});

function initSnow() {
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas.getContext("2d");
  let flakes = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createFlakes() {
    flakes = [];
    const count = window.innerWidth < 480 ? 35 : 70;
    for(let i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.5 + 1.1,
        speedY: Math.random() * 0.9 + 0.35,
        drift: Math.random() * 0.5 - 0.25
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.strokeStyle = "rgba(102, 199, 255, 0.55)";
    ctx.lineWidth = 0.7;
    flakes.forEach(f => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      f.y += f.speedY;
      f.x += f.drift;
      if(f.y > canvas.height) f.y = -5;
      if(f.x > canvas.width) f.x = 0;
      if(f.x < 0) f.x = canvas.width;
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    resize();
    createFlakes();
  });

  resize();
  createFlakes();
  draw();
}

function launchConfetti() {
  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "35";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ff5d73", "#ffd166", "#2ecc71", "#38bdf8", "#ffffff", "#ff8a93"];
  const pieces = [];
  for(let i = 0; i < 120; i++) {
    pieces.push({
      x: canvas.width / 2,
      y: canvas.height / 2 - 20,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.7) * 16,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 150
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      if(p.life <= 0) return;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.25;
      p.life -= 1;
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life / 150);
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    ctx.globalAlpha = 1;
    if(alive) {
      requestAnimationFrame(animate);
      return;
    }
    canvas.remove();
  }

  animate();
}

initEdgeSnowflakes();
initSnow();
updateTimer();
if(!isTestMode && targetDate > Date.now()) timerInterval = setInterval(updateTimer, 1000);