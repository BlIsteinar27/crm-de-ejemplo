"use client"
import { PageTitle } from '@/components/page-title';
import { advisors, conversations } from '@/lib/data';
import type { Conversation, Message } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Bot, CheckCircle, Send, ShieldAlert, Smile } from 'lucide-react';

const selectedConversation = conversations.find(c => c.id === 'conv-1');

const statusConfig: Record<Conversation['status'], { label: string; className: string; }> = {
    activa: { label: 'Activa', className: 'bg-blue-500' },
    ganada: { label: 'Ganada', className: 'bg-green-500' },
    perdida: { label: 'Perdida', className: 'bg-red-500' },
};

function ChatBubble({ message }: { message: Message }) {
    const isAdvisor = message.sender === 'advisor';
    return (
        <div className={cn("flex items-end gap-2", isAdvisor ? "justify-start" : "justify-end")}>
            <div className={cn("max-w-xs lg:max-w-md rounded-lg p-3", 
                isAdvisor ? "bg-muted rounded-bl-none" : "bg-primary text-primary-foreground rounded-br-none"
            )}>
                <p className="text-sm">{message.text}</p>
                <p className="text-xs mt-1 text-right opacity-70">{message.timestamp}</p>
            </div>
        </div>
    )
}

export default function ConversationsPage() {
  const activeAdvisor = advisors.find(a => a.id === selectedConversation?.advisorId);

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col">
      <PageTitle title="Conversaciones" />
      <div className="mt-4 grid flex-1 grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-4 overflow-hidden">
        {/* Advisor List */}
        <Card className="md:col-span-1 lg:col-span-1 xl:col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-lg">Asesores</CardTitle>
          </CardHeader>
          <ScrollArea className="flex-1">
            <CardContent className="space-y-4">
              {advisors.map(advisor => (
                <div key={advisor.id} className={cn("flex items-center gap-3 p-2 rounded-lg cursor-pointer", advisor.id === activeAdvisor?.id ? "bg-primary/10" : "hover:bg-muted")}>
                    <Avatar className="h-10 w-10 border">
                        <AvatarImage src={advisor.avatarUrl} alt={advisor.name} data-ai-hint="person face" />
                        <AvatarFallback>{advisor.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">{advisor.name}</p>
                        <p className="text-xs text-muted-foreground">{conversations.filter(c => c.advisorId === advisor.id).length} conversaciones</p>
                    </div>
                </div>
              ))}
            </CardContent>
          </ScrollArea>
        </Card>
        
        {/* Conversation View */}
        <Card className="md:col-span-3 lg:col-span-3 xl:col-span-2 flex flex-col">
          {selectedConversation && activeAdvisor ? (
            <>
            <CardHeader className="flex flex-row items-center gap-4 border-b">
                <Avatar className="h-12 w-12 border">
                    <AvatarImage src={selectedConversation.client.avatarUrl} alt={selectedConversation.client.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{selectedConversation.client.name.substring(0,2)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="font-headline text-lg">{selectedConversation.client.name}</CardTitle>
                    <div className="flex items-center gap-2">
                         <div className={cn("w-2 h-2 rounded-full", statusConfig[selectedConversation.status].className)}></div>
                         <span className="text-sm text-muted-foreground">{statusConfig[selectedConversation.status].label}</span>
                    </div>
                </div>
            </CardHeader>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {selectedConversation.messages.map(msg => <ChatBubble key={msg.id} message={msg} />)}
              </div>
            </ScrollArea>
            <CardContent className="p-4 border-t">
                 <div className="relative">
                    <input placeholder="Escribe un mensaje..." className="w-full rounded-full border bg-muted px-4 py-2 pr-12 focus:outline-none focus:ring-2 focus:ring-ring" />
                    <Button size="icon" variant="ghost" className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full">
                        <Send className="h-4 w-4" />
                    </Button>
                 </div>
            </CardContent>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
                <p>Selecciona una conversación</p>
            </div>
          )}
        </Card>

        {/* AI Analysis Panel */}
        <Card className="hidden lg:col-span-1 xl:col-span-1 lg:flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline text-lg flex items-center gap-2"><Bot className="text-accent"/> Análisis IA</CardTitle>
                <CardDescription>Cumplimiento y calidad de la venta.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                        <p className="font-semibold">Proceso de Venta</p>
                        <p className="text-xs text-muted-foreground">Siguió los 4 pasos.</p>
                    </div>
                </div>
                 <div className="flex items-center gap-3">
                    <ShieldAlert className="h-5 w-5 text-yellow-500" />
                    <div>
                        <p className="font-semibold">Tono de Voz</p>
                        <p className="text-xs text-muted-foreground">Ligeramente informal.</p>
                    </div>
                </div>
                 <div className="flex items-center gap-3">
                    <Smile className="h-5 w-5 text-green-500" />
                    <div>
                        <p className="font-semibold">Sentimiento del Cliente</p>
                        <p className="text-xs text-muted-foreground">Positivo</p>
                    </div>
                </div>
                <Separator />
                <h4 className="font-semibold">Sugerencia de IA</h4>
                <p className="text-xs bg-muted p-2 rounded-md">"Buen trabajo al cerrar la venta. Para la próxima, intenta mantener un tono un poco más formal al presentar la cotización inicial."</p>
            </CardContent>
        </Card>

      </div>
    </div>
  );
}
