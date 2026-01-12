"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { users } from "@/lib/data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { UserPlus, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuItem } from "../ui/dropdown-menu";
import { useRole } from "@/hooks/use-role";

export function SecurityClient() {
  const { role } = useRole();

  if (role !== 'admin') {
      return (
          <Card>
              <CardContent className="pt-6 text-center text-muted-foreground">
                  No tiene permisos para acceder a este módulo.
              </CardContent>
          </Card>
      )
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-end mb-4">
            <Button><UserPlus className="mr-2"/> Nuevo Usuario</Button>
        </div>
        <div className="border rounded-md overflow-hidden bg-card/50 border-border/20 backdrop-blur-lg">
          <Table>
            <TableHeader>
              <TableRow className="hidden md:table-row hover:bg-transparent">
                <TableHead>Nombre</TableHead>
                <TableHead>ID de Usuario</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Centro Asignado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <React.Fragment key={user.id}>
                    <TableRow className="md:hidden flex flex-col p-4 space-y-2 border-b border-border/10">
                        <TableCell>
                            <div className="font-medium text-base">{user.name}</div>
                            <div className="text-sm text-muted-foreground">{user.id}</div>
                        </TableCell>
                        <TableCell>
                            <span className="font-semibold md:hidden mr-2">Rol:</span>
                            <Badge variant={user.role === 'Administrador Master' ? 'default' : 'secondary'}>{user.role}</Badge>
                        </TableCell>
                        <TableCell><span className="font-semibold md:hidden mr-2">Centro:</span>{user.center}</TableCell>
                        <TableCell className="text-left md:text-right">
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="w-full md:w-auto mt-2 bg-background/50">
                                    <MoreHorizontal className="mr-2 h-4 w-4" />
                                    Acciones
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="bg-background/80 backdrop-blur-lg border-border/30">
                                    <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                                    <DropdownMenuItem>Editar Usuario</DropdownMenuItem>
                                    <DropdownMenuItem>Reasignar Centro</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    <TableRow className="hidden md:table-row hover:bg-white/5">
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.id}</TableCell>
                        <TableCell>
                            <Badge variant={user.role === 'Administrador Master' ? 'default' : 'secondary'}>{user.role}</Badge>
                        </TableCell>
                        <TableCell>{user.center}</TableCell>
                        <TableCell className="text-right">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-white/10">
                                    <span className="sr-only">Abrir menú</span>
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="bg-background/80 backdrop-blur-lg border-border/30">
                                    <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                                    <DropdownMenuItem>Editar Usuario</DropdownMenuItem>
                                    <DropdownMenuItem>Reasignar Centro</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}