import {
  Activity,
  DollarSign,
  MessageSquare,
  Users,
} from 'lucide-react';
import { StatCard } from '@/components/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SalesChart } from '@/components/charts/sales-chart';
import { ConversationsPieChart } from '@/components/charts/conversations-pie-chart';
import { PageTitle } from '@/components/page-title';

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <PageTitle title="Dashboard" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Ventas Totales"
          value="$45,231.89"
          icon={DollarSign}
          description="+20.1% desde el mes pasado"
        />
        <StatCard
          title="Conversaciones Activas"
          value="+235"
          icon={MessageSquare}
          description="+180.1% desde el mes pasado"
        />
        <StatCard
          title="Ventas Ganadas"
          value="+12,234"
          icon={Users}
          description="+19% desde el mes pasado"
        />
        <StatCard
          title="Tasa de Cierre"
          value="24.5%"
          icon={Activity}
          description="+4.2% desde el mes pasado"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Rendimiento General</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <SalesChart />
          </CardContent>
        </Card>
        <div className="lg:col-span-3">
            <ConversationsPieChart />
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Resumen Ejecutivo</CardTitle>
        </CardHeader>
        <CardContent>
           <p className="text-muted-foreground">
            Un resumen de las ventas y el rendimiento recientes. El equipo ha superado los objetivos este trimestre, con un aumento notable en la tasa de cierre. Las iniciativas de capacitación sobre el nuevo manual de ventas muestran resultados positivos. Sin embargo, se ha detectado un aumento en las conversaciones de alto riesgo en el segmento de viajes de lujo, lo que requiere atención.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
