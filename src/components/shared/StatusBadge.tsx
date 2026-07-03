import { Badge } from "@/components/ui/badge";
import { getStatusBadgeVariant } from "@/lib/utils";

type StatusBadgeProps = {
  status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge variant={getStatusBadgeVariant(status)}>{status}</Badge>;
}
