import '@/styles/index.css';
import { App } from '@/ui/app';

export function bootstrap(): void {
  const root = document.getElementById('app');
  if (!root) throw new Error('#app element not found');
  const app = new App(root);
  void app.init();
}
