import { memo } from "react";
import { Handle, Position, NodeProps, Node, useReactFlow } from "@xyflow/react";
import { X, Check, Loader2, AlertCircle } from "lucide-react";
import { NodeData } from "@/types/workflow";
import { NodeIcon } from "./node-icons";

export const WorkflowNode = memo(({ id, data, selected }: NodeProps<Node<NodeData>>) => {
  const { setNodes, setEdges } = useReactFlow();

  const onDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNodes((nodes) => nodes.filter((n) => n.id !== id));
    setEdges((edges) => edges.filter((edge) => edge.source !== id && edge.target !== id));
  };

  // Dynamically resolve icon and color for database nodes
  let displayIcon = data.icon;
  let displayColor = data.color;
  
  if (id.startsWith("database")) {
    const dbType = data.config?.db_type || "postgres";
    displayIcon = dbType;
    if (dbType === "postgres") {
      displayColor = "#3b82f6"; // Postgres Blue
    } else if (dbType === "mysql") {
      displayColor = "#00758f"; // MySQL Teal
    } else if (dbType === "mongodb") {
      displayColor = "#47A248"; // MongoDB Green
    }
  }

  return (
    <div
      className={`
        group relative flex flex-col items-center
        rounded-lg border bg-slate-900
        transition-colors duration-150
        ${
          data.status === "running"
            ? "border-blue-400 shadow-md shadow-blue-950/30"
            : data.status === "success"
            ? "border-emerald-500/80"
            : data.status === "failed"
            ? "border-rose-500/80"
            : selected
            ? "border-blue-500"
            : "border-slate-700 hover:border-slate-500"
        }
      `}
      style={{
        boxShadow: data.status === "running"
          ? "var(--nr-shadow-md)"
          : "var(--nr-shadow-sm)",
      }}
    >
      {/* Status Badge */}
      {data.status === "running" && (
        <div role="status" aria-label="Node running" className="absolute -top-2 -left-2 z-10 flex h-5 w-5 items-center justify-center rounded-full border border-blue-400 bg-blue-600 text-white">
          <Loader2 aria-hidden="true" className="h-3 w-3 animate-spin" />
        </div>
      )}
      {data.status === "success" && (
        <div role="status" aria-label="Node completed" className="absolute -top-2 -left-2 z-10 flex h-5 w-5 items-center justify-center rounded-full border border-emerald-400 bg-emerald-600 text-white">
          <Check aria-hidden="true" className="h-3 w-3" />
        </div>
      )}
      {data.status === "failed" && (
        <div role="status" aria-label="Node failed" className="absolute -top-2 -left-2 z-10 flex h-5 w-5 items-center justify-center rounded-full border border-rose-400 bg-rose-600 text-white">
          <AlertCircle aria-hidden="true" className="h-3 w-3" />
        </div>
      )}

      {selected && (
        <button
          onClick={onDelete}
          aria-label={`Delete ${data.label} node`}
          className="absolute -top-2 -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-slate-600 bg-slate-800 text-slate-300 transition-colors hover:border-rose-500 hover:bg-rose-600 hover:text-white focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
        >
          <X aria-hidden="true" className="h-3 w-3" />
        </button>
      )}
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !rounded-full !border-2 !border-slate-600 !bg-slate-800 transition-colors group-hover:!border-slate-500"
      />
      <div className="flex flex-col items-center gap-2 px-5 py-4">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-md"
          style={{
            backgroundColor: `${displayColor}15`,
          }}
        >
          <NodeIcon icon={displayIcon} color={displayColor} className="h-6 w-6" />
        </div>
        <span className="max-w-[120px] truncate text-center text-xs font-medium text-slate-200">
          {data.label}
        </span>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !rounded-full !border-2 !border-slate-600 !bg-slate-800 transition-colors group-hover:!border-slate-500"
      />
    </div>
  );
});

WorkflowNode.displayName = "WorkflowNode";
