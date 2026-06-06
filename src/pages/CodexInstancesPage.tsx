import { useCodexInstanceStore } from '../stores/useCodexInstanceStore';
import { useCodexAccountStore } from '../stores/useCodexAccountStore';
import type { CodexAccount } from '../types/codex';
import { buildCodexAccountPresentation } from '../presentation/platformAccountPresentation';
import { createPlatformInstancesContent } from './createPlatformInstancesPage';

/**
 * Codex 多开实例内容组件（不包含 header）
 * 用于嵌入到 CodexAccountsPage 中
 */
export const CodexInstancesContent = createPlatformInstancesContent<CodexAccount>({
  useInstanceStore: useCodexInstanceStore,
  useAccountStore: useCodexAccountStore,
  buildPresentation: buildCodexAccountPresentation,
  getDisplayEmail: (account) => account.email ?? account.id,
  appType: 'codex',
  platformSupport: 'macos-only',
  unsupportedDescKey: 'codex.instances.unsupported.desc',
  unsupportedDescDefault: 'Codex 多开实例仅支持 macOS。',
});
