import { invoke } from '@tauri-apps/api/core';
import { WindsurfAccount } from '../types/windsurf';
import {
  createPlatformAccountService,
  type OAuthLoginStartResponse,
} from './platform/createPlatformAccountService';

export type WindsurfOAuthLoginStartResponse = OAuthLoginStartResponse;

const service = createPlatformAccountService<WindsurfAccount>('windsurf', {
  hasImportFromLocal: true,
  addTokenParam: 'githubAccessToken',
});

export const listWindsurfAccounts = service.listAccounts;
export const deleteWindsurfAccount = service.deleteAccount;
export const deleteWindsurfAccounts = service.deleteAccounts;
export const importWindsurfFromJson = service.importFromJson;
export const importWindsurfFromLocal = service.importFromLocal!;
export const exportWindsurfAccounts = service.exportAccounts;
export const refreshWindsurfToken = service.refreshToken;
export const refreshAllWindsurfTokens = service.refreshAllTokens;
export const startWindsurfOAuthLogin = service.startOAuthLogin;
export const completeWindsurfOAuthLogin = service.completeOAuthLogin;
export const cancelWindsurfOAuthLogin = service.cancelOAuthLogin;
export const addWindsurfAccountWithToken = service.addAccountWithToken;
export const updateWindsurfAccountTags = service.updateAccountTags;
export const getWindsurfAccountsIndexPath = service.getAccountsIndexPath;
export const injectWindsurfToVSCode = service.injectToVSCode;

/** Windsurf-specific: password-based login */
export async function addWindsurfAccountWithPassword(email: string, password: string): Promise<WindsurfAccount> {
  return await invoke('add_windsurf_account_with_password', { email, password });
}
