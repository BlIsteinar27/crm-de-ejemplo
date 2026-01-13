'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  MessageSquare,
  TrendingUp,
  BookOpen,
  AlertTriangle,
  BarChart3,
  Ban,
  BrainCircuit,
  Settings,
  Plane,
} from 'lucide-react';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/conversations', label: 'Conversaciones', icon: MessageSquare },
  { href: '/performance', label: 'Desempeño', icon: TrendingUp },
  { href: '/manual', label: 'Manual de Ventas', icon: BookOpen },
  { href: '/risk-routes', label: 'Rutas de Riesgo', icon: AlertTriangle },
  { href: '/reports', label: 'Reportes', icon: BarChart3 },
  { href: '/cancellations', label: 'Anulables', icon: Ban },
  { href: '/ai-insights', label: 'Inteligencia Artificial', icon: BrainCircuit },
];

const bottomMenuItems = [
    { href: '/settings', label: 'Configuración', icon: Settings },
]

export function MainSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="group-data-[collapsible=icon]:justify-center">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
             <Plane className="h-6 w-6" />
          </div>
          <span className="inline-block text-xl font-bold font-headline group-data-[collapsible=icon]:hidden">TravelWise</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label, side: 'right' }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
         <SidebarMenu>
          {bottomMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label, side: 'right' }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
          </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
