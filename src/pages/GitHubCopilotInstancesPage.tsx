import { useGitHubCopilotInstanceStore } from '../stores/useGitHubCopilotInstanceStore';
import { useGitHubCopilotAccountStore } from '../stores/useGitHubCopilotAccountStore';
import type { GitHubCopilotAccount } from '../types/githubCopilot';
import { getGitHubCopilotAccountDisplayEmail } from '../types/githubCopilot';
import { buildGitHubCopilotAccountPresentation } from '../presentation/platformAccountPresentation';
import { createPlatformInstancesContent } from './createPlatformInstancesPage';

/**
 * GitHub Copilot 多开实例内容组件（不包含 header）
 * 用于嵌入到 GitHubCopilotAccountsPage 中
 */
export const GitHubCopilotInstancesContent = createPlatformInstancesContent<GitHubCopilotAccount>({
  useInstanceStore: useGitHubCopilotInstanceStore,
  useAccountStore: useGitHubCopilotAccountStore,
  buildPresentation: buildGitHubCopilotAccountPresentation,
  getDisplayEmail: getGitHubCopilotAccountDisplayEmail,
  appType: 'vscode',
  platformSupport: 'desktop',
  unsupportedDescKey: 'githubCopilot.instances.unsupported.descPlatform',
  unsupportedDescDefault: 'GitHub Copilot 多开实例仅支持 macOS、Windows 和 Linux。',
});
