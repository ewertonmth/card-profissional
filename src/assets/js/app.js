const STORAGE_KEY = "pc_live_builder:v3";

const THEME_PRESETS = {
  indigo: "#4f46e5",
  emerald: "#10b981",
  rose: "#f43f5e",
  amber: "#f59e0b",
  slate: "#334155",
};

const el = {
  editor: {
    name: document.querySelector("#nameInput"),
    role: document.querySelector("#roleInput"),
    bio: document.querySelector("#bioInput"),
    color: document.querySelector("#colorInput"),

    photo: document.querySelector("#photoInput"),
    photoBtn: document.querySelector("#photoBtn"),
    photoLabel: document.querySelector("#photoLabel"),

    shadow: document.querySelector("#shadowCheck"),
    rounded: document.querySelector("#roundedCheck"),
    saveBtn: document.querySelector("#saveBtn"),
    resetBtn: document.querySelector("#resetBtn"),
  },
  top: {
    themeSelect: document.querySelector("#themeSelect"),
    modeBtn: document.querySelector("#modeBtn"),
    exportBtn: document.querySelector("#exportBtn"),
  },
  preview: {
    card: document.querySelector("#cardToExport"),
    avatar: document.querySelector(".profile-avatar"),
    name: document.querySelector("#cardToExport h3"),
    role: document.querySelector("#cardToExport p.fw-500"),
    bio: document.querySelector("#cardToExport p.text-muted"),
  },
};

const defaultState = {
  name: "Meu nome",
  role: "Meu cargo",
  bio: "Sua bio aparecerá aqui em tempo real.",
  color: "#4f46e5",
  shadow: true,
  rounded: true,
  photoDataUrl: "",
  photoName: "",
  mode: "light",
  preset: "custom",
};

const state = { ...defaultState };

function getContrastColor(hex) {
  const r = parseInt(hex.substr(1, 2), 16);
  const g = parseInt(hex.substr(3, 2), 16);
  const b = parseInt(hex.substr(5, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b);
  return luminance > 160 ? "#111827" : "#ffffff";
}

function setCssVarsForCard(bgHex) {
  const bg = bgHex || "#4f46e5";
  const text = getContrastColor(bg);

  document.documentElement.style.setProperty("--primary", bg);
  document.documentElement.style.setProperty("--card-bg", bg);
  document.documentElement.style.setProperty("--card-text", text);
}

function applyMode(mode) {
  const m = mode === "dark" ? "dark" : "light";
  document.documentElement.dataset.mode = m;
  el.top.modeBtn.textContent = m === "dark" ? "Modo: Escuro" : "Modo: Claro";
}

function applyToEditor(s) {
  el.editor.name.value = s.name ?? "";
  el.editor.role.value = s.role ?? "";
  el.editor.bio.value = s.bio ?? "";
  el.editor.color.value = s.color ?? "#4f46e5";
  el.editor.shadow.checked = !!s.shadow;
  el.editor.rounded.checked = !!s.rounded;
  el.top.themeSelect.value = s.preset ?? "custom";
  el.editor.photoLabel.textContent = s.photoName ? s.photoName : "Nenhum arquivo escolhido";
}

function applyToPreview(s) {
  el.preview.name.textContent = s.name || defaultState.name;
  el.preview.role.textContent = s.role || defaultState.role;
  el.preview.bio.textContent = s.bio || defaultState.bio;

  setCssVarsForCard(s.color);

  el.preview.card.classList.toggle("shadow-1", !!s.shadow);
  el.preview.card.classList.toggle("br-16", !!s.rounded);

  if (s.photoDataUrl) el.preview.avatar.style.backgroundImage = `url("${s.photoDataUrl}")`;
  else el.preview.avatar.style.backgroundImage = "";

  applyMode(s.mode);
}

function setState(next) {
  Object.assign(state, next);
  applyToPreview(state);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function getEditorValues() {
  return {
    name: (el.editor.name.value || "").trim(),
    role: (el.editor.role.value || "").trim(),
    bio: (el.editor.bio.value || "").trim(),
    color: el.editor.color.value || "#4f46e5",
    shadow: !!el.editor.shadow.checked,
    rounded: !!el.editor.rounded.checked,
  };
}

function applyPreset(presetKey) {
  const key = presetKey in THEME_PRESETS ? presetKey : "custom";
  if (key === "custom") {
    setState({ preset: "custom" });
    return;
  }
  const color = THEME_PRESETS[key];
  el.editor.color.value = color;
  setState({ preset: key, color });
}

async function exportCardAsPng() {
  const node = el.preview.card;

  const prevTransform = node.style.transform;
  node.style.transform = "none";

  const canvas = await window.html2canvas(node, {
    backgroundColor: null,
    scale: Math.max(2, window.devicePixelRatio || 2),
    useCORS: true,
  });

  node.style.transform = prevTransform;

  const dataUrl = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = "profile-card.png";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function bind() {
  const onAnyChange = () => {
    const v = getEditorValues();
    setState({
      name: v.name || defaultState.name,
      role: v.role || defaultState.role,
      bio: v.bio || defaultState.bio,
      color: v.color,
      shadow: v.shadow,
      rounded: v.rounded,
      preset: "custom",
    });
    el.top.themeSelect.value = "custom";
  };

  el.editor.name.addEventListener("input", onAnyChange);
  el.editor.role.addEventListener("input", onAnyChange);
  el.editor.bio.addEventListener("input", onAnyChange);
  el.editor.color.addEventListener("input", onAnyChange);
  el.editor.shadow.addEventListener("change", onAnyChange);
  el.editor.rounded.addEventListener("change", onAnyChange);

  el.editor.photoBtn.addEventListener("click", () => el.editor.photo.click());

  el.editor.photo.addEventListener("change", () => {
    const file = el.editor.photo.files?.[0];
    if (!file) return;

    const name = file.name || "Foto selecionada";
    el.editor.photoLabel.textContent = name;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      setState({ photoDataUrl: dataUrl, photoName: name });
    };
    reader.readAsDataURL(file);
  });

  el.editor.saveBtn.addEventListener("click", () => saveState());

  el.editor.resetBtn.addEventListener("click", () => {
    Object.assign(state, { ...defaultState });
    applyToEditor(state);
    applyToPreview(state);
    saveState();
  });

  el.top.themeSelect.addEventListener("change", (e) => applyPreset(e.target.value));

  el.top.modeBtn.addEventListener("click", () => {
    const nextMode = state.mode === "dark" ? "light" : "dark";
    setState({ mode: nextMode });
    saveState();
  });

  el.top.exportBtn.addEventListener("click", async () => {
    await exportCardAsPng();
  });
}

(function init() {
  const saved = loadState();
  if (saved) Object.assign(state, { ...defaultState, ...saved });
  applyToEditor(state);
  applyToPreview(state);
  bind();
})();
