# 🎨 Profile Card Live Builder

> Porque **criar algo simples e bonito nunca deveria ser difícil** — mas quase sempre é.

Se você já tentou:
- montar um card de perfil rápido pro **portfólio**
- ajustar uma cor sem quebrar tudo
- exportar uma imagem decente sem depender de Canva, Figma ou Photoshop

…então você já sentiu a dor que originou este projeto.

O **Profile Card Live Builder** existe porque **o básico deveria ser rápido, bonito e sob controle**.

---

## 🚀 Visão geral

O **Profile Card Live Builder** é uma aplicação **100% front-end**, construída com **HTML, CSS e JavaScript puro**, focada em:

- experiência visual
- feedback em tempo real
- simplicidade técnica
- código legível e organizado

Sem frameworks.  
Sem backend.  
Sem dependências desnecessárias.

---

## 🎯 Problema real que ele resolve

Na prática, criar um simples card de perfil envolve:
- ferramentas pesadas
- layouts engessados
- curva de aprendizado desnecessária
- exportações ruins
- tempo perdido

Este projeto resolve isso oferecendo:
> **controle visual imediato, sem atrito.**

---

## ✨ Funcionalidades

### 🧩 Editor em tempo real
- Nome
- Cargo
- Bio
- Upload de foto com botão customizado
- Cor de fundo do card
- Ativar/desativar sombra
- Ativar/desativar bordas

Tudo reflete **instantaneamente** no preview.

---

### 🎨 Sistema de temas (presets)
Temas prontos para acelerar o uso:

- Indigo
- Emerald
- Rose
- Amber
- Slate
- Personalizado (livre)

Os temas alteram:
- cor principal
- fundo do card
- contraste automático do texto

---

### 🌗 Modo Claro / Modo Escuro
- Alternância manual
- Estilos consistentes
- Persistência no `localStorage`
- Não quebra cores nem legibilidade

---

### 💾 Persistência de estado
- Todas as configurações são salvas automaticamente
- Ao recarregar a página, tudo permanece igual
- Sem banco de dados
- Sem backend

---

### 🖼️ Exportação do card
- Exporta o card final como **PNG**
- Alta resolução
- Fundo correto
- Ideal para:
  - portfólio
  - LinkedIn
  - GitHub
  - apresentações

---

### 📱 Responsividade
- Layout adaptado para dispositivos móveis
- Editor e preview reorganizados no mobile
- Interface funcional em telas pequenas
- Sem perda de usabilidade

---

## 🧠 Decisões técnicas importantes

### UI-KIT utilitário próprio
Em vez de CSS acoplado a componentes, o projeto usa **classes utilitárias reutilizáveis**, como:

- `flex`, `fd-col`, `gap-16`
- `jc-center`, `ai-center`
- `p-20`, `mt-12`, `br-16`

Isso permite:
- reaproveitamento
- consistência visual
- manutenção simples

---

### Estado centralizado
Toda a aplicação é controlada por **um único objeto de estado** em JavaScript.

Benefícios:
- previsibilidade
- menos bugs
- fácil persistência
- lógica clara

---

### CSS Variables
As cores e modos são controlados via variáveis CSS:

- troca de tema sem re-render
- modo claro/escuro eficiente
- contraste automático de texto

---

### Sem frameworks (por escolha)
Este projeto **não usa React, Vue ou qualquer framework** propositalmente para:

- demonstrar domínio real de JavaScript
- evidenciar controle de DOM
- mostrar arquitetura limpa sem abstrações

---
## 🗂️ Estrutura do projeto

profile-card-live-builder/
├─ index.html
└─ src/
  └─ assets/
    ├─ css/
    │ ├─ ui-kit.css
    │ └─ style.css
    └─ js/
      └─ app.js

---

## 🧪 Tecnologias usadas

- HTML5
- CSS3 (CSS Variables, Flexbox, Grid)
- JavaScript (Vanilla)
- html2canvas (exportação PNG)

---

## 👤 Autor

Feito por quem já perdeu tempo demais tentando **“só fazer um card simples”**  
e decidiu transformar essa frustração em código.

---

Se você abriu esse projeto e pensou  
> *“Era exatamente isso que eu precisava”*  

então ele já cumpriu o propósito.

## 🗂️ Estrutura do projeto

