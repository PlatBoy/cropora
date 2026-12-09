import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const workspaceDir = '/Users/akshrawat/Documents/Codex/2026-06-10/ok-i-want-to-create-a/work/project1';
const skillDir = '/Users/akshrawat/.codex/plugins/cache/openai-primary-runtime/presentations/26.927.11222/skills/presentations';
const runtimePython = '/Users/akshrawat/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3';
const candidatePath = path.join(workspaceDir, '.codex-presentation/build/KrishiSense_Overview_Updated.candidate.pptx');
const finalPath = path.join(workspaceDir, 'presentation-output/KrishiSense_Overview_Updated.pptx');
const stagingDir = path.join(workspaceDir, '.codex-presentation/build/finalizer');
await fs.mkdir(path.dirname(finalPath), { recursive: true });
await fs.mkdir(stagingDir, { recursive: true });

const { finalizePresentation } = await import(pathToFileURL(path.join(skillDir, 'container_tools/artifact_tool_utils.mjs')).href);
const result = await finalizePresentation({
  explicitTotalSlideCount: 17,
  requiredNativeTableOwnerSlides: [],
  requiredNativeChartOwnerSlides: [],
  workspaceDir,
  candidatePath,
  finalPath,
  pythonExecutable: runtimePython,
  integrityValidatorPath: path.join(skillDir, 'container_tools/inspect_presentation_package_integrity.py'),
  layoutValidatorPath: path.join(skillDir, 'container_tools/inspect_presentation_layout_geometry.py'),
  layoutArgs: ['--expected-slide-size-emu', '12192000,6858000', '--validate-bullet-geometry', '--validate-heading-fit'],
  fontPolicy: {
    basis: 'reference',
    families: ['Cambria', 'Calibri'],
    referencePath: path.join(workspaceDir, 'KrishiSense_Overview.pptx'),
    referenceSha256: '7b1766adc4d0a1d1dc501b3d103e7ed2d0424f377d8d926085c63354decabf99',
  },
  verifyArtifactToolImport: true,
  receiptPath: path.join(stagingDir, 'KrishiSense_Overview_Updated.pptx.validation.json'),
});
console.log(JSON.stringify(result, null, 2));
