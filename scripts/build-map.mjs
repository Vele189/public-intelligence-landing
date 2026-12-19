// Builds src/data/ward-map.json from the City of Cape Town 2026 ward boundaries.
// Input: data/cct-wards-2026.geojson (copied from the Public Intelligence raw store; see the manifest).
// Output: one simplified SVG path per ward, projected to a fixed viewBox.
// Run: npm run map
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { geoMercator, geoPath } from "d3-geo";
import { topology } from "topojson-server";
import { presimplify, simplify, quantile } from "topojson-simplify";
import { feature } from "topojson-client";

const SRC = "data/cct-wards-2026.geojson";
const MANIFEST = "data/cct-wards-2026.manifest.json";
const OUT = "src/data/ward-map.json";
const W = 600;
const H = 760;

const raw = readFileSync(SRC);
const sha256 = createHash("sha256").update(raw).digest("hex");
const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
if (sha256 !== manifest.files[0].sha256) {
  throw new Error(`SHA-256 mismatch: file ${sha256}, manifest ${manifest.files[0].sha256}`);
}

const geo = JSON.parse(raw.toString("utf8"));
let topo = presimplify(topology({ wards: geo }, 1e5));
topo = simplify(topo, quantile(topo, 0.08));
const simplified = feature(topo, topo.objects.wards);

// GeoJSON (RFC 7946) rings run counter-clockwise; d3-geo expects clockwise on the sphere.
// Without this each ward is drawn as "the whole world minus the ward".
for (const f of simplified.features) {
  const g = f.geometry;
  const polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
  for (const poly of polys) for (const ring of poly) ring.reverse();
}

const projection = geoMercator().fitExtent([[8, 8], [W - 8, H - 8]], simplified);
const path = geoPath(projection).digits(1);

const wards = simplified.features
  .map((f) => ({ ward: Number(f.properties.WARD_NAME), d: path(f) }))
  .filter((w) => w.d)
  .sort((a, b) => a.ward - b.ward);

writeFileSync(
  OUT,
  JSON.stringify({
    width: W,
    height: H,
    count: wards.length,
    source: {
      publisher: "City of Cape Town",
      layer: manifest.metadata.layer_name,
      year: 2026,
      fetched_at: manifest.fetched_at,
      sha256,
      licence: manifest.licence_snapshot,
    },
    wards,
  }),
);
console.log(`Wrote ${OUT}: ${wards.length} wards, source sha256 ${sha256.slice(0, 12)}…`);
