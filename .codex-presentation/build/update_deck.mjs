import path from 'node:path';
import { pathToFileURL } from 'node:url';

const project = '/Users/akshrawat/Documents/Codex/2026-06-10/ok-i-want-to-create-a/work/project1';
const skill = '/Users/akshrawat/.codex/plugins/cache/openai-primary-runtime/presentations/26.927.11222/skills/presentations';
const runtimeHelpers = pathToFileURL(path.join(skill, 'container_tools/runtime_helpers.mjs')).href;
const { importRuntimeModule } = await import(runtimeHelpers);
const { FileBlob, PresentationFile } = await importRuntimeModule('@oai/artifact-tool');

const sourcePath = path.join(project, 'KrishiSense_Overview.pptx');
const candidatePath = path.join(project, '.codex-presentation/build/KrishiSense_Overview_Updated.candidate.pptx');
const outputPath = path.join(project, 'presentation-output/KrishiSense_Overview_Updated.pptx');
const p = await PresentationFile.importPptx(await FileBlob.load(sourcePath));

const textOf = (shape) => {
  try { return shape.text?.toString?.() ?? ''; } catch { return ''; }
};
function replaceText(oldText, newText) {
  for (const slide of p.slides.items) {
    for (const shape of slide.shapes.items) {
      if (textOf(shape).trim() === oldText.trim()) {
        shape.text = newText;
        return true;
      }
    }
  }
  return false;
}

replaceText(
  'A production-ready platform that lets farmers photograph their soil and get an instant, AI-generated diagnosis — soil type, health score, risk level, nutrients and crop guidance — then act on it through built-in loan and marketplace tools, all overseen by an admin console.',
  'A farmer platform for soil and crop guidance, disease checks, farm-specific planning, marketplace access and loan applications, with secure accounts and an admin console.'
);
replaceText(
  "Farmers manage their own soil reports, loans and marketplace orders — admins see and manage every farmer's records from one console.",
  'Farmers can switch between their farms and keep each farm’s reports, plans, orders and applications organized. Admins manage farmer accounts and requests from one console.'
);
replaceText(
  'Helmet security headers\nCORS origin allowlist\nexpress-rate-limit (200/15min)\nJWT auth middleware\nRoutes: auth / analyses /\nloans / market / assistant / admin',
  'Helmet security headers\nCORS origin allowlist\nexpress-rate-limit (200/15min)\nJWT auth middleware\nRoutes: auth / farms / analyses /\nloans / market / tasks / assistant / admin'
);
replaceText(
  'farmer: analyses, loans, marketplace, assistant\nadmin: every /api/admin/* route\nInactive accounts are rejected at login',
  'farmer: farms, reports, plans, loans, marketplace\nadmin: every /api/admin/* route\nInactive accounts are rejected at login'
);
replaceText(
  'KrishiSense — turning a soil photo into actionable farming guidance.',
  'KrishiSense — from soil insight to farm-specific action.'
);

const green = '#1F4D3A';
const green2 = '#4B8060';
const amber = '#DDAA4F';
const ink = '#243329';
const muted = '#68766C';
const pale = '#EEF4EE';
const paleAmber = '#FBF4E6';
const white = '#FFFFFF';
const line = '#D9E3D9';

function addShape(slide, geometry, x, y, w, h, fill, stroke = fill, radius = 0) {
  return slide.shapes.add({
    geometry,
    position: { left: x, top: y, width: w, height: h },
    fill,
    line: { style: 'solid', fill: stroke, width: 1 },
    ...(radius ? { borderRadius: radius } : {}),
  });
}
function addText(slide, text, x, y, w, h, opts = {}) {
  const box = slide.shapes.add({
    geometry: 'textbox',
    position: { left: x, top: y, width: w, height: h },
    fill: { color: '#FFFFFF', transparency: 100 },
    line: { style: 'solid', fill: '#FFFFFF', transparency: 100, width: 0 },
  });
  box.text = text;
  box.text.style = {
    typeface: opts.font ?? 'Calibri',
    fontSize: opts.size ?? 18,
    color: opts.color ?? ink,
    bold: opts.bold ?? false,
    alignment: opts.align ?? 'left',
    verticalAlignment: opts.valign ?? 'middle',
    wrap: true,
    autoFit: 'shrinkText',
    insets: { left: 2, right: 2, top: 2, bottom: 2 },
  };
  return box;
}
function addCard(slide, x, y, w, h, number, heading, body, tint = pale) {
  addShape(slide, 'roundRect', x, y, w, h, tint, line);
  addShape(slide, 'ellipse', x + 22, y + 20, 42, 42, amber, amber);
  addText(slide, number, x + 22, y + 20, 42, 42, { size: 17, bold: true, color: white, align: 'center' });
  addText(slide, heading, x + 78, y + 17, w - 98, 42, { size: 22, bold: true, color: green });
  addText(slide, body, x + 24, y + 76, w - 48, h - 92, { size: 17, color: ink, valign: 'top' });
}
const originalSecond = p.slides.getItem(1);
let insertionAnchor = originalSecond;
function newFeatureSlide(title, subtitle) {
  const slide = p.slides.insert({ after: insertionAnchor }).slide;
  insertionAnchor = slide;
  addShape(slide, 'rect', 0, 0, 1280, 720, white, white);
  addShape(slide, 'rect', 0, 0, 14, 720, green, green);
  addText(slide, title, 58, 34, 1150, 58, { font: 'Cambria', size: 36, bold: true, color: green });
  addShape(slide, 'rect', 58, 104, 72, 4, amber, amber);
  addText(slide, subtitle, 58, 120, 1145, 44, { size: 18, color: muted });
  return slide;
}

