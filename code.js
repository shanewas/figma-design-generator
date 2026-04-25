// Figma Design Generator Plugin - code.js
// Import into Figma: Plugins > Development > Import plugin

const DESIGN_SYSTEM = {
  colors: {
    primary: { r: 0.102, g: 0.102, b: 0.18 },
    accent: { r: 0, g: 0.831, b: 0.667 },
    background: { r: 0.059, g: 0.067, b: 0.09 },
    surface: { r: 0.102, g: 0.114, b: 0.153 },
    text: { r: 0.878, g: 0.894, b: 0.925 },
    muted: { r: 0.42, g: 0.447, b: 0.5 },
    border: { r: 0.165, g: 0.176, b: 0.227 },
  },
  spacing: { xs: 8, sm: 16, md: 24, lg: 48, xl: 80 },
  canvasWidth: 1440,
};

async function loadFonts() {
  await Promise.all([
    figma.loadFontAsync({ family: "Inter", style: "Bold" }),
    figma.loadFontAsync({ family: "Inter", style: "SemiBold" }),
    figma.loadFontAsync({ family: "Inter", style: "Regular" }),
    figma.loadFontAsync({ family: "JetBrains Mono", style: "Regular" }),
  ]);
}

function createFrame(width, height, name) {
  const frame = figma.createFrame();
  frame.name = name;
  frame.resize(width, height);
  frame.fills = [];
  frame.strokes = [];
  frame.strokeWeight = 0;
  return frame;
}

function createTextNode(text, fontSize, fontFamily, fontWeight, color, x, y, parent) {
  const textNode = figma.createText();
  textNode.characters = text;
  textNode.fontSize = fontSize;
  const style = fontWeight === 700 ? "Bold" : fontWeight === 600 ? "SemiBold" : "Regular";
  textNode.fontName = { family: fontFamily, style: style };
  textNode.fills = [{ type: "solid", color: color }];
  textNode.x = x;
  textNode.y = y;
  parent.appendChild(textNode);
  return textNode;
}

function createSection(name, y, height) {
  const section = createFrame(DESIGN_SYSTEM.canvasWidth, height, name);
  section.y = y;
  return section;
}

