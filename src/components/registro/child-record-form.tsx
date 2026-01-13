"use client";

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { type ChildRecord } from '@/lib/data';

const formSchema = z.object({
  id: z.string().min(1, 'La Cédula es requerida'),
  name: z.string().min(3, 'El nombre es requerido'),
  age: z.string().min(1, 'La edad es requerida'),
  center: z.string().min(1, 'El centro es requerido'),
  status: z.enum(['Activo', 'Inactivo']),
});

type ChildRecordFormValues = z.infer<typeof formSchema>;

interface ChildRecordFormProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (record: ChildRecord) => void;
  record: ChildRecord | null;
}

export function ChildRecordForm({ isOpen, onOpenChange, onSave, record }: ChildRecordFormProps) {
  const form = useForm<ChildRecordFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: '',
      name: '',
      age: '',
      center: 'Centro Bahía',
      status: 'Activo',
      ...record,
    },
  });

  useEffect(() => {
    if (record) {
      form.reset(record);
    } else {
      form.reset({
        id: `CI-${Math.floor(1000 + Math.random() * 9000)}`,
        name: '',
        age: '',
        center: 'Centro Bahía',
        status: 'Activo'
      });
    }
  }, [record, form, isOpen]);


  const onSubmit = (data: ChildRecordFormValues) => {
    onSave({
        ...data,
        lastCheck: new Date().toISOString().split('T')[0] // or keep existing
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-lg">
        <DialogHeader>
          <DialogTitle>{record ? 'Editar Ficha' : 'Registrar Nuevo Niño/a'}</DialogTitle>
          <DialogDescription>
            {record ? 'Modifique los datos del registro.' : 'Complete los datos para el nuevo registro.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cédula de Identidad</FormLabel>
                  <FormControl>
                    <Input placeholder="CI-1234" {...field} disabled={!!record} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre Completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Nombre del niño/a" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Edad</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: 3 años" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="center"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Centro</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione un centro" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Centro Bahía">Centro Bahía</SelectItem>
                      <SelectItem value="Centro Guasmo">Centro Guasmo</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estado</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione un estado" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Activo">Activo</SelectItem>
                      <SelectItem value="Inactivo">Inactivo</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
                <Button type="submit">Guardar Cambios</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
