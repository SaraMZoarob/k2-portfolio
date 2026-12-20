'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import {
  DEFAULT_FOUNDERS,
  useContentStore,
  type Founder,
} from '../../store/useContentStore';
import {
  Button,
  Card,
  Field,
  ImageField,
  SaveButton,
  SectionHeader,
  TextArea,
  TextInput,
} from '../ui';

const cloneFounders = (founders: Founder[]) =>
  founders.map((founder) => ({ ...founder }));

export default function AdminAbout() {
  const founders = useContentStore((state) => state.founders);
  const saveFounders = useContentStore((state) => state.setFounders);
  const [draft, setDraft] = useState(() => cloneFounders(founders));
  const [error, setError] = useState('');
  const dirty = JSON.stringify(draft) !== JSON.stringify(founders);

  const updateFounder = (id: Founder['id'], updates: Partial<Founder>) => {
    setDraft((items) =>
      items.map((item) => item.id === id ? { ...item, ...updates } : item)
    );
  };

  const save = async () => {
    if (draft.some((founder) => !founder.name.trim() || !founder.role.trim())) {
      throw new Error('Each founder needs a name and role.');
    }
    await saveFounders(cloneFounders(draft));
  };

  const reset = async () => {
    setError('');
    const defaults = cloneFounders(DEFAULT_FOUNDERS);
    try {
      await saveFounders(defaults);
      setDraft(defaults);
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : 'Unable to restore founder defaults.');
    }
  };

  return (
    <div>
      <SectionHeader
        eyebrow="About Us"
        title="Meet the Founders"
        description="Edit the names, roles, bios, and portraits shown on the About page."
        action={
          <Link
            href="/about"
            target="_blank"
            className="inline-flex items-center gap-2 text-sm font-semibold text-dark-500 transition-colors hover:text-dark-900 dark:text-dark-400 dark:hover:text-white"
          >
            <Eye size={15} />
            Preview About page
          </Link>
        }
      />

      <div className="space-y-6">
        {draft.map((founder) => (
          <Card key={founder.id} className="p-6 sm:p-8">
            <h2 className="mb-6 font-display text-xl font-semibold text-dark-900 dark:text-white">
              {founder.name || 'Founder profile'}
            </h2>
            <div className="grid items-start gap-6 lg:grid-cols-2">
              <div className="grid gap-5">
                <Field label="Name" required>
                  <TextInput
                    value={founder.name}
                    onChange={(name) => updateFounder(founder.id, { name })}
                    required
                    placeholder="Founder name"
                  />
                </Field>
                <Field label="Role" required>
                  <TextInput
                    value={founder.role}
                    onChange={(role) => updateFounder(founder.id, { role })}
                    required
                    placeholder="Co-Founder"
                  />
                </Field>
                <Field label="Bio" hint="Optional. Leave blank to show only the name and role.">
                  <TextArea
                    value={founder.bio}
                    onChange={(bio) => updateFounder(founder.id, { bio })}
                    rows={4}
                    placeholder="Add a short introduction."
                  />
                </Field>
              </div>
              <ImageField
                label={`${founder.name || 'Founder'} portrait`}
                value={founder.photo}
                onChange={(photo) => updateFounder(founder.id, { photo })}
                hint="Optional. Upload a portrait or paste an image URL; initials show if no portrait is set."
                aspect="aspect-[4/3]"
              />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <SaveButton onSave={save} disabled={!dirty} />
        <Button variant="outline" onClick={reset}>Restore Defaults</Button>
        {dirty && <span className="text-xs text-dark-400 dark:text-dark-500">Unsaved changes</span>}
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-500">{error}</p>}
    </div>
  );
}
