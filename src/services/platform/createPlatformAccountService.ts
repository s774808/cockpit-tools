import { invoke } from '@tauri-apps/api/core';

export type PlatformAccountCommandPrefix = 'github_copilot' | 'windsurf' | 'kiro';

export interface OAuthLoginStartResponse {
  loginId: string;
  userCode: string;
  verificationUri: string;
  verificationUriComplete?: string | null;
  expiresIn: number;
  intervalSeconds: number;
  callbackUrl?: string | null;
}

export interface PlatformAccountService<TAccount> {
  listAccounts: () => Promise<TAccount[]>;
  deleteAccount: (accountId: string) => Promise<void>;
  deleteAccounts: (accountIds: string[]) => Promise<void>;
  importFromJson: (jsonContent: string) => Promise<TAccount[]>;
  importFromLocal?: () => Promise<TAccount[]>;
  exportAccounts: (accountIds: string[]) => Promise<string>;
  refreshToken: (accountId: string) => Promise<TAccount>;
  refreshAllTokens: () => Promise<number>;
  startOAuthLogin: () => Promise<OAuthLoginStartResponse>;
  completeOAuthLogin: (loginId: string) => Promise<TAccount>;
  cancelOAuthLogin: (loginId?: string) => Promise<void>;
  addAccountWithToken: (token: string) => Promise<TAccount>;
  updateAccountTags: (accountId: string, tags: string[]) => Promise<TAccount>;
  getAccountsIndexPath: () => Promise<string>;
  injectToVSCode: (accountId: string) => Promise<string>;
}

export interface PlatformAccountServiceConfig {
  hasImportFromLocal?: boolean;
  addTokenParam?: string | string[];
}

export function createPlatformAccountService<TAccount>(
  prefix: PlatformAccountCommandPrefix,
  config: PlatformAccountServiceConfig = {},
): PlatformAccountService<TAccount> {
  const { hasImportFromLocal = false, addTokenParam = 'githubAccessToken' } = config;

  const service: PlatformAccountService<TAccount> = {
    listAccounts: async () => {
      return await invoke(`list_${prefix}_accounts`);
    },

    deleteAccount: async (accountId: string) => {
      return await invoke(`delete_${prefix}_account`, { accountId });
    },

    deleteAccounts: async (accountIds: string[]) => {
      return await invoke(`delete_${prefix}_accounts`, { accountIds });
    },

    importFromJson: async (jsonContent: string) => {
      return await invoke(`import_${prefix}_from_json`, { jsonContent });
    },

    exportAccounts: async (accountIds: string[]) => {
      return await invoke(`export_${prefix}_accounts`, { accountIds });
    },

    refreshToken: async (accountId: string) => {
      return await invoke(`refresh_${prefix}_token`, { accountId });
    },

    refreshAllTokens: async () => {
      return await invoke(`refresh_all_${prefix}_tokens`);
    },

    startOAuthLogin: async () => {
      return await invoke(`${prefix}_oauth_login_start`);
    },

    completeOAuthLogin: async (loginId: string) => {
      return await invoke(`${prefix}_oauth_login_complete`, { loginId });
    },

    cancelOAuthLogin: async (loginId?: string) => {
      return await invoke(`${prefix}_oauth_login_cancel`, { loginId: loginId ?? null });
    },

    addAccountWithToken: async (token: string) => {
      const params: Record<string, string> = {};
      const paramNames = Array.isArray(addTokenParam) ? addTokenParam : [addTokenParam];
      for (const name of paramNames) {
        params[name] = token;
      }
      return await invoke(`add_${prefix}_account_with_token`, params);
    },

    updateAccountTags: async (accountId: string, tags: string[]) => {
      return await invoke(`update_${prefix}_account_tags`, { accountId, tags });
    },

    getAccountsIndexPath: async () => {
      return await invoke(`get_${prefix}_accounts_index_path`);
    },

    injectToVSCode: async (accountId: string) => {
      return await invoke(`inject_${prefix}_to_vscode`, { accountId });
    },
  };

  if (hasImportFromLocal) {
    service.importFromLocal = async () => {
      return await invoke(`import_${prefix}_from_local`);
    };
  }

  return service;
}
