"use client";

import { HARGA, NAMA_KIND, SL_PRESETS, rupiah } from "@/lib/menu";
import { fmtNum, lineQty, lineTotal, satePerPorsiFromHarga } from "@/lib/orders";
import type { Line, Ukuran } from "@/lib/types";
import { Field, IconClose, NumInput, Segmented, cx } from "./ui";

export function LineEditor({
  line,
  error,
  onChange,
  onRemove,
}: {
  line: Line;
  error?: string;
  onChange: (l: Line) => void;
  onRemove: () => void;
}) {
  const id = line.id;
  const byNominal = line.kind !== "SL" && line.nominal != null;

  return (
    <div className={cx("rounded-xl border bg-card p-3", error ? "border-ember" : "border-line")} data-testid={`line-${line.kind}`}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-ink text-xs font-bold text-paper">{line.kind}</span>
          <span className="font-semibold">{NAMA_KIND[line.kind]}</span>
        </div>
        <button type="button" onClick={onRemove} aria-label={`Hapus ${NAMA_KIND[line.kind]}`} className="grid size-11 place-items-center rounded-xl text-ink3 hover:bg-sunk hover:text-ink">
          <IconClose />
        </button>
      </div>

      {line.kind === "SL" ? (
        <SlFields line={line} onChange={onChange} />
      ) : (
        <div className="flex flex-col gap-3">
          <Segmented
            label="Pesan berdasarkan"
            value={byNominal ? "nominal" : "jumlah"}
            options={[
              { value: "jumlah", label: "Jumlah" },
              { value: "nominal", label: "Nominal (Rp)" },
            ]}
            onChange={(v) =>
              onChange(v === "nominal" ? { ...line, nominal: lineTotal(line) || 0 } : { ...line, nominal: undefined, qty: lineQty(line) })
            }
          />
          {byNominal ? (
            <Field label="Nominal pesanan" htmlFor={`nom-${id}`} hint={`Dibulatkan ke atas dari harga ${rupiah(HARGA[line.kind])} per ${line.kind === "L" ? "lontong" : "tusuk"}`}>
              <NumInput id={`nom-${id}`} value={line.nominal ?? 0} onChange={(n) => onChange({ ...line, nominal: n })} invalid={!!error} placeholder="mis. 400000" step={1000} />
            </Field>
          ) : (
            <Field label={line.kind === "L" ? "Jumlah lontong" : "Jumlah tusuk"} htmlFor={`qty-${id}`}>
              <NumInput id={`qty-${id}`} value={line.qty} onChange={(n) => onChange({ ...line, qty: n })} invalid={!!error} placeholder="0" />
            </Field>
          )}
          {!error && lineTotal(line) > 0 && (
            <p className="tabular text-sm text-ink2">
              {byNominal ? `≈ ${lineQty(line)} ${line.kind === "L" ? "lontong" : "tusuk"} · ` : ""}
              <b className="text-ink">{rupiah(lineTotal(line))}</b>
            </p>
          )}
        </div>
      )}
      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-ember-ink">
          {error}
        </p>
      )}
    </div>
  );
}

function SlFields({ line, onChange }: { line: Line; onChange: (l: Line) => void }) {
  const ukuran: Ukuran = line.ukuran ?? "besar";
  const presets = SL_PRESETS.filter((p) => p.ukuran === ukuran);
  const lontong = line.lontongPerPorsi ?? 1;
  const harga = line.hargaPorsi ?? 0;
  const sate = line.satePerPorsi ?? 0;
  const matchesPreset = presets.some((p) => p.harga === harga && p.sate === sate && p.lontong === lontong);

  const setUkuran = (u: Ukuran) => {
    const first = SL_PRESETS.find((p) => p.ukuran === u);
    onChange({ ...line, ukuran: u, hargaPorsi: first?.harga ?? harga, satePerPorsi: first?.sate ?? sate, lontongPerPorsi: first?.lontong ?? lontong });
  };

  return (
    <div className="flex flex-col gap-3">
      <Segmented
        label="Ukuran sate"
        value={ukuran}
        options={[
          { value: "besar", label: "Sate besar" },
          { value: "kecil", label: "Sate kecil" },
        ]}
        onChange={setUkuran}
      />
      <div>
        <p className="mb-1.5 text-[13px] font-medium text-ink2">Paket per porsi</p>
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => {
            const on = p.harga === harga && p.sate === sate && p.lontong === lontong;
            return (
              <button
                key={p.harga}
                type="button"
                aria-pressed={on}
                onClick={() => onChange({ ...line, ukuran, hargaPorsi: p.harga, satePerPorsi: p.sate, lontongPerPorsi: p.lontong })}
                className={cx(
                  "min-h-11 rounded-xl border px-3 text-left text-sm",
                  on ? "border-ember bg-ember-soft font-semibold text-ember-ink" : "border-line-strong bg-card text-ink hover:bg-sunk",
                )}
              >
                <span className="tabular block">{rupiah(p.harga)}</span>
                <span className="block text-xs font-normal opacity-80">
                  {p.sate} sate + {p.lontong} lontong
                </span>
              </button>
            );
          })}
          <span
            className={cx(
              "grid min-h-11 place-items-center rounded-xl border px-3 text-sm",
              !matchesPreset ? "border-ember bg-ember-soft font-semibold text-ember-ink" : "border-dashed border-line-strong text-ink3",
            )}
          >
            Custom
          </span>
        </div>
        <p className="mt-1 text-xs text-ink3">Untuk custom, isi harga per porsi di bawah. Jumlah sate dihitung otomatis (dibulatkan ke atas) dan boleh diubah.</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Jumlah porsi" htmlFor={`por-${line.id}`}>
          <NumInput id={`por-${line.id}`} value={line.qty} onChange={(n) => onChange({ ...line, qty: n })} placeholder="0" />
        </Field>
        <Field label="Harga per porsi" htmlFor={`hrg-${line.id}`}>
          <NumInput
            id={`hrg-${line.id}`}
            value={harga}
            step={500}
            placeholder="mis. 12000"
            onChange={(n) => onChange({ ...line, hargaPorsi: n, satePerPorsi: satePerPorsiFromHarga(ukuran, n, lontong) })}
          />
        </Field>
        <Field label="Sate per porsi" htmlFor={`sat-${line.id}`}>
          <NumInput id={`sat-${line.id}`} value={sate} onChange={(n) => onChange({ ...line, satePerPorsi: n })} placeholder="0" />
        </Field>
        <Field label="Lontong per porsi" htmlFor={`lon-${line.id}`} hint="Boleh pecahan, mis. 1,5 atau 2">
          <NumInput id={`lon-${line.id}`} value={lontong} onChange={(n) => onChange({ ...line, lontongPerPorsi: n })} placeholder="0" step={0.5} decimal />
        </Field>
      </div>
      {line.qty > 0 && harga > 0 && (
        <p className="tabular text-sm text-ink2">
          {line.qty} porsi = {line.qty * sate} sate {ukuran} + {fmtNum(line.qty * lontong)} lontong · <b className="text-ink">{rupiah(lineTotal(line))}</b>
        </p>
      )}
    </div>
  );
}
