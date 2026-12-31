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
            "max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm sm:max-w-[75%]",
            isFriend ? "self-start rounded-bl-md bg-card ring-1 ring-foreground/10" : "ml-auto self-end rounded-br-md bg-primary text-primary-foreground"
        )}
        >
        <p>{message.text}</p>
        <p className={cn("mt-1 truncate text-xs", isFriend ? "text-muted-foreground" : "text-primary-foreground/70")}>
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
