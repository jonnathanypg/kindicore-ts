
"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ChildRecordForm, formSchema, type ChildRecordFormValues } from './child-record-form';
import type { ChildRecord } from '@/lib/data';

interface CreateEditChildDialogProps {
  children: React.ReactNode;
  onSave: (data: ChildRecord) => void;
  recordToEdit?: ChildRecord | null;
}

const defaultValues: ChildRecordFormValues = {
  id: '',
  name: '',
  age: '',
  center: 'Centro Bahía',
  status: 'Activo',
  lastCheck: '',
};

export function CreateEditChildDialog({ children, onSave, recordToEdit }: CreateEditChildDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isEditing = !!recordToEdit;

  const form = useForm<ChildRecordFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: recordToEdit ? recordToEdit : defaultValues,
  });

  useEffect(() => {
    if (isOpen) {
      form.reset(recordToEdit ? recordToEdit : defaultValues);
    }
  }, [isOpen, recordToEdit, form]);

  const handleSave = (values: ChildRecordFormValues) => {
    onSave(values);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-lg">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Editar Ficha' : 'Registrar Nuevo Niño/a'}</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Modifique los datos del registro.' : 'Complete los datos para el nuevo registro.'}
          </DialogDescription>
        </DialogHeader>
        <ChildRecordForm 
            form={form} 
            onSubmit={handleSave}
            onCancel={() => setIsOpen(false)}
            isEditing={isEditing}
        />
      </DialogContent>
    </Dialog>
  );
}
