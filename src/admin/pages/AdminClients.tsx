'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Building2, Plus, Trash2 } from 'lucide-react';
import {
  useContentStore,
  slugId,
  type ClientLogo,
} from '../../store/useContentStore';
import {
  Button,
  Card,
  EmptyState,
  Field,
  ImageField,
  SaveButton,
  SectionHeader,
  TextInput,
} from '../ui';

export default function AdminClients() {
  const logos = useContentStore((state) => state.clientLogos);
  const saveLogos = useContentStore((state) => state.setClientLogos);
  const [draft, setDraft] = useState(logos);

  useEffect(() => {
    setDraft(logos);
  }, [logos]);

  const updateLogo = (id: string, updates: Partial<ClientLogo>) => {
    setDraft((current) =>
      current.map((logo) => (logo.id === id ? { ...logo, ...updates } : logo))
    );
  };

  const addLogo = () => {
    setDraft((current) => [
      ...current,
      { id: slugId('client-logo'), name: '', imageUrl: '' },
    ]);
  };

  const removeLogo = (id: string) => {
    setDraft((current) => current.filter((logo) => logo.id !== id));
  };

  const moveLogo = (index: number, offset: -1 | 1) => {
    setDraft((current) => {
      const target = index + offset;
      if (target < 0 || target >= current.length) return current;

      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleSave = async () => {
    const normalized = draft.map((logo) => ({
      ...logo,
      name: logo.name.trim(),
      imageUrl: logo.imageUrl.trim(),
    }));

    for (const [index, logo] of normalized.entries()) {
      if (!logo.name || !logo.imageUrl) {
        throw new Error(`Add a name and image for client logo ${index + 1}.`);
      }

      let imageUrl: URL;
      try {
        imageUrl = new URL(logo.imageUrl);
      } catch {
        throw new Error(`Client logo ${index + 1} needs a valid image URL.`);
      }

      if (imageUrl.protocol !== 'https:' && imageUrl.protocol !== 'http:') {
        throw new Error(`Client logo ${index + 1} needs an HTTP or HTTPS image URL.`);
      }
    }

    await saveLogos(normalized);
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Clients"
        title="Client Logos"
        description="Manage the logos shown in the homepage carousel. Upload logo images or paste their URLs."
        action={
          draft.length > 0 && (
            <Button onClick={addLogo} icon={<Plus size={16} />}>
              Add Client
            </Button>
          )
        }
      />

      {draft.length === 0 ? (
        <EmptyState
          title="No client logos yet"
          hint="Add client logos to show the carousel on your homepage."
          action={
            <Button onClick={addLogo} icon={<Plus size={16} />}>
              Add Client
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {draft.map((logo, index) => (
            <Card key={logo.id} className="p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-dark-500 dark:bg-dark-800 dark:text-dark-300">
                    <Building2 size={17} />
                  </div>
                  <p className="font-semibold text-dark-900 dark:text-white">
                    {logo.name || `Client ${index + 1}`}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    className="!p-2"
                    disabled={index === 0}
                    onClick={() => moveLogo(index, -1)}
                    aria-label={`Move ${logo.name || 'client'} up`}
                    icon={<ArrowUp size={16} />}
                  >
                    <span className="sr-only">Move up</span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="!p-2"
                    disabled={index === draft.length - 1}
                    onClick={() => moveLogo(index, 1)}
                    aria-label={`Move ${logo.name || 'client'} down`}
                    icon={<ArrowDown size={16} />}
                  >
                    <span className="sr-only">Move down</span>
                  </Button>
                  <Button
                    variant="danger"
                    className="!p-2"
                    onClick={() => removeLogo(logo.id)}
                    aria-label={`Remove ${logo.name || 'client'}`}
                    icon={<Trash2 size={15} />}
                  >
                    <span className="sr-only">Remove</span>
                  </Button>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Field label="Client name" required>
                  <TextInput
                    value={logo.name}
                    onChange={(name) => updateLogo(logo.id, { name })}
                    placeholder="Client name"
                    required
                  />
                </Field>
                <ImageField
                  label="Logo image"
                  required
                  value={logo.imageUrl}
                  onChange={(imageUrl) => updateLogo(logo.id, { imageUrl })}
                  hint="Use a transparent PNG, SVG, or other logo image."
                  aspect="aspect-[3/1]"
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-6 dark:border-dark-800">
        <SaveButton
          onSave={handleSave}
          disabled={JSON.stringify(draft) === JSON.stringify(logos)}
        />
        {JSON.stringify(draft) !== JSON.stringify(logos) && (
          <span className="text-xs text-dark-400 dark:text-dark-500">
            Unsaved changes
          </span>
        )}
      </div>
    </div>
  );
}
