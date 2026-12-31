import type { Room } from "@/schemas/room.schema";
import { Suspense } from "react";
import { useUser } from "reactfire";
import { Button } from "../ui/button";
import EmailFriend from "./email-friend";
import { cn } from "cn";

interface Props {
  room: Room;
  handleClickRoomId: (id: string) => void;
  selected?: boolean;
}

const RoomChat = ({ room, handleClickRoomId, selected }: Props) => {
  const { data: user } = useUser();

  const friendUID = room.participants.find((uid) => uid !== user?.uid) || "";

  return (
    <Button variant="ghost" onClick={() => handleClickRoomId(room.id)} className={cn("h-auto w-full justify-start gap-3 rounded-xl px-3 py-3 text-left", selected && "bg-muted")} aria-current={selected ? "page" : undefined}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-medium text-primary" aria-hidden="true">?
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">
          <Suspense fallback="Cargando…"><EmailFriend friendUID={friendUID} /></Suspense>
        </span>
        <span className="block truncate text-xs font-normal text-muted-foreground">
          {room.lastMessage?.text || "Inicia la conversación"}
        </span>
      </span>
      <span className="size-2 rounded-full bg-emerald-500" aria-label="Conversación disponible" />
    </Button>
  );
};
export default RoomChat;
