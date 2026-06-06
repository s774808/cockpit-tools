import { GitHubCopilotAccount } from '../types/githubCopilot';
import {
  createPlatformAccountService,
  type OAuthLoginStartResponse,
} from './platform/createPlatformAccountService';

export type GitHubCopilotOAuthLoginStartResponse = OAuthLoginStartResponse;

const service = createPlatformAccountService<GitHubCopilotAccount>('github_copilot', {
  addTokenParam: 'githubAccessToken',
});

export const listGitHubCopilotAccounts = service.listAccounts;
export const deleteGitHubCopilotAccount = service.deleteAccount;
export const deleteGitHubCopilotAccounts = service.deleteAccounts;
export const importGitHubCopilotFromJson = service.importFromJson;
export const exportGitHubCopilotAccounts = service.exportAccounts;
export const refreshGitHubCopilotToken = service.refreshToken;
export const refreshAllGitHubCopilotTokens = service.refreshAllTokens;
export const startGitHubCopilotOAuthLogin = service.startOAuthLogin;
export const completeGitHubCopilotOAuthLogin = service.completeOAuthLogin;
export const cancelGitHubCopilotOAuthLogin = service.cancelOAuthLogin;
export const addGitHubCopilotAccountWithToken = service.addAccountWithToken;
export const updateGitHubCopilotAccountTags = service.updateAccountTags;
export const getGitHubCopilotAccountsIndexPath = service.getAccountsIndexPath;
export const injectGitHubCopilotToVSCode = service.injectToVSCode;
