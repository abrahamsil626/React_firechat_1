import MessagesChat from "@/components/chat/messages-chat"
import { Suspense, useState } from "react"
import FormSearchFriend from "@/components/chat/form-search-friend";
import ListRoomChat from "@/components/chat/list-room-chat";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle } from "lucide-react";


const ChatPage = () => {
  const [roomId, setRoomId] = useState("");

  const handleSelectedRoomId = (roomId: string) => {
    setRoomId(roomId);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-3 py-4 sm:px-6 lg:py-8">
      <div className="mb-5">
        <p className="text-sm font-medium text-muted-foreground">Mensajes</p>
        <h1 className="text-2xl font-semibold tracking-tight">Tu espacio de chat</h1>
      </div>
      <div className="grid min-h-[calc(100dvh-11rem)] grid-cols-1 gap-4 md:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.7fr)]">
        <Card className={`${roomId ? "hidden md:flex" : "flex"} min-h-0`}>
          <CardHeader className="border-b">
            <CardTitle>Conversaciones</CardTitle>
            <CardDescription>Busca a alguien o retoma un chat.</CardDescription>
            <Suspense fallback={<p className="text-sm text-muted-foreground">Cargando…</p>}>
              <FormSearchFriend handleClickRoomId={handleSelectedRoomId} />
            </Suspense>
          </CardHeader>
          <CardContent className="min-h-0 flex-1 overflow-y-auto">
            <Suspense fallback={<p className="py-4 text-sm text-muted-foreground">Cargando conversaciones…</p>}>
              <ListRoomChat handleClickRoomId={handleSelectedRoomId} selectedRoomId={roomId} />
            </Suspense>
          </CardContent>
        </Card>
        <Card className={`${roomId ? "flex" : "hidden md:flex"} min-h-[32rem] min-w-0`}>
          {roomId ? (
            <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">Cargando mensajes…</div>}>
              <MessagesChat roomId={roomId} onBack={() => setRoomId("")} />
            </Suspense>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground"><MessageCircle aria-hidden="true" className="size-6" /></div>
              <h2 className="font-medium">Selecciona una conversación</h2>
              <p className="mt-1 max-w-xs text-sm text-muted-foreground">Tus mensajes aparecerán aquí. Puedes empezar un chat buscando a un amigo.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default ChatPage
