import { useState } from "react";
import { api, type AdminColor, type ProductsResponse } from "./api";
import { Field, ImageAdder, Loading, PageHead, Swatch, run, useLoad } from "./ui";

type Draft = { name: string; hex: string; description: string; preview: string };

function ColorForm({ color, reload, creating }: { color?: AdminColor; reload: () => Promise<void>; creating?: boolean }) {
  const [draft, setDraft] = useState<Draft>({
    name: color?.name ?? "", hex: color?.hex ?? "#CCCCCC", description: color?.description ?? "", preview: color?.preview ?? "",
  });
  const [busy, setBusy] = useState(false);
  const set = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }));
  const dirty = creating || (["hex", "description", "preview"] as const).some((k) => draft[k] !== color?.[k]);
  const save = async () => {
    setBusy(true);
    const ok = await run(() => api("admin/color", { ...draft, create: !!creating, sort_order: color?.sort_order ?? 1000 }), creating ? "Colour added" : `${draft.name} saved`);
    if (ok) {
      await reload();
      if (creating) setDraft({ name: "", hex: "#CCCCCC", description: "", preview: "" });
    }
    setBusy(false);
  };
  const remove = async () => {
    if (confirm(`Delete the colour “${draft.name}”?`) && (await run(() => api("admin/color/delete", { name: draft.name }), "Colour deleted"))) await reload();
  };
  return (
    <section className="card color-card">
      <div className="color-head">
        <Swatch hex={draft.hex} />
        <h2>{creating ? "Add a colour" : color!.name}</h2>
        {!creating && <span className="muted">{color!.skus} SKU{color!.skus === 1 ? "" : "s"}</span>}
      </div>
      <div className="form-grid one">
        {creating && <Field label="Name"><input value={draft.name} onChange={(e) => set({ name: e.target.value })} maxLength={40} placeholder="Charcoal" /></Field>}
        <Field label="Swatch colour" hint="Used for the dot shoppers click. Screens vary, so it is approximate.">
          <span className="hex-row">
            <input type="color" value={/^#[0-9a-f]{6}$/i.test(draft.hex) ? draft.hex : "#cccccc"} onChange={(e) => set({ hex: e.target.value })} aria-label="Pick swatch colour" />
            <input value={draft.hex} onChange={(e) => set({ hex: e.target.value })} maxLength={7} aria-label="Hex value" />
          </span>
        </Field>
        <Field label="Description"><textarea rows={2} value={draft.description} onChange={(e) => set({ description: e.target.value })} maxLength={300} /></Field>
        <div className="field">
          <span>Room photo</span>
          {draft.preview && <img className="preview" src={draft.preview} alt="" />}
          <ImageAdder onAdd={(url) => set({ preview: url })} />
          {draft.preview && <button className="btn small ghost" onClick={() => set({ preview: "" })}>Remove photo</button>}
        </div>
      </div>
      <div className="form-foot">
        <span className="grow" />
        {!creating && <button className="btn danger" disabled={color!.skus > 0} title={color!.skus > 0 ? "SKUs still use this colour" : ""} onClick={remove}>Delete</button>}
        <button className="btn primary" disabled={!dirty || busy || (creating && !draft.name.trim())} onClick={save}>{busy ? "Saving…" : creating ? "Add colour" : "Save"}</button>
      </div>
    </section>
  );
}

export default function Colors() {
  const { data, error, reload } = useLoad<ProductsResponse>("admin/products");
  if (!data) return <Loading error={error} retry={reload} />;
  return (
    <>
      <PageHead title="Colours" sub="The shared colour list. SKUs and photos pick from here. A colour appears on the storefront once a live SKU uses it." />
      <div className="color-grid">
        {data.colors.map((c) => <ColorForm key={c.name + c.hex + c.description + c.preview} color={c} reload={reload} />)}
        <ColorForm creating reload={reload} />
      </div>
    </>
  );
}