const farmSlide = newFeatureSlide(
  'Farm Profiles & Recommendations',
  'One account can manage multiple farms, with records and next steps kept in the right place.'
);
addCard(farmSlide, 58, 204, 350, 292, '01', 'Create farm profiles', 'Save a farm name, location, area and primary crop. Switch the active farm whenever work moves to another field or property.');
addCard(farmSlide, 465, 204, 350, 292, '02', 'Keep work farm-specific', 'Soil analyses, disease checks, loan requests, insurance and marketplace activity are associated with the selected farm.');
addCard(farmSlide, 872, 204, 350, 292, '03', 'See useful next steps', 'Recommendations use the farmer’s saved profile, reports and open or overdue planner tasks to surface relevant actions.', paleAmber);
addShape(farmSlide, 'roundRect', 58, 532, 1164, 92, green, green);
addText(farmSlide, 'A practical loop', 82, 548, 205, 32, { size: 18, bold: true, color: amber });
addText(farmSlide, 'Choose a farm  →  review its reports  →  act on the next recommendation', 82, 581, 1105, 28, { size: 20, bold: true, color: white });
farmSlide.speakerNotes.textFrame.setText(
  'Recommendations in this prototype are rules-based and use the farmer profile, saved soil/disease reports, and open or overdue tasks; they are not a substitute for a laboratory soil test or local agronomist.\n\nCompetitor context reviewed: Plantix describes disease detection, fertilizer calculation and cultivation advice (https://plantix.net/en/download/). Cropin Grow describes crop activity schedules, crop-specific practices and weather alerts (https://www.cropin.com/cropin-grow-smartfarm-plus/). These references informed the feature framing only; KrishiSense does not claim to include a Plantix expert community or Cropin’s full enterprise capabilities.'
);

const plannerSlide = newFeatureSlide(
  'Crop Planner & Task Tracking',
  'Turn general advice into dated work items and keep progress visible for each farm.'
);
addCard(plannerSlide, 58, 204, 350, 292, '01', 'Add an activity', 'Plan sowing, irrigation, fertilizer, scouting, harvest or another farm task. Give it a clear title and due date.');
addCard(plannerSlide, 465, 204, 350, 292, '02', 'Add crop context', 'Choose the crop, select the farm and add notes so the plan reflects what is happening in that field.');
addCard(plannerSlide, 872, 204, 350, 292, '03', 'Track completion', 'Review upcoming items, mark a task complete, reopen it when needed or remove it. Open and overdue tasks can inform recommendations.', paleAmber);
addShape(plannerSlide, 'roundRect', 58, 532, 1164, 92, pale, line);
addText(plannerSlide, 'Planner data', 82, 548, 205, 32, { size: 18, bold: true, color: green });
addText(plannerSlide, 'Tasks are stored with the user and farm, so switching farms keeps the plan organized.', 82, 581, 1105, 28, { size: 19, color: ink });
plannerSlide.speakerNotes.textFrame.setText(
  'Tasks support a title, category, crop, due date and optional notes. Farmers can mark tasks complete, reopen them, or delete them. Upcoming tasks appear in the in-app notification feed. The prototype does not send SMS or push notifications.'
);

// Reflect the farm-scoped records and new planner collection in the existing data diagram.
replaceText(
  'name, email, passwordHash\nrole: farmer | admin\nfarmName, phone\nwalletBalance\nisActive',
  'name, email, passwordHash\nrole: farmer | admin\nphone, walletBalance\nisActive\nfarms stored as linked records'
);
replaceText(
  'type, status, input{}, image{}\nresult{ soilType, confidence, healthScore, ... }',
  'userId, farmId, type, status\nimage URL; result: soil type, confidence, health score ...'
);
replaceText(
  'amount, purpose, tenureMonths, status\nrepaidAmount, repayments[]',
  'userId, farmId, amount, purpose\nstatus, repaidAmount, repayments[]'
);
replaceText(
  'itemId, quantity, unitPrice, totalPrice\nstatus: confirmed | packed | delivered',
  'userId, farmId, itemId, quantity\nunitPrice, totalPrice, order status'
);
for (const slide of p.slides.items) {
  if (!slide.shapes.items.some((shape) => textOf(shape).trim() === 'MarketOrder')) continue;
  addShape(slide, 'roundRect', 484.8, 592, 737.28, 104, pale, line);
  addText(slide, 'FarmTask', 498.24, 598, 710.4, 28, { size: 17, bold: true, color: green });
  addText(slide, 'userId, farmId, title, category, crop\ndue date, notes, completion status', 498.24, 628, 710.4, 58, { size: 14, color: ink, valign: 'top' });
  addShape(slide, 'line', 398.4, 365, 86.4, 275, green, green);
  addText(slide, 'user + farm refs', 401, 578, 80, 22, { size: 10, color: muted });
  break;
}

const exported = await PresentationFile.exportPptx(p);
await exported.save(candidatePath);
console.log(JSON.stringify({ slides: p.slides.items.length, candidatePath, outputPath }));
