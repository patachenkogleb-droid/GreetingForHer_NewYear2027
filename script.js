// Цільова дата Нового року за Києвом
const targetDate = new Date("2027-01-01T00:00:00+02:00").getTime();

// Речення привітання та прив'язка до стану кота (1 до 6)
const greetingSteps = [
  { text: "Привіт! З Новим 2027 роком!", state: 1 },
  { text: "Дякую тобі за тепло, сміх і всі наші спільні моменти.", state: 2 },
  { text: "Хай цей рік принесе тобі легкість, натхнення й купу щасливих днів.", state: 3 },
  { text: "Мені дуже пощастило зустрічати цей рік саме з тобою.", state: 4 },
  { text: "Нехай навіть узимку завжди буде затишно й трохи весело.", state: 5 },
  { text: "А тепер маю для тебе маленьке запрошення...", state: 6 }
];

const furOrange = "#f28c38";
const furDark = "#b54d12";
const earPink = "#ffa3a8";
const nosePink = "#ff7582";
const eyeGreen = "#26b859";
const outline = "#1d1714";
const white = "#ffffff";

function createOrnateSnowflakeSvg(opacity, variant) {
  let rays = "";
  const baseAngles = variant === "corner" ? [-30, 30, 90, 150, 210, 270] : [0, 60, 120, 180, 240, 300];
  baseAngles.forEach(angle => {
    rays += `
      <g transform="rotate(${angle} 100 100)">
        <line x1="100" y1="100" x2="196" y2="100" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M126 100 L142 84 M126 100 L142 116" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        <path d="M150 100 L170 78 M150 100 L170 122" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <path d="M174 100 L189 87 M174 100 L189 113" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <path d="M161 88 L163 79 M161 112 L163 121" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" fill="none"/>
        <circle cx="192" cy="100" r="2.2" fill="#ffffff"/>
      </g>
    `;
  });

  return `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" opacity="${opacity}">
      ${rays}
      <polygon points="100,82 115.6,91 115.6,109 100,118 84.4,109 84.4,91" fill="none" stroke="#ffffff" stroke-width="2.4"/>
      <circle cx="100" cy="100" r="7" fill="#ffffff"/>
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
      <svg viewBox="0 0 240 245" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="s2EyeL"><ellipse cx="96" cy="68" rx="14" ry="13"/></clipPath>
          <clipPath id="s2EyeR"><ellipse cx="144" cy="68" rx="14" ry="13"/></clipPath>
        </defs>
        <path d="M156 218 C214 216 226 152 198 112" stroke="${outline}" stroke-width="27" stroke-linecap="round" fill="none"/>
        <path d="M156 218 C214 216 226 152 198 112" stroke="${furOrange}" stroke-width="22" stroke-linecap="round" fill="none"/>
        <path d="M207 128 C204 121 201 116 198 112" stroke="${white}" stroke-width="22" stroke-linecap="round" fill="none"/>
        <ellipse cx="120" cy="182" rx="60" ry="59" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <ellipse cx="120" cy="188" rx="34" ry="44" fill="${white}" stroke="${outline}" stroke-width="1.8"/>
        <ellipse cx="64" cy="229" rx="22" ry="14" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M56 226 Q56 234 57 240 M69 226 Q69 234 69 240" stroke="${outline}" stroke-width="1.6" fill="none"/>
        <ellipse cx="176" cy="229" rx="22" ry="14" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M171 226 Q171 234 171 240 M184 226 Q184 234 183 240" stroke="${outline}" stroke-width="1.6" fill="none"/>
        <path d="M90 156 L90 226 L112 226 L112 156" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M128 156 L128 226 L150 226 L150 156" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="101" cy="230" rx="15" ry="13" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <ellipse cx="139" cy="230" rx="15" ry="13" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M96 228 L96 240 M105 228 L105 240 M135 228 L135 240 M144 228 L144 240" stroke="${outline}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M68 72 Q58 26 70 20 Q82 18 102 52 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M74 64 Q67 34 74 30 Q80 28 94 52 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.5"/>
        <path d="M172 72 Q182 26 170 20 Q158 18 138 52 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M166 64 Q173 34 166 30 Q160 28 146 52 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.5"/>
        <ellipse cx="120" cy="82" rx="56" ry="46" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <ellipse cx="120" cy="100" rx="26" ry="17" fill="${white}" opacity="0.88"/>
        <g clip-path="url(#s2EyeL)">
          <ellipse cx="96" cy="68" rx="14" ry="13" fill="${white}"/>
          <ellipse cx="96" cy="63" rx="9" ry="8.5" fill="${eyeGreen}"/>
          <ellipse cx="96" cy="61" rx="3.2" ry="6" fill="#0d1a0d"/>
          <circle cx="99" cy="59" r="2.2" fill="${white}"/>
          <rect x="80" y="54" width="32" height="0" fill="${furOrange}">
            <animate attributeName="height" values="0;0;28;0;28;0;0" keyTimes="0;0.80;0.83;0.86;0.89;0.92;1" dur="5s" repeatCount="indefinite"/>
          </rect>
        </g>
        <ellipse cx="96" cy="68" rx="14" ry="13" fill="none" stroke="${outline}" stroke-width="2.2"/>
        <path d="M84 68 Q96 76 108 68" stroke="${outline}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0">
          <animate attributeName="opacity" values="0;0;1;0;1;0;0" keyTimes="0;0.80;0.83;0.86;0.89;0.92;1" dur="5s" repeatCount="indefinite"/>
        </path>
        <g clip-path="url(#s2EyeR)">
          <ellipse cx="144" cy="68" rx="14" ry="13" fill="${white}"/>
          <ellipse cx="144" cy="63" rx="9" ry="8.5" fill="${eyeGreen}"/>
          <ellipse cx="144" cy="61" rx="3.2" ry="6" fill="#0d1a0d"/>
          <circle cx="147" cy="59" r="2.2" fill="${white}"/>
          <rect x="128" y="54" width="32" height="0" fill="${furOrange}">
            <animate attributeName="height" values="0;0;28;0;28;0;0" keyTimes="0;0.80;0.83;0.86;0.89;0.92;1" dur="5s" repeatCount="indefinite"/>
          </rect>
        </g>
        <ellipse cx="144" cy="68" rx="14" ry="13" fill="none" stroke="${outline}" stroke-width="2.2"/>
        <path d="M132 68 Q144 76 156 68" stroke="${outline}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0">
          <animate attributeName="opacity" values="0;0;1;0;1;0;0" keyTimes="0;0.80;0.83;0.86;0.89;0.92;1" dur="5s" repeatCount="indefinite"/>
        </path>
        <path d="M113 84 Q120 80 127 84 Q123.5 91 120 92 Q116.5 91 113 84 Z" fill="${nosePink}" stroke="${outline}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M120 92 L120 96 M109 95 Q114.5 103 120 96 Q125.5 103 131 95" stroke="${outline}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M90 92 Q64 84 36 86" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M90 98 Q62 96 34 103" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M150 92 Q176 84 204 86" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M150 98 Q178 96 206 103" stroke="${white}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </svg>
    `;
  }

  if(state === 3) {
    return `
      <svg viewBox="0 0 260 155" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="s3BodyClip">
            <ellipse cx="116" cy="78" rx="61" ry="30"/>
          </clipPath>
        </defs>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="25 70 92; -25 70 92; 25 70 92" dur="0.48s" repeatCount="indefinite"/>
          <rect x="61" y="80" width="18" height="60" rx="9" fill="#d97524" stroke="${outline}" stroke-width="2.3"/>
          <ellipse cx="72" cy="143" rx="13" ry="9" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-25 146 92; 25 146 92; -25 146 92" dur="0.48s" repeatCount="indefinite"/>
          <rect x="137" y="80" width="18" height="60" rx="9" fill="#d97524" stroke="${outline}" stroke-width="2.3"/>
          <ellipse cx="148" cy="143" rx="12" ry="9" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-8 58 68; 10 58 68; -8 58 68" dur="0.48s" repeatCount="indefinite"/>
          <path d="M58 68 C26 60 12 36 22 18" stroke="${outline}" stroke-width="20" stroke-linecap="round" fill="none"/>
          <path d="M58 68 C26 60 12 36 22 18" stroke="${furOrange}" stroke-width="15" stroke-linecap="round" fill="none"/>
          <path d="M18 30 C18 24 20 20 22 18" stroke="${white}" stroke-width="15" stroke-linecap="round" fill="none"/>
        </g>
        <ellipse cx="116" cy="78" rx="62" ry="31" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <g clip-path="url(#s3BodyClip)">
          <path d="M84 44 Q90 62 86 78" stroke="${furDark}" stroke-width="7" stroke-linecap="round" fill="none"/>
          <path d="M108 44 Q114 62 110 80" stroke="${furDark}" stroke-width="7" stroke-linecap="round" fill="none"/>
          <path d="M132 46 Q138 62 134 78" stroke="${furDark}" stroke-width="7" stroke-linecap="round" fill="none"/>
          <ellipse cx="118" cy="103" rx="46" ry="12" fill="${white}" opacity="0.9"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-25 82 92; 25 82 92; -25 82 92" dur="0.48s" repeatCount="indefinite"/>
          <rect x="73" y="80" width="18" height="60" rx="9" fill="${furOrange}" stroke="${outline}" stroke-width="2.3"/>
          <ellipse cx="84" cy="143" rx="13" ry="9" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="25 158 92; -25 158 92; 25 158 92" dur="0.48s" repeatCount="indefinite"/>
          <rect x="149" y="80" width="18" height="60" rx="9" fill="${furOrange}" stroke="${outline}" stroke-width="2.3"/>
          <ellipse cx="160" cy="143" rx="12" ry="9" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        </g>
        <g>
          <path d="M168 42 Q162 12 172 10 Q181 9 191 32 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M172 36 Q168 18 174 16 Q179 16 186 32 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
          <path d="M206 42 Q216 12 206 10 Q197 10 192 32 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M203 36 Q209 18 203 16 Q198 16 195 32 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
          <ellipse cx="192" cy="54" rx="34" ry="29" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
          <ellipse cx="185" cy="48" rx="8.5" ry="8.5" fill="${white}" stroke="${outline}" stroke-width="2"/>
          <ellipse cx="188" cy="48" rx="5" ry="5.5" fill="${eyeGreen}"/>
          <ellipse cx="189" cy="48" rx="1.8" ry="4" fill="#0d1a0d"/>
          <circle cx="190.5" cy="45.5" r="1.4" fill="${white}"/>
          <ellipse cx="211" cy="48" rx="8" ry="8.5" fill="${white}" stroke="${outline}" stroke-width="2"/>
          <ellipse cx="214" cy="48" rx="4.5" ry="5.5" fill="${eyeGreen}"/>
          <ellipse cx="215" cy="48" rx="1.6" ry="4" fill="#0d1a0d"/>
          <circle cx="216" cy="45.5" r="1.3" fill="${white}"/>
          <path d="M214 58 Q221 55 225 59 Q222 65 219 66 Q216 64 214 58 Z" fill="${nosePink}" stroke="${outline}" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M212 68 Q218 73 223 68" stroke="${outline}" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M204 62 Q230 56 254 58" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
          <path d="M204 66 Q230 66 256 71" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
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
          <clipPath id="s5BodyClip"><ellipse cx="114" cy="168" rx="53" ry="57"/></clipPath>
          <clipPath id="s5HeadClip"><ellipse cx="108" cy="68" rx="44" ry="38"/></clipPath>
        </defs>
        <path d="M146 204 C194 206 208 158 190 128" stroke="${outline}" stroke-width="24" stroke-linecap="round" fill="none"/>
        <path d="M146 204 C194 206 208 158 190 128" stroke="${furOrange}" stroke-width="19" stroke-linecap="round" fill="none"/>
        <path d="M196 142 C194 136 192 131 190 128" stroke="${white}" stroke-width="19" stroke-linecap="round" fill="none"/>
        <ellipse cx="114" cy="168" rx="54" ry="58" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <g clip-path="url(#s5BodyClip)">
          <ellipse cx="86" cy="172" rx="28" ry="44" fill="${white}" stroke="${outline}" stroke-width="1.6"/>
          <path d="M126 132 Q150 134 168 142" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <path d="M132 152 Q154 154 172 162" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <path d="M130 172 Q150 174 168 182" stroke="${furDark}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        </g>
        <ellipse cx="76" cy="224" rx="21" ry="13" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <ellipse cx="148" cy="224" rx="21" ry="13" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M108 134 Q78 128 60 112" stroke="${outline}" stroke-width="20" stroke-linecap="round" fill="none"/>
        <path d="M108 134 Q78 128 60 112" stroke="${furOrange}" stroke-width="15" stroke-linecap="round" fill="none"/>
        <ellipse cx="56" cy="108" rx="12" ry="9" fill="${white}" stroke="${outline}" stroke-width="2.2"/>
        <path d="M106 150 Q78 142 64 128" stroke="${outline}" stroke-width="20" stroke-linecap="round" fill="none"/>
        <path d="M106 150 Q78 142 64 128" stroke="${furOrange}" stroke-width="15" stroke-linecap="round" fill="none"/>
        <ellipse cx="60" cy="126" rx="12" ry="9" fill="${white}" stroke="${outline}" stroke-width="2.2"/>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0 112 106; -6 112 106; 5 112 106; -4 112 106; 0 112 106" dur="0.42s" repeatCount="indefinite"/>
          <path d="M74 56 Q62 18 72 14 Q82 12 96 36 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M78 50 Q70 25 76 22 Q82 22 92 38 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
          <path d="M138 56 Q150 18 140 14 Q130 12 118 36 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M134 50 Q142 25 136 22 Q130 22 122 38 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
          <ellipse cx="108" cy="68" rx="45" ry="39" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
          <g clip-path="url(#s5HeadClip)">
            <path d="M98 28 L98 40 M110 26 L110 38 M122 28 L122 40" stroke="${furDark}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          </g>
          <ellipse cx="88" cy="52" rx="10.5" ry="15.5" fill="${white}" stroke="${outline}" stroke-width="2.2"/>
          <ellipse cx="87" cy="48" rx="6.8" ry="10.5" fill="${eyeGreen}"/>
          <ellipse cx="87" cy="47" rx="2.2" ry="7.2" fill="#0d1a0d"/>
          <circle cx="89" cy="42" r="2" fill="${white}"/>
          <ellipse cx="122" cy="52" rx="10.5" ry="15.5" fill="${white}" stroke="${outline}" stroke-width="2.2"/>
          <ellipse cx="121" cy="48" rx="6.8" ry="10.5" fill="${eyeGreen}"/>
          <ellipse cx="121" cy="47" rx="2.2" ry="7.2" fill="#0d1a0d"/>
          <circle cx="123" cy="42" r="2" fill="${white}"/>
          <path d="M81 66 Q87 62 93 66 Q89 72 86 73 Q83 72 81 66 Z" fill="${nosePink}" stroke="${outline}" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M67 73 Q83 68 98 76 Q90 92 70 84 Z" fill="#4a1118" stroke="${outline}" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="72,73 78,73 74.5,81" fill="${white}" stroke="${outline}" stroke-width="1"/>
          <polygon points="88,73 94,75 90.5,82" fill="${white}" stroke="${outline}" stroke-width="1"/>
          <polygon points="73,85 79,86 76,79" fill="${white}" stroke="${outline}" stroke-width="1"/>
          <polygon points="83,88 89,87 86,80" fill="${white}" stroke="${outline}" stroke-width="1"/>
          <path d="M72 70 Q44 62 20 64" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
          <path d="M72 76 Q42 74 18 82" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
          <path d="M116 74 Q146 66 172 68" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
          <path d="M116 80 Q148 78 174 86" stroke="${white}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
        </g>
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
        <ellipse cx="192" cy="80" rx="18" ry="10" fill="${white}" stroke="${outline}" stroke-width="2.4"/>
        <path d="M185 77 L185 86 M195 77 L195 86" stroke="${outline}" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M74 68 L58 68 Q48 68 48 80 Q48 92 60 92 L74 92 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.3" stroke-linejoin="round"/>
        <ellipse cx="58" cy="83" rx="13" ry="10" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        <path d="M54 81 L54 90 M62 81 L62 90" stroke="${outline}" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M102 68 L86 68 Q76 68 76 82 Q76 96 88 96 L102 96 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.3" stroke-linejoin="round"/>
        <ellipse cx="86" cy="86" rx="14" ry="10.5" fill="${white}" stroke="${outline}" stroke-width="2.3"/>
        <path d="M82 84 L82 94 M90 84 L90 94" stroke="${outline}" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M56 38 Q48 14 58 12 Q67 11 76 30 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M59 34 Q54 19 60 17 Q65 17 72 30 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
        <path d="M100 38 Q110 14 100 12 Q91 11 82 30 Z" fill="${furOrange}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M97 34 Q103 19 97 17 Q92 17 85 30 Z" fill="${earPink}" stroke="${outline}" stroke-width="1.4"/>
        <ellipse cx="78" cy="50" rx="33" ry="27" fill="${furOrange}" stroke="${outline}" stroke-width="2.5"/>
        <g clip-path="url(#s6HeadClip)">
          <path d="M70 24 L70 34 M78 22 L78 33 M86 24 L86 34" stroke="${furDark}" stroke-width="4" stroke-linecap="round" fill="none"/>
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

const soundEngine = {
  ctx: null,
  masterGain: null,
  muted: false,
  musicTimer: null,
  musicNoteIdx: 0,
  purrStopFn: null,
  growlStopFn: null,

  ensureStarted() {
    if(!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if(!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.7;
      this.masterGain.connect(this.ctx.destination);
    }
    if(this.ctx.state === "suspended") this.ctx.resume();
    return true;
  },

  toggleMute() {
    this.muted = !this.muted;
    if(this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.7, this.ctx.currentTime, 0.05);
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
        gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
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
        bGain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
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

  playMeow(pitchScale = 1) {
    if(!this.ensureStarted() || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(380 * pitchScale, now);
    osc.frequency.exponentialRampToValueAtTime(680 * pitchScale, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(590 * pitchScale, now + 0.34);
    osc.frequency.exponentialRampToValueAtTime(420 * pitchScale, now + 0.56);

    filter.type = "bandpass";
    filter.Q.value = 3.2;
    filter.frequency.setValueAtTime(750 * pitchScale, now);
    filter.frequency.exponentialRampToValueAtTime(1650 * pitchScale, now + 0.16);
    filter.frequency.exponentialRampToValueAtTime(880 * pitchScale, now + 0.56);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.24, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.34);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.62);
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
  },

  startPurr() {
    this.stopLoops();
    if(!this.ensureStarted() || this.muted) return;
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for(let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 135;
    filter.Q.value = 2.4;

    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 26;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 0.07;

    const envGain = this.ctx.createGain();
    envGain.gain.value = 0.09;

    const breathLfo = this.ctx.createOscillator();
    breathLfo.frequency.value = 0.45;
    const breathGain = this.ctx.createGain();
    breathGain.gain.value = 0.05;

    lfo.connect(lfoGain);
    lfoGain.connect(envGain.gain);
    breathLfo.connect(breathGain);
    breathGain.connect(envGain.gain);

    noise.connect(filter);
    filter.connect(envGain);
    envGain.connect(this.masterGain);

    noise.start();
    lfo.start();
    breathLfo.start();

    this.purrStopFn = () => {
      try {
        noise.stop();
        lfo.stop();
        breathLfo.stop();
      } catch(e) {
      }
    };
  },

  startGrowl() {
    this.stopLoops();
    if(!this.ensureStarted() || this.muted) return;
    const osc = this.ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.value = 84;

    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 22;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 16;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 340;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.14;

    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    lfo.start();

    const nibbleTimer = setInterval(() => {
      if(!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const pop = this.ctx.createOscillator();
      const popGain = this.ctx.createGain();
      pop.type = "triangle";
      pop.frequency.setValueAtTime(1400 + Math.random() * 500, now);
      pop.frequency.exponentialRampToValueAtTime(420, now + 0.045);
      popGain.gain.setValueAtTime(0.08, now);
      popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      pop.connect(popGain);
      popGain.connect(this.masterGain);
      pop.start(now);
      pop.stop(now + 0.055);
    }, 280);

    this.growlStopFn = () => {
      clearInterval(nibbleTimer);
      try {
        osc.stop();
        lfo.stop();
      } catch(e) {
      }
    };
  }
};

const timerScreen = document.getElementById("timerScreen");
const envelopeScreen = document.getElementById("envelopeScreen");
const catScreen = document.getElementById("catScreen");
const inviteScreen = document.getElementById("inviteScreen");
const finalScreen = document.getElementById("finalScreen");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const envelope = document.getElementById("envelope");
const envCatPeek = document.getElementById("envCatPeek");
const messageFrame = document.getElementById("messageFrame");
const messageText = document.getElementById("messageText");
const catUnderCard = document.getElementById("catUnderCard");
const catOnCard = document.getElementById("catOnCard");
const catOnScreen = document.getElementById("catOnScreen");
const inviteCat = document.getElementById("inviteCat");
const finalCat = document.getElementById("finalCat");
const acceptBtn = document.getElementById("acceptBtn");
const declineBtn = document.getElementById("declineBtn");
const soundToggle = document.getElementById("soundToggle");

let stepIndex = 0;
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
    envCatPeek.innerHTML = getCatSvg(1);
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
    soundEngine.playMeow(1.05);
    soundEngine.startPurr();
    return;
  }

  if(step.state === 2) {
    catOnScreen.className = "catOnScreen cat-state-2";
    catOnScreen.innerHTML = getCatSvg(2);
    soundEngine.playMeow(1.18);
    return;
  }

  if(step.state === 3) {
    const distance = window.innerWidth + 300;
    const durationSec = Math.max(3.6, Math.min(7.5, distance / 210));
    catOnScreen.className = "catOnScreen cat-state-3";
    catOnScreen.style.animationDuration = `${durationSec.toFixed(2)}s`;
    catOnScreen.innerHTML = getCatSvg(3);
    soundEngine.playMeow(1.3);
    return;
  }

  if(step.state === 4) {
    catOnScreen.className = "catOnScreen cat-state-4";
    catOnScreen.innerHTML = getCatSvg(4);
    soundEngine.playMeow(0.95);
    return;
  }

  if(step.state === 5) {
    catOnScreen.className = "catOnScreen cat-state-5";
    catOnScreen.innerHTML = getCatSvg(5);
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

soundToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  const isMuted = soundEngine.toggleMute();
  soundToggle.textContent = isMuted ? "🔇" : "🔊";
  if(!isMuted) {
    soundEngine.startMusic();
    if(catScreen.classList.contains("active")) {
      const state = greetingSteps[stepIndex].state;
      if(state === 1 || state === 6) soundEngine.startPurr();
      if(state === 5) soundEngine.startGrowl();
    }
  }
});

envelope.addEventListener("click", (e) => {
  e.stopPropagation();
  if(envelope.classList.contains("open")) return;
  soundEngine.startMusic();
  soundEngine.playMeow(1.0);
  envelope.classList.add("open");
  setTimeout(() => envelope.classList.add("fadeOut"), 950);
  setTimeout(() => {
    stepIndex = 0;
    renderGreetingStep();
    showScreen(catScreen);
  }, 1400);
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
  soundEngine.playMeow(1.12);
});

declineBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  soundEngine.startMusic();
  soundEngine.playMeow(1.38);
  const padding = 20;
  const maxX = Math.max(padding, window.innerWidth - declineBtn.offsetWidth - padding);
  const maxY = Math.max(padding, window.innerHeight - declineBtn.offsetHeight - padding);
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  declineBtn.style.position = "fixed";
  declineBtn.style.left = `${randomX}px`;
  declineBtn.style.top = `${randomY}px`;
});

acceptBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  soundEngine.startMusic();
  soundEngine.playMeow(1.22);
  soundEngine.startPurr();
  declineBtn.style.display = "none";
  finalCat.className = "catUnderCard cat-state-1";
  finalCat.innerHTML = getCatSvg(1);
  showScreen(finalScreen);
  launchConfetti();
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
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    flakes.forEach(f => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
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