import { registerModule } from '../registry';
import { imageModule } from './image';
import { videoModule } from './video';
import { audioModule } from './audio';
import { textModule } from './text';
import { docModule } from './doc';
import { iframeModule } from './iframe';

/**
 * The full set of built-in content-type modules, in one place. To add a new
 * content type: write a module implementing `EmbedModule` (see
 * `core/types.ts`) in its own file next to these, then add one line here.
 * Nothing in `core/registry.ts`, the panels, or storage needs to change.
 */
export function registerDefaultModules(): void {
  registerModule(imageModule);
  registerModule(videoModule);
  registerModule(audioModule);
  registerModule(textModule);
  registerModule(docModule);
  registerModule(iframeModule);
}

export {
  imageModule,
  videoModule,
  audioModule,
  textModule,
  docModule,
  iframeModule,
};
