import type { ParticipantTotals } from "@/lib/queries";
import { formatMoney } from "@/lib/format";
import { EmptyState, Table, Td } from "./ui";

/** Tabla: cuánto cobró y cuánto tiene pendiente cada participante, por moneda. */
export function ParticipantTotalsList({ rows }: { rows: ParticipantTotals[] }) {
  if (!rows.length) return <EmptyState title="Todavía no hay pagos repartidos" />;
  return (
    <Table head={["Participante", "Moneda", "Cobrado", "Pendiente"]}>
      {rows.map((r) => (
        <tr key={`${r.userId}-${r.currency}`}>
          <Td className="font-medium text-zinc-100">{r.userName}</Td>
          <Td className="text-zinc-500">{r.currency}</Td>
          <Td className="tabular-nums text-emerald-300">{formatMoney(r.cobrado, r.currency)}</Td>
          <Td className="tabular-nums text-amber-300">{r.pendiente ? formatMoney(r.pendiente, r.currency) : <span className="text-zinc-600">—</span>}</Td>
        </tr>
      ))}
    </Table>
  );
}
