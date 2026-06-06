import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { PlatformInstancesContent } from '../components/platform/PlatformInstancesContent';
import { usePlatformRuntimeSupport } from '../hooks/usePlatformRuntimeSupport';
import { buildQuotaPreviewLines, type UnifiedAccountPresentation } from '../presentation/platformAccountPresentation';
import type { InstanceStoreState } from '../stores/createInstanceStore';

type AccountBase = { id: string; email?: string };

type PlatformSupport = 'macos-only' | 'desktop';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type BuildPresentationFn<TAccount> = (account: TAccount, t: any) => UnifiedAccountPresentation;

interface PlatformInstancesPageConfig<TAccount extends AccountBase> {
  useInstanceStore: () => InstanceStoreState;
  useAccountStore: () => { accounts: TAccount[]; fetchAccounts: () => Promise<void> };
  buildPresentation: BuildPresentationFn<TAccount>;
  getDisplayEmail: (account: TAccount) => string;
  appType: 'antigravity' | 'codex' | 'vscode' | 'windsurf' | 'kiro';
  platformSupport: PlatformSupport;
  unsupportedDescKey: string;
  unsupportedDescDefault: string;
}

export function createPlatformInstancesContent<TAccount extends AccountBase>(
  config: PlatformInstancesPageConfig<TAccount>,
) {
  const {
    useInstanceStore,
    useAccountStore,
    buildPresentation,
    getDisplayEmail,
    appType,
    platformSupport,
    unsupportedDescKey,
    unsupportedDescDefault,
  } = config;

  type AccountForSelect = TAccount & { email: string };

  return function PlatformInstancesPage({
    accountsForSelect,
  }: { accountsForSelect?: TAccount[] } = {}) {
    const { t } = useTranslation();
    const instanceStore = useInstanceStore();
    const { accounts: storeAccounts, fetchAccounts } = useAccountStore();
    const sourceAccounts = accountsForSelect ?? storeAccounts;

    const mappedAccounts = useMemo(
      () =>
        sourceAccounts.map((acc) => ({
          ...acc,
          email: acc.email || getDisplayEmail(acc),
        })) as AccountForSelect[],
      [sourceAccounts],
    );

    const isSupportedPlatform = usePlatformRuntimeSupport(platformSupport);

    const renderQuotaPreview = (account: AccountForSelect) => {
      const presentation = buildPresentation(account, t);
      const lines = buildQuotaPreviewLines(presentation.quotaItems, 3);
      if (lines.length === 0) {
        return <span className="account-quota-empty">{t('instances.quota.empty', '暂无配额缓存')}</span>;
      }
      return (
        <div className="account-quota-preview">
          {lines.map((line) => (
            <span className="account-quota-item" key={line.key}>
              <span className={`quota-dot ${line.quotaClass}`} />
              <span className={`quota-text ${line.quotaClass}`}>{line.text}</span>
            </span>
          ))}
        </div>
      );
    };

    const renderBadge = (account: AccountForSelect) => {
      const presentation = buildPresentation(account, t);
      return <span className={`instance-plan-badge ${presentation.planClass}`}>{presentation.planLabel}</span>;
    };

    const getSearchText = (account: AccountForSelect) => {
      const presentation = buildPresentation(account, t);
      return `${presentation.displayName} ${presentation.planLabel}`;
    };

    return (
      <PlatformInstancesContent<AccountForSelect>
        instanceStore={instanceStore}
        accounts={mappedAccounts}
        fetchAccounts={fetchAccounts}
        renderAccountQuotaPreview={renderQuotaPreview}
        renderAccountBadge={renderBadge}
        getAccountSearchText={getSearchText}
        appType={appType}
        isSupported={isSupportedPlatform}
        unsupportedTitleKey="common.shared.instances.unsupported.title"
        unsupportedTitleDefault="暂不支持当前系统"
        unsupportedDescKey={unsupportedDescKey}
        unsupportedDescDefault={unsupportedDescDefault}
      />
    );
  };
}
