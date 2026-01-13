import { PageTitle } from '@/components/page-title';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ManualEnhancementForm } from './enhancement-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const manualContent = `
Paso 1: Calificación del Lead
- Identificar el origen del lead (web, referido, etc.).
- Realizar primer contacto en menos de 5 minutos.
- Hacer preguntas clave para entender presupuesto, destino deseado y fechas.

Paso 2: Presentación de la Propuesta
- Enviar 2-3 opciones personalizadas basadas en la calificación.
- Incluir itinerarios detallados, precios claros y fotos de alta calidad.
- Resaltar los beneficios únicos de nuestra agencia.

Paso 3: Seguimiento
- Realizar seguimiento a las 24 horas si no hay respuesta.
- Utilizar una combinación de WhatsApp y llamadas.
- Abordar objeciones comunes como el precio o la disponibilidad.

Paso 4: Cierre
- Confirmar todos los detalles del viaje.
- Enviar enlace de pago seguro.
- Felicitar al cliente por su próxima aventura.

Buenas Prácticas:
- Siempre usar un tono amigable y profesional.
- Personalizar cada interacción.
- Nunca presionar al cliente para que tome una decisión apresurada.
`;

export default function ManualPage() {
  return (
    <div className="space-y-8">
      <PageTitle title="Manual de Ventas" />
      <div className="grid gap-8 md:grid-cols-3">
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline">Proceso de Venta Estándar</CardTitle>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
                <AccordionItem value="item-1">
                    <AccordionTrigger>Paso 1: Calificación del Lead</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                    Identificar el origen del lead. Realizar primer contacto en menos de 5 minutos. Hacer preguntas clave para entender presupuesto, destino deseado y fechas.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger>Paso 2: Presentación de la Propuesta</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                    Enviar 2-3 opciones personalizadas. Incluir itinerarios detallados, precios claros y fotos de alta calidad.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger>Paso 3: Seguimiento</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                    Realizar seguimiento a las 24 horas si no hay respuesta. Abordar objeciones comunes.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                    <AccordionTrigger>Paso 4: Cierre</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                    Confirmar todos los detalles del viaje. Enviar enlace de pago seguro. Felicitar al cliente.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                    <AccordionTrigger>Buenas Prácticas</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                    Tono amigable y profesional. Personalizar cada interacción. No presionar al cliente.
                    </AccordionContent>
                </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
             <CardTitle className="font-headline">Historial de Cambios</CardTitle>
            </CardHeader>
            <CardContent>
             <ul className="space-y-4 text-sm text-muted-foreground">
                <li className='flex flex-col'>
                    <span className="font-semibold text-foreground">01/06/2024</span>
                    <span>Actualización del script de seguimiento.</span>
                </li>
                 <li className='flex flex-col'>
                    <span className="font-semibold text-foreground">15/05/2024</span>
                    <span>Añadido nuevo paquete a las propuestas.</span>
                </li>
                 <li className='flex flex-col'>
                    <span className="font-semibold text-foreground">02/04/2024</span>
                    <span>Modificación del tiempo de primer contacto.</span>
                </li>
             </ul>
             </CardContent>
        </Card>
      </div>
      <ManualEnhancementForm initialManualContent={manualContent.trim()} />
    </div>
  );
}
