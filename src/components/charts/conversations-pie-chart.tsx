"use client"

import * as React from "react"
import { Pie, PieChart, ResponsiveContainer, Cell } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const chartData = [
  { status: "ganada", count: 275, fill: "hsl(var(--chart-2))" },
  { status: "perdida", count: 120, fill: "hsl(var(--destructive))" },
  { status: "activa", count: 287, fill: "hsl(var(--chart-1))" },
]

const chartConfig = {
  count: {
    label: "Conversaciones",
  },
  ganada: {
    label: "Ganadas",
    color: "hsl(var(--chart-2))",
  },
  perdida: {
    label: "Perdidas",
    color: "hsl(var(--destructive))",
  },
  activa: {
    label: "Activas",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function ConversationsPieChart() {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="items-center pb-0">
        <CardTitle className="font-headline">Estado de Conversaciones</CardTitle>
        <CardDescription>Enero - Junio 2024</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <ResponsiveContainer>
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie data={chartData} dataKey="count" nameKey="status" innerRadius={60} strokeWidth={5}>
                 {chartData.map((entry) => (
                    <Cell key={`cell-${entry.status}`} fill={entry.fill} />
                  ))}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="status" />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
