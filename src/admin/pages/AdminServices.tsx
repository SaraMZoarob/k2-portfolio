'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, ArrowLeft, Layers } from 'lucide-react';
import { useContentStore, slugId } from '../../store/useContentStore';
import type { Service } from '../../data/services';
import {
  Card,
  SectionHeader,
  Field,
  TextInput,
  TextArea,
  StringListEditor,
  ImageField,
  Button,
  SaveButton,
  EmptyState,
  ViewSwap,
} from '../ui';

/* ─────────────────────────────────────────────────────────────────────
 *  SERVICES SECTION  (/admin/dashboard/services)
 *  Add / edit / delete services: title, description, about,
 *  what's included (features), tags, and thumbnail.
 * ─────────────────────────────────────────────────────────────────────
 */

const blankService = (): Service => ({
  id: slugId('service'),
  title: '',
  description: '',
  about: '',
  tags: [],
  features: [''],
  thumbnail: '',
});

interface Errors {
  title?: string;
  description?: string;
}

export default function AdminServices() {
  const { services, saveService, removeService } = useContentStore();
  const [editing, setEditing] = useState<Service | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [actionError, setActionError] = useState('');

  const startNew = () => {
    setEditing(blankService());
    setIsNew(true);
    setErrors({});
  };

  const startEdit = (service: Service) => {
    setEditing({ ...service, tags: [...service.tags], features: [...service.features] });
    setIsNew(false);
    setErrors({});
  };

  const cancel = () => {
    setEditing(null);
    setErrors({});
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (!editing?.title.trim()) next.title = 'Title is required.';
    if (!editing?.description.trim()) next.description = 'Description is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (!editing || !validate()) return;
    await saveService({
      ...editing,
      title: editing.title.trim(),
      description: editing.description.trim(),
      about: editing.about.trim(),
      tags: editing.tags.map((t) => t.trim()).filter(Boolean),
      features: editing.features.map((f) => f.trim()).filter(Boolean),
      thumbnail: editing.thumbnail.trim(),
    });
    cancel();
  };

  const confirmDelete = async (id: string) => {
    if (deleteId === id) {
      setActionError('');
      try {
        await removeService(id);
        setDeleteId(null);
      } catch (error) {
        setActionError(
          error instanceof Error ? error.message : 'Unable to delete the service.'
        );
      }
    } else {
      setDeleteId(id);
      window.setTimeout(() => setDeleteId(null), 3000);
    }
  };

  const listView = (
    <>
      {services.length === 0 ? (
        <EmptyState
          title="No services yet"
          hint="Add your first service to show it on the Services page."
          action={
            <Button onClick={startNew} icon={<Plus size={16} />}>
              Add Service
            </Button>
          }
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
            >
              <Card className="overflow-hidden h-full flex flex-col">
                {/* Thumbnail */}
                <div className="aspect-[16/9] bg-gray-100 dark:bg-dark-800 relative">
                  {service.thumbnail ? (
                    <img
                      src={service.thumbnail}
                      alt={service.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.opacity = '0.15';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Layers size={22} className="text-dark-300 dark:text-dark-600" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-dark-900/80 text-white text-[10px] font-semibold tracking-wider">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {service.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display font-semibold text-dark-900 dark:text-white mb-1">
                    {service.title || 'Untitled service'}
                  </h3>
                  <p className="text-sm text-dark-500 dark:text-dark-400 leading-relaxed line-clamp-2 flex-1">
                    {service.description || 'No description yet.'}
                  </p>
                  <p className="text-[11px] text-dark-400 dark:text-dark-500 mt-3">
                    {service.features.filter(Boolean).length} included item
                    {service.features.filter(Boolean).length === 1 ? '' : 's'}
                  </p>

                  <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-dark-800">
                    <Button
                      variant="outline"
                      className="flex-1 !py-2 text-xs"
                      icon={<Pencil size={13} />}
                      onClick={() => startEdit(service)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      className="!py-2 text-xs min-w-[92px]"
                      icon={<Trash2 size={13} />}
                      onClick={() => void confirmDelete(service.id)}
                    >
                      {deleteId === service.id ? 'Confirm?' : 'Delete'}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </>
  );

  const editorView = editing && (
    <Card className="p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="block text-xs font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-[0.18em] mb-1.5">
            {isNew ? 'New Service' : 'Edit Service'}
          </span>
          <h2 className="font-display font-bold text-xl text-dark-900 dark:text-white">
            {editing.title || 'Untitled service'}
          </h2>
        </div>
        <Button variant="ghost" icon={<ArrowLeft size={15} />} onClick={cancel}>
          Back
        </Button>
      </div>

      <div className="space-y-5">
        <Field label="Title" required error={errors.title}>
          <TextInput
            value={editing.title}
            onChange={(v) => setEditing({ ...editing, title: v })}
            placeholder="e.g. Podcast Reels"
            error={!!errors.title}
          />
        </Field>

        <Field
          label="Description"
          required
          error={errors.description}
          hint="Short copy shown on the collapsed accordion row."
        >
          <TextArea
            value={editing.description}
            onChange={(v) => setEditing({ ...editing, description: v })}
            rows={3}
            placeholder="One sentence that sells the service…"
            error={!!errors.description}
          />
        </Field>

        <Field
          label="About"
          hint={'Expanded "About This Service" paragraph on the Services page.'}
        >
          <TextArea
            value={editing.about}
            onChange={(v) => setEditing({ ...editing, about: v })}
            rows={3}
            placeholder="Longer paragraph describing how you deliver this service…"
          />
        </Field>

        <StringListEditor
          label="What's Included"
          items={editing.features}
          onChange={(features) => setEditing({ ...editing, features })}
          addLabel="Add Item"
          placeholder="e.g. Multi-episode production"
          hint="Checklist items shown in the expanded panel."
        />

        <StringListEditor
          label="Tags"
          items={editing.tags}
          onChange={(tags) => setEditing({ ...editing, tags })}
          addLabel="Add Tag"
          placeholder="e.g. Podcast"
          hint="Pills shown under the description."
        />

        <ImageField
          label="Thumbnail"
          value={editing.thumbnail}
          onChange={(thumbnail) => setEditing({ ...editing, thumbnail })}
          hint="Rounded image on the collapsed row and the expanded media panel."
          aspect="aspect-video"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-gray-100 dark:border-dark-800">
        <SaveButton
          onSave={submit}
          label={isNew ? 'Create Service' : 'Save Changes'}
          savedLabel={isNew ? 'Created' : 'Saved'}
        />
        <Button variant="outline" onClick={cancel}>
          Cancel
        </Button>
      </div>
    </Card>
  );

  return (
    <div>
      <SectionHeader
        eyebrow="Services"
        title="Manage Services"
        description="Add, edit, or remove the services shown in the Services page accordion."
        action={
          !editing && (
            <Button onClick={startNew} icon={<Plus size={16} />}>
              Add Service
            </Button>
          )
        }
      />

      {actionError && (
        <p role="alert" className="mb-5 text-sm text-red-500">
          {actionError}
        </p>
      )}

      <ViewSwap showEditor={!!editing} listView={listView} editorView={editorView} />
    </div>
  );
}
