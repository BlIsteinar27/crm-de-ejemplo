"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

const data = [
  { name: "Ene", total: 4250 },
  { name: "Feb", total: 3100 },
  { name: "Mar", total: 5200 },
  { name: "Abr", total: 4800 },
  { name: "May", total: 6100 },
  { name: "Jun", total: 5500 },
  { name: "Jul", total: 6800 },
  { name: "Ago", total: 6500 },
  { name: "Sep", total: 5900 },
  { name: "Oct", total: 7200 },
  { name: "Nov", total: 7500 },
  { name: "Dic", total: 8100 },
]

export function SalesChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${Number(value) / 1000}K`}
        />
        <Tooltip
            contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
            }}
            cursor={{ fill: 'hsl(var(--muted))' }}
        />
        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
