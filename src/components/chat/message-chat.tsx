import { cn } from "cn";
import type { Message } from "@/schemas/room.schema"
import { Suspense } from "react";
import { useUser } from "reactfire";
import EmailFriend from "./email-friend";

interface Props {
  message: Message
}

const MessageChat = ({ message }: Props) => {


    const { data: user } = useUser();
    const isFriend = user?.uid !== message.senderId;

    return (
        <div
        className={cn(
            "max-w-37.5 p-2",
            isFriend ? "bg-pink-100" : "bg-green-100 ml-auto"
        )}
        >
        <p>{message.text}</p>
        <p className="truncate text-xs">
            {isFriend ? (
            <Suspense fallback="cargando email...">
                <EmailFriend friendUID={message.senderId} />
            </Suspense>
            ) : (
            user.email
            )}
        </p>
        </div>
    );
}

export default MessageChat