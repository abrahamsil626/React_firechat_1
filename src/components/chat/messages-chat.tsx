import { useMessageActions } from "@/hooks/use-message-actions";
import FormChat from "@/components/chat/form-chat";
import MessageChat from "./message-chat";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MessageCircle } from "lucide-react";

interface Props {
  roomId: string;
  onBack?: () => void;
}

const MessagesChat = ({ roomId, onBack }: Props) => {
  const { messages, sendMessage } = useMessageActions(roomId);

  return (
    <div className="flex min-h-[32rem] min-w-0 flex-1 flex-col">
      <CardHeader className="flex grid-cols-[auto_1fr] items-center gap-3 border-b">
        <Button type="button" variant="ghost" size="icon" className="md:hidden" onClick={onBack} aria-label="Volver a conversaciones"><ArrowLeft aria-hidden="true" /></Button>
        <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 font-medium text-primary" aria-hidden="true"><MessageCircle className="size-5" /></div>
        <div className="min-w-0"><CardTitle className="truncate">Conversación</CardTitle><p className="text-xs text-muted-foreground">Chat privado</p></div>
      </CardHeader>
      <CardContent className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto bg-muted/20 py-5">
        {messages.length === 0 ? <div className="m-auto max-w-xs text-center text-sm text-muted-foreground">Todavía no hay mensajes. Envía el primero para iniciar la conversación.</div> : messages.map((message) => <MessageChat key={message.id} message={message} />)}
      </CardContent>
      <div className="border-t p-3 sm:p-4"><FormChat sendMessage={sendMessage} /></div>
    </div>
  );
};

export default MessagesChat;