async function generateDesign(brief) {
  await loadFonts();

  const page = figma.currentPage;
  const colors = DESIGN_SYSTEM.colors;
  const spacing = DESIGN_SYSTEM.spacing;
  const canvasWidth = DESIGN_SYSTEM.canvasWidth;
  let currentY = 0;

  // === HERO SECTION ===
  const hero = createSection("Hero", currentY, 640);
  hero.backgrounds = [{ type: "solid", color: colors.background }];

  createTextNode(brief.name, 48, "Inter", 700, colors.text, spacing.lg, 160, hero);
  createTextNode(brief.title, 20, "Inter", 600, colors.accent, spacing.lg, 220, hero);
  createTextNode(brief.tagline, 16, "Inter", 400, colors.muted, spacing.lg, 258, hero);

  // Skill tags
  let tagX = spacing.lg;
  let tagY = 320;
  var skillsArr = brief.skills.slice(0, 8);
  for (var si = 0; si < skillsArr.length; si++) {
    var skill = skillsArr[si];
    var tag = figma.createText();
    tag.characters = skill;
    tag.fontSize = 13;
    tag.fontName = { family: "Inter", style: "Regular" };
    tag.fills = [{ type: "solid", color: colors.text }];
    tag.backgrounds = [{ type: "solid", color: colors.surface }];
    tag.textPaddingHorizontal = 12;
    tag.textPaddingVertical = 6;
    tag.cornerRadius = 16;
    tag.x = tagX;
    tag.y = tagY;
    var tagWidth = tag.width + 40;
    if (tagX + tagWidth > canvasWidth - spacing.lg) {
      tagX = spacing.lg;
      tagY += 40;
    } else {
      tagX += tagWidth;
    }
    hero.appendChild(tag);
  }

  // CTA Button
  var ctaBtn = figma.createRectangle();
  ctaBtn.name = "CTA Button";
  ctaBtn.resize(160, 48);
  ctaBtn.x = spacing.lg;
  ctaBtn.y = 480;
  ctaBtn.cornerRadius = 8;
  ctaBtn.fills = [{ type: "solid", color: colors.accent }];
  hero.appendChild(ctaBtn);
  createTextNode("Get In Touch", 15, "Inter", 600, colors.background, spacing.lg + 16, 493, hero);

  page.appendChild(hero);
  currentY += 640 + spacing.lg;

  // === ABOUT SECTION ===
  var about = createSection("About", currentY, 320);
  about.backgrounds = [{ type: "solid", color: colors.surface }];

  createTextNode("// 01", 12, "JetBrains Mono", 400, colors.accent, spacing.lg, spacing.lg, about);
  createTextNode("About Me", 32, "Inter", 700, colors.text, spacing.lg, spacing.lg + 28, about);

  var stats = [
    { value: "10+", label: "Years Experience" },
    { value: String(brief.projects.length), label: "Projects Shipped" },
    { value: String(brief.skills.length), label: "Technologies" },
  ];
  var statX = spacing.lg;
  for (var si2 = 0; si2 < stats.length; si2++) {
    var stat = stats[si2];
    createTextNode(stat.value, 36, "Inter", 700, colors.accent, statX, 200, about);
    createTextNode(stat.label, 12, "Inter", 400, colors.muted, statX, 244, about);
    statX += 200;
  }

  page.appendChild(about);
  currentY += 320 + spacing.lg;

  // === SKILLS SECTION ===
  var skillsSection = createSection("Skills", currentY, 280);
  createTextNode("// 02", 12, "JetBrains Mono", 400, colors.accent, spacing.lg, spacing.lg, skillsSection);
  createTextNode("Technical Skills", 32, "Inter", 700, colors.text, spacing.lg, spacing.lg + 28, skillsSection);

  var cols = 8;
  for (var si3 = 0; si3 < brief.skills.length; si3++) {
    var sk = brief.skills[si3];
    var col = si3 % cols;
    var row = Math.floor(si3 / cols);
    var x = spacing.lg + col * 160;
    var y = 120 + row * 48;

    var pill = figma.createRectangle();
    pill.name = "Skill: " + sk;
    pill.resize(152, 40);
    pill.x = x;
    pill.y = y;
    pill.cornerRadius = 6;
    pill.fills = [{ type: "solid", color: colors.surface }];
    pill.stroke = colors.border;
    pill.strokeWeight = 1;
    skillsSection.appendChild(pill);

    createTextNode(sk, 13, "Inter", 400, colors.text, x + 10, y + 10, skillsSection);
  }

  page.appendChild(skillsSection);
  currentY += 280 + spacing.lg;

  // === PROJECTS SECTION ===
  var cardW = (canvasWidth - spacing.lg * 2 - spacing.md * 2) / 3;
  var projectsSection = createSection("Projects", currentY, 340);
  createTextNode("// 03", 12, "JetBrains Mono", 400, colors.accent, spacing.lg, spacing.lg, projectsSection);
  createTextNode("Featured Projects", 32, "Inter", 700, colors.text, spacing.lg, spacing.lg + 28, projectsSection);

  var projectsList = brief.projects.slice(0, 3);
  for (var pi = 0; pi < projectsList.length; pi++) {
    var project = projectsList[pi];
    var cardX = spacing.lg + pi * (cardW + spacing.md);

    var card = figma.createRectangle();
    card.name = "Project: " + project.title;
    card.resize(cardW, 180);
    card.x = cardX;
    card.y = 120;
    card.cornerRadius = 12;
    card.fills = [{ type: "solid", color: colors.surface }];
    card.stroke = colors.border;
    card.strokeWeight = 1;
    projectsSection.appendChild(card);

    createTextNode(project.title, 16, "Inter", 600, colors.text, cardX + 16, 136, projectsSection);
    createTextNode(project.description.slice(0, 80), 12, "Inter", 400, colors.muted, cardX + 16, 166, projectsSection);

    var tagsList = project.tags.slice(0, 3);
    var tagXPos = cardX + 16;
    for (var ti = 0; ti < tagsList.length; ti++) {
      var tagItem = tagsList[ti];
      var tagBg = figma.createRectangle();
      tagBg.resize(56, 22);
      tagBg.x = tagXPos;
      tagBg.y = 164;
      tagBg.cornerRadius = 4;
      tagBg.fills = [{ type: "solid", color: { r: 0, g: 0.831, b: 0.667, a: 0.15 } }];
      projectsSection.appendChild(tagBg);
      createTextNode(tagItem, 11, "Inter", 400, colors.accent, tagXPos + 6, 168, projectsSection);
      tagXPos += 66;
    }
  }

  page.appendChild(projectsSection);
  currentY += 340 + spacing.lg;

  // === CONTACT SECTION ===
  var contact = createSection("Contact", currentY, 240);
  contact.backgrounds = [{ type: "solid", color: colors.surface }];
  createTextNode("// 04", 12, "JetBrains Mono", 400, colors.accent, spacing.lg, spacing.lg, contact);
  createTextNode("Let's Work Together", 32, "Inter", 700, colors.text, spacing.lg, spacing.lg + 28, contact);

  var links = [
    { label: "Email", value: brief.contact.email },
    { label: "GitHub", value: brief.contact.github },
    { label: "LinkedIn", value: brief.contact.linkedin },
  ];
  var linkX = spacing.lg;
  for (var li = 0; li < links.length; li++) {
    var link = links[li];
    var btn = figma.createRectangle();
    btn.resize(180, 48);
    btn.x = linkX;
    btn.y = 120;
    btn.cornerRadius = 6;
    btn.fills = [{ type: "solid", color: colors.background }];
    btn.stroke = colors.border;
    btn.strokeWeight = 1;
    contact.appendChild(btn);
    createTextNode(link.label, 11, "Inter", 400, colors.muted, linkX + 12, 128, contact);
    createTextNode(link.value, 13, "Inter", 600, colors.text, linkX + 12, 144, contact);
    linkX += 200;
  }

  page.appendChild(contact);

  // Zoom to show result
  if (page.children.length > 0) {
    figma.viewport.scrollAndZoomToView(page.children[0]);
  }

  return { sections: 5, elements: page.children.length };
}

// Message handler
figma.ui.onmessage = function(msg) {
  if (msg.type === "generate" && msg.brief) {
    try {
      var result = generateDesign(msg.brief);
      figma.ui.postMessage({
        type: "success",
        message: "Generated " + result.sections + " sections with " + result.elements + " elements!"
      });
    } catch (err) {
      figma.ui.postMessage({ type: "error", message: String(err) });
    }
  }
};

// Show UI
if (figma.editorType === "figma") {
  figma.showUI(__html__, { width: 380, height: 580 });
}