import { useTaskActions } from "@/hooks/use-task-actions";
import { cn } from "@/lib/utils";
import type { Task } from "@/schemas/task.schema";
import { useTransition } from "react";
import { Check, Circle, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Button } from "../ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card";

interface Props {
  task: Task;
}

const ItemTask = ({ task }: Props) => {
  const { deleteTask, toggleTaskCompleted } = useTaskActions();
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      try {
        await deleteTask(task.id);
      } catch (error) {
        console.error("Error deleting task:", error);
        toast.add({ title: "Failed to delete task" });
      }
    });
  };

  const handleToggleCompleted = async () => {
    startTransition(async () => {
      try {
        await toggleTaskCompleted(task.id);
      } catch (error) {
        console.error("Error toggling task completion:", error);
        toast.add({ title: "Failed to toggle task completion" });
      }
    });
  };

  return (
    <Card>
      <CardHeader className="gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <CardTitle
          className={cn(
            "text-base font-semibold",
            task.completed && "line-through text-muted-foreground"
          )}
        >
          {task.title}
        </CardTitle>
        <CardAction className="flex gap-2 sm:static sm:col-auto sm:row-auto sm:justify-self-end">
          <Button
            variant="outline"
            onClick={handleToggleCompleted}
            disabled={isPending}
          >
            {task.completed ? <><Circle aria-hidden="true" /> Reabrir</> : <><Check aria-hidden="true" /> Completar</>}
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isPending}
          >
            <Trash2 aria-hidden="true" /> Eliminar
          </Button>
        </CardAction>
      </CardHeader>
      {task.description && <CardContent className="-mt-3 text-sm text-muted-foreground">{task.description}</CardContent>}
    </Card>
  );
};
export default ItemTask;
