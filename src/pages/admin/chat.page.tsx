import MessagesChat from "@/components/chat/messages-chat"
import { Suspense, useState } from "react"
import FormSearchFriend from "@/components/chat/form-search-friend";
import ListRoomChat from "@/components/chat/list-room-chat";


const ChatPage = () => {
  const [roomId, setRoomId] = useState("");

  const handleSelectedRoomId = (roomId: string) => {
    setRoomId(roomId);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      <section className="space-y-2">
        {/* Mostrar las rooms */}
        <Suspense fallback={<div>Cargando rooms...</div>}>
          <FormSearchFriend handleClickRoomId={handleSelectedRoomId} />
          <ListRoomChat handleClickRoomId={handleSelectedRoomId} />
        </Suspense>
      </section>
      <section>
        {/* Mostrar los mensajes */}
        {roomId ? (
          <Suspense fallback={<div>Cargando mensajes...</div>}>
            <MessagesChat roomId={roomId} />
          </Suspense>
        ) : (
          <div>Selecciona una sala para chatear</div>
        )}
      </section>
    </div>
  );
}

export default ChatPage
