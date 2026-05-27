'use client';

import EmptyState from '@/src/components/layout/emptyState';
import PageContainer from '@/src/components/layout/pageContainer';
import PageHeader from '@/src/components/layout/pageHeader';
import { WalletsSkeleton } from '@/src/components/skeleton/walletsSkeleton';
import Button from '@/src/components/ui/Button';
import Input from '@/src/components/ui/Field';
import GlassCard from '@/src/components/ui/GlassCard';
import Modal from '@/src/components/ui/Modal';
import Select from '@/src/components/ui/SelectField';
import { useWallets } from '@/src/hooks/useWallets';
import { shortenAddress } from '@/src/lib/utils';
import { useAppSelector } from '@/src/store/hooks';
import { useState } from 'react';

export default function Wallets() {
  const { wallets, loading, error, createWallet, deleteWallet } = useWallets();

  const previewMode = useAppSelector((state) => state.preview.mode);

  const isLoading = previewMode === 'loading' ? true : loading.list;

  const pageError = previewMode === 'error' ? 'Preview error state' : error;

  const [addOpen, setAddOpen] = useState(false);

  const [removeOpen, setRemoveOpen] = useState(false);

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [address, setAddress] = useState('');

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

  const [blockchain, setNetwork] = useState(networkList[0].value);

  const openRemove = (id: string) => {
    setSelectedId(id);
    setRemoveOpen(true);
  };

  const handleAdd = async () => {
    if (!address.trim() || !blockchain) return;

    await createWallet({
      address,
      blockchain,
    });

    setNetwork('ethereum');
    setAddress('');
    setAddOpen(false);
  };

  const handleRemove = async () => {
    if (!selectedId) return;

    await deleteWallet(selectedId);

    setSelectedId(null);
    setRemoveOpen(false);
  };

  if (isLoading) return <WalletsSkeleton />;

  if (pageError) {
    return (
      <PageContainer>
        <PageHeader title="Wallets" description="Manage monitored wallets" />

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
        title="Wallets"
        description="Manage monitored wallets"
        action={
          <Button onClick={() => setAddOpen(true)} variant="primary">
            Add Wallet
          </Button>
        }
      />

      <GlassCard>
        {wallets.length === 0 ? (
          <EmptyState message="No wallets yet" />
        ) : (
          <div className="divide-y divide-white/5">
            {wallets.map((w) => (
              <div
                key={w.id}
                className="flex items-center justify-between py-3"
              >
                <div className="flex flex-col">
                  <span className="font-mono">{shortenAddress(w.address)}</span>

                  <span className="text-xs text-text/60">{w.blockchain}</span>
                </div>

                <button
                  onClick={() => openRemove(w.id)}
                  className="cursor-pointer text-xs text-red-400 hover:text-red-300"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Wallet"
      >
        <div className="flex flex-col gap-3">
          <Select
            value={blockchain}
            onChange={setNetwork}
            options={networkList}
            label="networks List"
          />

          <Input
            type="text"
            value={address}
            onChange={setAddress}
            placeholder="Wallet address"
            label="Address"
          />

          <Button
            onClick={handleAdd}
            disabled={!address.trim() || !blockchain}
            variant="primary"
            className="w-full rounded-lg"
          >
            Add Wallet
          </Button>
        </div>
      </Modal>

      <Modal
        open={removeOpen}
        onClose={() => setRemoveOpen(false)}
        title="Remove Wallet"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-text/70">
            Are you sure you want to remove this wallet?
          </p>

          <div className="flex justify-end gap-2">
            <Button onClick={() => setRemoveOpen(false)} variant="ghost">
              Cancel
            </Button>

            <Button onClick={handleRemove} variant="danger">
              Remove
            </Button>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
}
