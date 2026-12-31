import { useMessageActions } from "@/hooks/use-message-actions";
import FormChat from "@/components/chat/form-chat";
import MessageChat from "./message-chat";

interface Props {
  roomId: string;
}

const MessagesChat = ({ roomId }: Props) => {
  const { messages, sendMessage } = useMessageActions(roomId);

  return (
    <div className="space-y-2">
      <FormChat sendMessage={sendMessage} />
      {/*<pre>{JSON.stringify(messages, null, 2)}</pre>*/}
      {messages.map((message) => (
        <MessageChat
          key={message.id}
          message={message}
        />
      ))}
    </div>
  );
};
export default MessagesChat;