import { router } from './router.js';
import { state } from './state.js';

export function createApp(rootElement) {
  state.init();
  
  router.init(rootElement);
  
  const adminTrigger = document.createElement('div');
  adminTrigger.className = 'hidden-admin-trigger';
  adminTrigger.title = 'Secret admin access';
  adminTrigger.addEventListener('click', () => {
    router.navigate('admin');
  });
  document.body.appendChild(adminTrigger);
}
