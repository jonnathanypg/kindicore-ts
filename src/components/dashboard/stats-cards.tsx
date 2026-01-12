"use client";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
import { statsCardsAdmin, statsCardsBahia, statsCardsGuasmo } from "@/lib/data"
import { useRole } from "@/hooks/use-role";
  
export function StatsCards() {
    const { role, center } = useRole();

    const getStats = () => {
        if (role === 'admin') {
            return statsCardsAdmin;
        }
        if (center === 'Centro Bahía') {
            return statsCardsBahia;
        }
        if (center === 'Centro Guasmo') {
            return statsCardsGuasmo;
        }
        return [];
    }

    const stats = getStats();

    return (
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {stats.map((card) => (
            <Card key={card.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        {card.title}
                    </CardTitle>
                    <card.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{card.value}</div>
                    <p className="text-xs text-muted-foreground">
                        {card.change}
                    </p>
                </CardContent>
            </Card>
        ))}
      </div>
    )
}
