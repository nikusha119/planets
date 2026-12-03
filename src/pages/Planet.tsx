import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import data from "../data/data.json";
import PlanetArt from "../components/PlanetArt";

const tabs = [
  { key: "overview", label: "Overview" },
  { key: "structure", label: "Internal Structure" },
  { key: "geology", label: "Surface Geology" },
] as const;

type Tab = (typeof tabs)[number]["key"];

export default function Planet() {
  const { planetName } = useParams();
  const [tab, setTab] = useState<Tab>("overview");

  useEffect(() => {
    setTab("overview");
  }, [planetName]);

  const planet = data.find(
    (p) => p.name.toLowerCase() === planetName?.toLowerCase()
  );

  if (!planet) return <h1 style={{ padding: 40 }}>Planet not found</h1>;

  const current = planet[tab];

  const stats = [
    { label: "Rotation Time", value: planet.rotation },
    { label: "Revolution Time", value: planet.revolution },
    { label: "Radius", value: planet.radius },
    { label: "Average Temp.", value: planet.temperature },
  ];

  return (
    <main className="planet">
      <section className="planet-main">
        <div className="planet-visual">
          <PlanetArt name={planet.name} view={tab} />
        </div>

        <div>
          <h1 className="planet-name">{planet.name}</h1>
          <p className="planet-text">{current.content}</p>
          <p className="source">
            Source:{" "}
            <a href={current.source} target="_blank" rel="noreferrer">
              Wikipedia
            </a>
          </p>

          <div className="tabs">
            {tabs.map((t, i) => (
              <button
                key={t.key}
                className={`tab ${tab === t.key ? "active" : ""}`}
                style={tab === t.key ? { background: planet.color } : undefined}
                onClick={() => setTab(t.key)}
              >
                <span>0{i + 1}</span> {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <p className="stat-label">{s.label}</p>
            <p className="stat-value">{s.value}</p>
          </div>
        ))}
      </section>
    </main>
  );
}