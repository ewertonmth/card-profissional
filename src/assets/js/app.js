const STORAGE_KEY = "pc_live_builder:v1";

const el = {
  editor: {
    name: document.querySelector("#nameInput"),
    role: document.querySelector("#roleInput"),
    bio: document.querySelector("#bioInput"),
    color: document.querySelector("#colorInput"),
    photo: document.querySelector("#photoInput"),
    checks: Array.from(document.querySelectorAll(".flex.ai-center.gap-16 input[type='checkbox']")),
    saveBtn: document.querySelector(".btn.btn-primary"),
  },
  preview: {
    card: document.querySelector(".profile-card"),
    avatar: document.querySelector(".profile-avatar"),
    name: document.querySelector(".profile-name") || document.querySelector(".profile-card h3"),
    role: document.querySelector(".profile-role") || document.querySelector(".profile-card .text-primary"),
    bio: document.querySelector(".profile-bio") || document.querySelector(".profile-card p.text-muted"),
  },
};

const state = {
  name: "Seu nome",
  role: "Cargo profissional",
  bio: "Sua bio aparecerá aqui em tempo real.",
  color: "#4f46e5",
  shadow: true,
  rounded: true,
  photoDataUrl: "",
};

function getEditorValues() {
  return {
    name: (el.editor.name?.value ?? "").trim(),
    role: (el.editor.role?.value ?? "").trim(),
    bio: (el.editor.bio?.value ?? "").trim(),
    color: el.editor.color?.value || "#4f46e5",
    shadow: !!el.editor.checks[0]?.checked,
    rounded: !!el.editor.checks[1]?.checked,
  };
}

function applyToEditor(s) {
  if (el.editor.name) el.editor.name.value = s.name ?? "";
  if (el.editor.role) el.editor.role.value = s.role ?? "";
  if (el.editor.bio) el.editor.bio.value = s.bio ?? "";
  if (el.editor.color) el.editor.color.value = s.color ?? "#4f46e5";
  if (el.editor.checks[0]) el.editor.checks[0].checked = !!s.shadow;
  if (el.editor.checks[1]) el.editor.checks[1].checked = !!s.rounded;
}

function applyToPreview(s) {
  if (el.preview.name) el.preview.name.textContent = s.name || "Seu nome";
  if (el.preview.role) el.preview.role.textContent = s.role || "Cargo profissional";
  if (el.preview.bio) el.preview.bio.textContent = s.bio || "Sua bio aparecerá aqui em tempo real.";

  document.documentElement.style.setProperty("--primary", s.color || "#4f46e5");

  if (el.preview.card) {
    el.preview.card.classList.toggle("shadow-1", !!s.shadow);
    el.preview.card.classList.toggle("br-16", !!s.rounded);
  }

  if (el.preview.avatar) {
    if (s.photoDataUrl) el.preview.avatar.style.backgroundImage = `url("${s.photoDataUrl}")`;
    else el.preview.avatar.style.backgroundImage = "";
  }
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

function bindLive() {
  const onAnyChange = () => {
    const v = getEditorValues();
    setState({
      name: v.name || "Seu nome",
      role: v.role || "Cargo profissional",
      bio: v.bio || "Sua bio aparecerá aqui em tempo real.",
      color: v.color,
      shadow: v.shadow,
      rounded: v.rounded,
    });
  };

  el.editor.name?.addEventListener("input", onAnyChange);
  el.editor.role?.addEventListener("input", onAnyChange);
  el.editor.bio?.addEventListener("input", onAnyChange);
  el.editor.color?.addEventListener("input", onAnyChange);
  el.editor.checks.forEach((c) => c.addEventListener("change", onAnyChange));

  el.editor.photo?.addEventListener("change", () => {
    const file = el.editor.photo.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      setState({ photoDataUrl: dataUrl });
    };
    reader.readAsDataURL(file);
  });

  el.editor.saveBtn?.addEventListener("click", () => {
    const v = getEditorValues();
    setState({
      name: v.name || "Seu nome",
      role: v.role || "Cargo profissional",
      bio: v.bio || "Sua bio aparecerá aqui em tempo real.",
      color: v.color,
      shadow: v.shadow,
      rounded: v.rounded,
    });
    saveState();
  });

  onAnyChange();
}

(function init() {
  const saved = loadState();
  if (saved) {
    setState({
      name: saved.name ?? state.name,
      role: saved.role ?? state.role,
      bio: saved.bio ?? state.bio,
      color: saved.color ?? state.color,
      shadow: typeof saved.shadow === "boolean" ? saved.shadow : state.shadow,
      rounded: typeof saved.rounded === "boolean" ? saved.rounded : state.rounded,
      photoDataUrl: saved.photoDataUrl ?? state.photoDataUrl,
    });
    applyToEditor(state);
  } else {
    applyToEditor(state);
    applyToPreview(state);
  }
  bindLive();
})();
