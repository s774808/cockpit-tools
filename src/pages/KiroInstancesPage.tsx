import { useKiroInstanceStore } from '../stores/useKiroInstanceStore';
import { useKiroAccountStore } from '../stores/useKiroAccountStore';
import type { KiroAccount } from '../types/kiro';
import { getKiroAccountDisplayEmail } from '../types/kiro';
import { buildKiroAccountPresentation } from '../presentation/platformAccountPresentation';
import { createPlatformInstancesContent } from './createPlatformInstancesPage';

/**
 * Kiro 多开实例内容组件（不包含 header）
 * 用于嵌入到 KiroAccountsPage 中
 */
export const KiroInstancesContent = createPlatformInstancesContent<KiroAccount>({
  useInstanceStore: useKiroInstanceStore,
  useAccountStore: useKiroAccountStore,
  buildPresentation: buildKiroAccountPresentation,
  getDisplayEmail: getKiroAccountDisplayEmail,
  appType: 'kiro',
  platformSupport: 'desktop',
  unsupportedDescKey: 'kiro.instances.unsupported.descPlatform',
  unsupportedDescDefault: 'Kiro 多开实例仅支持 macOS、Windows 和 Linux。',
});
