'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ShieldAlert, Sparkles } from 'lucide-react';
import { detectRiskRoute, DetectRiskRouteOutput } from '@/ai/flows/risk-route-detection';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  conversationText: z.string().min(50, "La conversación debe tener al menos 50 caracteres."),
  salesManual: z.string().min(50, "El manual de ventas debe tener al menos 50 caracteres."),
});

type FormValues = z.infer<typeof formSchema>;

const defaultConversation = `
Cliente: Hola, vi un paquete a Cancún por $800, ¿sigue disponible?
Asesor: ¡Hola! Sí, claro. Pero por ser tú, te lo dejo en $750 si pagas hoy mismo. Además, te incluyo un tour a Chichén Itzá gratis, aunque normalmente cuesta $100.
Cliente: ¡Suena genial! ¿Cómo pago?
`;

export function RiskDetectionForm({ salesManualSample }: { salesManualSample: string }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectRiskRouteOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      conversationText: defaultConversation.trim(),
      salesManual: salesManualSample,
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const aiResult = await detectRiskRoute(values);
      setResult(aiResult);
    } catch (e) {
      setError('Ocurrió un error al contactar la IA. Por favor, inténtalo de nuevo.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <Sparkles className="text-accent" />
            Detector de Riesgo con IA
        </CardTitle>
        <CardDescription>
          Analiza una conversación para identificar posibles riesgos comerciales.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="conversationText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Texto de la Conversación</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Pega aquí el texto de la conversación..."
                      className="min-h-[150px] font-mono text-xs"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="salesManual"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Manual de Ventas (Referencia)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Pega aquí las reglas relevantes del manual..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analizando...
                </>
              ) : (
                'Detectar Riesgo'
              )}
            </Button>
          </form>
        </Form>

        {error && <p className="mt-4 text-destructive">{error}</p>}

        {result && (
          <div className="mt-8 space-y-6">
            <Separator />
            <h3 className="text-2xl font-bold font-headline">Resultados del Análisis</h3>
            
            <Alert variant={result.isHighRisk ? "destructive" : "default"}>
                <ShieldAlert className="h-4 w-4" />
                <AlertTitle className="font-bold">
                    {result.isHighRisk ? "Conversación de Alto Riesgo Detectada" : "Conversación de Bajo Riesgo"}
                </AlertTitle>
                <AlertDescription>
                    La IA ha determinado el nivel de riesgo de esta conversación.
                </AlertDescription>
            </Alert>
            
            {result.isHighRisk && (
              <>
                <div>
                  <h4 className="text-lg font-semibold">Motivos del Riesgo</h4>
                  <ul className="list-disc list-inside mt-2 space-y-1 rounded-md bg-muted p-4 text-sm">
                    {result.riskReasons.map((reason, i) => <li key={i}>{reason}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Acciones Sugeridas</h4>
                   <ul className="list-disc list-inside mt-2 space-y-1 rounded-md bg-muted p-4 text-sm">
                    {result.suggestedActions.map((action, i) => <li key={i}>{action}</li>)}
                  </ul>
                </div>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
