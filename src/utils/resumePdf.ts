import {
  JOURNEY_MILESTONES,
  PROFILE,
  PROJECTS,
  RESUME_CONFIG,
  SKILL_CATEGORIES,
} from '../data/portfolio';

function escapePdfText(value: string): string {
  return value
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a clean, valid single-page PDF placeholder resume using only
 * verified portfolio details until the author replaces it with a final PDF.
 */
function buildPlaceholderResumePdf(): Blob {
  const commands: string[] = [];
  let y = 748;
  const marginX = 52;
  const contentWidth = 508;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    font: 'F1' | 'F2' = 'F1',
    rgb: [number, number, number] = [0.1, 0.13, 0.2]
  ) => {
    commands.push(
      `${rgb[0].toFixed(2)} ${rgb[1].toFixed(2)} ${rgb[2].toFixed(2)} rg`,
      `BT /${font} ${size} Tf ${x} ${yPos} Td (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number, rgb: [number, number, number] = [0.82, 0.85, 0.9], width = 0.75) => {
    commands.push(
      `${rgb[0].toFixed(2)} ${rgb[1].toFixed(2)} ${rgb[2].toFixed(2)} RG`,
      `${width} w`,
      `${marginX} ${yPos} m ${marginX + contentWidth} ${yPos} l S`
    );
  };

  const drawSectionHeading = (title: string) => {
    y -= 18;
    drawText(title, marginX, y, 10.5, 'F2', [0.14, 0.34, 0.78]);
    y -= 5;
    drawRule(y, [0.8, 0.85, 0.94], 0.8);
    y -= 14;
  };

  // Subtle top accent bar
  commands.push('0.14 0.34 0.78 rg', `0 784 612 8 re f`);

  // Header
  drawText(PROFILE.fullName, marginX, y, 22, 'F2', [0.04, 0.06, 0.12]);
  y -= 17;
  drawText(
    `${PROFILE.roles[0]}  |  ${PROFILE.roles[1]}`,
    marginX,
    y,
    10.5,
    'F1',
    [0.24, 0.29, 0.38]
  );
  y -= 14;
  drawText(
    `${PROFILE.location}  |  ${PROFILE.email}`,
    marginX,
    y,
    8.8,
    'F1',
    [0.34, 0.4, 0.5]
  );
  y -= 12;
  drawText(
    `GitHub: ${PROFILE.github}  |  LinkedIn: ${PROFILE.linkedin}`,
    marginX,
    y,
    8.2,
    'F1',
    [0.34, 0.4, 0.5]
  );

  // Placeholder notice
  y -= 15;
  drawText(
    'NOTE: Placeholder resume generated from portfolio details. Replace with final PDF when ready.',
    marginX,
    y,
    7.8,
    'F1',
    [0.45, 0.5, 0.58]
  );

  // Profile Summary
  drawSectionHeading('SUMMARY');
  for (const line of wrapLine(PROFILE.aboutStatement, 96)) {
    drawText(line, marginX, y, 9.2, 'F1', [0.15, 0.19, 0.27]);
    y -= 12.5;
  }

  // Technical Expertise
  drawSectionHeading('TECHNICAL EXPERTISE');
  for (const cat of SKILL_CATEGORIES) {
    const line = `${cat.title}: ${cat.skills.join(', ')}`;
    drawText(line, marginX, y, 9.0, 'F1', [0.15, 0.19, 0.27]);
    y -= 12.5;
  }

  // Featured Projects (Placeholders)
  drawSectionHeading('FEATURED PROJECTS (PLACEHOLDERS)');
  for (const project of PROJECTS) {
    drawText(
      `Project ${project.number} - ${project.title}`,
      marginX,
      y,
      9.6,
      'F2',
      [0.07, 0.1, 0.16]
    );
    y -= 11.5;
    drawText(
      `Stack: ${project.technologies.join(' | ')}  (Repository & live link pending)`,
      marginX,
      y,
      8.1,
      'F1',
      [0.36, 0.42, 0.52]
    );
    y -= 11.5;
    for (const line of wrapLine(project.description, 98)) {
      drawText(line, marginX, y, 8.7, 'F1', [0.18, 0.22, 0.3]);
      y -= 11.5;
    }
    y -= 4;
  }

  // Education & Journey
  drawSectionHeading('EDUCATION & DEVELOPMENT JOURNEY');
  for (const item of JOURNEY_MILESTONES) {
    drawText(`${item.step}. ${item.title}`, marginX, y, 9.0, 'F2', [0.09, 0.12, 0.19]);
    y -= 11.2;
    for (const line of wrapLine(item.description, 100)) {
      drawText(line, marginX + 10, y, 8.3, 'F1', [0.24, 0.29, 0.38]);
      y -= 10.6;
    }
    y -= 3;
  }

  const streamContent = commands.join('\n');
  const encoder = new TextEncoder();
  const streamLength = encoder.encode(streamContent).length;

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerResumeDownload(): void {
  const link = document.createElement('a');
  if (RESUME_CONFIG.staticPdfUrl) {
    link.href = RESUME_CONFIG.staticPdfUrl;
    link.download = 'S_Sivabalan_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const blob = buildPlaceholderResumePdf();
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = RESUME_CONFIG.downloadFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
