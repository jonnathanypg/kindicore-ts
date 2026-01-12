"use client";

import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Bell, Check, Info, FileText, AlertTriangle } from "lucide-react";
import { notifications as initialNotifications } from "@/lib/data";
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

const typeIconMap = {
    "Alerta": <AlertTriangle className="h-5 w-5 text-destructive" />,
    "Reporte": <FileText className="h-5 w-5 text-blue-500" />,
    "Info": <Info className="h-5 w-5 text-primary" />,
    "Aviso": <Bell className="h-5 w-5 text-yellow-500" />,
};

const typeBadgeVariantMap: { [key: string]: "destructive" | "default" | "secondary" | "outline"} = {
    "Alerta": "destructive",
    "Reporte": "default",
    "Info": "secondary",
    "Aviso": "outline",
}

export function NotificationClient() {
    const [notifications, setNotifications] = useState(initialNotifications);

    const markAsRead = (id: number) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({...n, read: true})));
    }

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">
                    {unreadCount > 0 ? `Tiene ${unreadCount} notificaciones sin leer` : 'No hay notificaciones nuevas'}
                </h2>
                <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>Marcar todas como leídas</Button>
            </div>
            <Card>
                <CardContent className="p-0">
                    <div className="divide-y">
                        {notifications.map(notification => (
                            <div key={notification.id} className={cn("flex items-start gap-4 p-4 transition-colors", !notification.read && "bg-primary/5")}>
                                <div className="mt-1">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                                        {typeIconMap[notification.type as keyof typeof typeIconMap]}
                                    </span>
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium leading-none">{notification.title}</p>
                                        <div className='flex items-center gap-2'>
                                             <Badge variant={typeBadgeVariantMap[notification.type]}>{notification.type}</Badge>
                                             <p className="text-xs text-muted-foreground">{notification.time}</p>
                                        </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{notification.description}</p>
                                </div>
                                {!notification.read && (
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => markAsRead(notification.id)} aria-label="Marcar como leída">
                                        <Check className="h-4 w-4" />
                                    </Button>
                                )}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
