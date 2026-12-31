import { useTaskActions } from "@/hooks/use-task-actions";
import ItemTask from "./item.task";
import { Check } from "lucide-react";
//import ItemTask from "./item.task";

const ListTask = () => {
  const { tasks } = useTaskActions();

  return (
    <div>
      {tasks.length === 0 ? <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed px-5 py-10 text-center"><div className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground"><Check aria-hidden="true" className="size-5" /></div><p className="font-medium">Tu lista está despejada</p><p className="max-w-xs text-sm text-muted-foreground">Cuando agregues una tarea, aparecerá aquí.</p></div> : <div className="space-y-3">
        {tasks.map((task) => (
          <ItemTask
            key={task.id}
            task={task}
          />
        ))}
      </div>}
    </div>
  );
};
export default ListTask;
