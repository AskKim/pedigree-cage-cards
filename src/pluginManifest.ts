/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Pedigree Cage, Hutch & Pen Cards Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-cage-cards`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-cage-cards',
  version: '0.1.0-alpha.4',
  moduleId: 'cage-cards',
  kind: 'panel',
  title: 'Pedigree Cage, Hutch & Pen Cards Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@app/ModuleHider',
    '@engine/render/htmlDocument',
  ]),
  sourceFileCount: 14,
  sourceFiles: Object.freeze([
    'src/domain/batchPrint/batchPrintMarkup.ts',
    'src/components/herd/HerdBatchPrintPreview.tsx',
    'src/components/herd/ThermalLabelPresetChips.tsx',
    'src/components/print-preview/BatchPrintPanel.tsx',
    'src/domain/batchPrint/documents.ts',
    'src/domain/batchPrint/fileName.ts',
    'src/domain/batchPrint/generate.ts',
    'src/domain/batchPrint/index.ts',
    'src/domain/batchPrint/layouts.ts',
    'src/domain/batchPrint/options.ts',
    'src/domain/printCardTranslations.ts',
    'src/domain/syncAndExports/thermalCageCard.ts',
    'src/domain/syncAndExports/thermalLabelPresetTypes.ts',
    'src/domain/syncAndExports/thermalLabelPresets.ts',
  ]),
});
