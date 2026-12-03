import type { CSSProperties } from "react";

type View = "overview" | "structure" | "geology";

type Art = {
  base: string;
  stripe: string;
  gap: number;
  w: number;
  crust: string;
  mantle: string;
  core: string;
  ring?: string;
};

const ART: Record<string, Art> = {
  mercury: { base: "#DEF4FC", stripe: "#A9D0E5", gap: 10, w: 5, crust: "#9DB5BE", mantle: "#E8944A", core: "#FFE488" },
  venus: { base: "#F7CC7F", stripe: "#E3A55E", gap: 9, w: 5, crust: "#F2C46F", mantle: "#A0472A", core: "#F8D057" },
  earth: { base: "#3D63E8", stripe: "#7FA4F5", gap: 11, w: 4, crust: "#2F4FC4", mantle: "#E4572E", core: "#F6D860" },
  mars: { base: "#E2603C", stripe: "#C44A2C", gap: 10, w: 5, crust: "#9E3A24", mantle: "#D1633D", core: "#F2A65A" },
  jupiter: { base: "#E5B787", stripe: "#B9693F", gap: 6, w: 5, crust: "#C98A5B", mantle: "#A8602F", core: "#F1D2AE" },
  saturn: { base: "#F4D58F", stripe: "#DDAA5E", gap: 8, w: 4, crust: "#E0B26B", mantle: "#B9693F", core: "#8C4A2A", ring: "#D9993F" },
  uranus: { base: "#4FE0C8", stripe: "#2BC4AE", gap: 12, w: 4, crust: "#2BC4AE", mantle: "#1E8F86", core: "#14605C" },
  neptune: { base: "#3F72F7", stripe: "#2A50D2", gap: 9, w: 4, crust: "#2A50D2", mantle: "#1B3A9A", core: "#0F2466" },
};

export default function PlanetArt({ name, view }: { name: string; view: View }) {
  const a = ART[name.toLowerCase()];
  if (!a) return null;

  const style = {
    "--base": a.base,
    "--pattern": `repeating-linear-gradient(180deg, transparent 0 ${a.gap}%, ${a.stripe} ${a.gap}% ${a.gap + a.w}%)`,
    "--crust": a.crust,
    "--mantle": a.mantle,
    "--core": a.core,
    "--ring": a.ring,
  } as CSSProperties;

  return (
    <div className="art" style={style}>
      <div className="globe">
        <div className="globe-bands" />
        <div className="globe-shade" />
        {view === "structure" && <div className="globe-cut" />}
      </div>
      {a.ring && <div className="art-ring" />}
      {view === "geology" && <div className="art-geo" />}
    </div>
  );
}