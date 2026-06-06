import { useWindsurfInstanceStore } from '../stores/useWindsurfInstanceStore';
import { useWindsurfAccountStore } from '../stores/useWindsurfAccountStore';
import type { WindsurfAccount } from '../types/windsurf';
import { getWindsurfAccountDisplayEmail } from '../types/windsurf';
import { buildWindsurfAccountPresentation } from '../presentation/platformAccountPresentation';
import { createPlatformInstancesContent } from './createPlatformInstancesPage';

/**
 * Windsurf 多开实例内容组件（不包含 header）
 * 用于嵌入到 WindsurfAccountsPage 中
 */
export const WindsurfInstancesContent = createPlatformInstancesContent<WindsurfAccount>({
  useInstanceStore: useWindsurfInstanceStore,
  useAccountStore: useWindsurfAccountStore,
  buildPresentation: buildWindsurfAccountPresentation,
  getDisplayEmail: getWindsurfAccountDisplayEmail,
  appType: 'windsurf',
  platformSupport: 'desktop',
  unsupportedDescKey: 'windsurf.instances.unsupported.descPlatform',
  unsupportedDescDefault: 'Windsurf 多开实例仅支持 macOS、Windows 和 Linux。',
});
