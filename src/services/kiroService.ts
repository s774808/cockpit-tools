import { KiroAccount } from '../types/kiro';
import {
  createPlatformAccountService,
  type OAuthLoginStartResponse,
} from './platform/createPlatformAccountService';

export type KiroOAuthLoginStartResponse = OAuthLoginStartResponse;

const service = createPlatformAccountService<KiroAccount>('kiro', {
  hasImportFromLocal: true,
  addTokenParam: ['accessToken', 'access_token'],
});

export const listKiroAccounts = service.listAccounts;
export const deleteKiroAccount = service.deleteAccount;
export const deleteKiroAccounts = service.deleteAccounts;
export const importKiroFromJson = service.importFromJson;
export const importKiroFromLocal = service.importFromLocal!;
export const exportKiroAccounts = service.exportAccounts;
export const refreshKiroToken = service.refreshToken;
export const refreshAllKiroTokens = service.refreshAllTokens;
export const startKiroOAuthLogin = service.startOAuthLogin;
export const completeKiroOAuthLogin = service.completeOAuthLogin;
export const cancelKiroOAuthLogin = service.cancelOAuthLogin;
export const addKiroAccountWithToken = service.addAccountWithToken;
export const updateKiroAccountTags = service.updateAccountTags;
export const getKiroAccountsIndexPath = service.getAccountsIndexPath;
export const injectKiroToVSCode = service.injectToVSCode;
