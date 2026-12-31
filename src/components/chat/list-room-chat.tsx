import { useRoomActions } from "@/hooks/use-room-actions"
import RoomChat from "./room-chat";

interface Props {
  handleClickRoomId: (roomId: string) => void;
  selectedRoomId?: string;
}

const ListRoomChat = ({ handleClickRoomId, selectedRoomId }: Props) => {

    const { rooms } = useRoomActions();


  return (
    <div className="space-y-1 py-2">
      {rooms.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted-foreground">Aún no tienes conversaciones.</p>}
      {rooms.map((room) => (
        <RoomChat
          key={room.id}
          room={room}
          handleClickRoomId={handleClickRoomId}
          selected={room.id === selectedRoomId}
        />
      ))}
      {/* <pre>{JSON.stringify(rooms, null, 2)}</pre> */}
    </div>
  );
}

export default ListRoomChat
