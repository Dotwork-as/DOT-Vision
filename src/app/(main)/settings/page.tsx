'use client';

import { useState } from 'react';
import { SettingsSkeleton } from '@/src/components/skeleton/settingsSkeleton';
import Input from '@/src/components/ui/Field';
import GlassCard from '@/src/components/ui/GlassCard';
import Modal from '@/src/components/ui/Modal';
import Select from '@/src/components/ui/SelectField';
import { useSettings } from '@/src/hooks/useSettings';
import { shortenAddress } from '@/src/lib/utils';
import { useAppSelector } from '@/src/store/hooks';
import PageContainer from '@/src/components/layout/pageContainer';
import PageHeader from '@/src/components/layout/pageHeader';
import EmptyState from '@/src/components/layout/emptyState';
import Button from '@/src/components/ui/Button';

export default function Settings() {
  const { subscriptions, loading, error, createSubscription } = useSettings();

  const previewMode = useAppSelector((state) => state.preview.mode);

  const isLoading = previewMode === 'loading' ? true : loading.list;

  const pageError = previewMode === 'error' ? 'Preview error state' : error;

  const [open, setOpen] = useState(false);

  const [address, setAddress] = useState('');

  const [chatId, setChatId] = useState('');

  const [networkList] = useState([
    {
      label: 'Ethereum',
      value: 'ethereum',
    },

    {
      label: 'Bitcoin',
      value: 'bitcoin',
    },
  ]);

  const [blockchain, setBlockchain] = useState(networkList[0].value);

  const handleCreate = async () => {
    if (!address.trim() || !chatId.trim() || !blockchain) {
      return;
    }

    await createSubscription({
      address,
      blockchain,
      chatId,
    });

    setAddress('');
    setChatId('');
    setBlockchain('ethereum');

    setOpen(false);
  };

  if (isLoading) return <SettingsSkeleton />;

  if (pageError) {
    return (
      <PageContainer>
        <PageHeader
          title="Settings"
          description="Manage telegram subscriptions"
        />

        <section className="grid grid-cols-1 gap-4">
          <GlassCard>
            <div className="text-sm text-error">{pageError}</div>
          </GlassCard>
        </section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Settings"
        description="Manage telegram subscriptions"
        action={
          <Button variant="primary" size="md" onClick={() => setOpen(true)}>
            Add Subscription
          </Button>
        }
      />

      <GlassCard>
        {!subscriptions ? (
          <EmptyState message="No subscriptions yet" />
        ) : (
          <div className="flex items-center justify-between py-3">
            <div className="flex flex-col gap-1">
              <span className="font-mono">
                {shortenAddress(subscriptions.address)}
              </span>

              <span className="text-xs text-text/60">
                {subscriptions.blockchain}
              </span>
            </div>

            <span className="text-xs text-primary">
              Chat id :{subscriptions.chatId}
            </span>
          </div>
        )}
      </GlassCard>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Subscription"
      >
        <div className="flex flex-col gap-3">
          <Select
            value={blockchain}
            onChange={setBlockchain}
            options={networkList}
            label="Networks List"
          />

          <Input
            type="text"
            value={address}
            onChange={setAddress}
            placeholder="Wallet address"
            label="Address"
          />

          <Input
            type="text"
            value={chatId}
            onChange={setChatId}
            placeholder="Telegram chat id"
            label="Chat ID"
          />

          <Button
            variant="primary"
            size="md"
            onClick={handleCreate}
            disabled={!address.trim() || !chatId.trim() || !blockchain}
            fullWidth
          >
            Add Subscription
          </Button>
        </div>
      </Modal>
    </PageContainer>
  );
}
