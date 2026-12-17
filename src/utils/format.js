import { TZDate } from "@date-fns/tz";
import { format } from "date-fns/fp";

export function formatRupiah(num) {
  return `Rp.${num.toLocaleString("id-ID")}`;
}

export function dateTimeFormat(str) {
  if (!str) {return "-";}
  const date = new TZDate(str, "Asia/Jakarta");
  if (Number.isNaN(date.getTime())) {return "-";}
  return format("EEEE, dd MMMM yyyy HH:mm")(date);
}

