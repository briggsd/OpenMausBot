import { readFileSync } from "node:fs";
import { parse } from "yaml";

const base = parse(readFileSync(new URL("./electron-builder.yml", import.meta.url), "utf8"));

/** The fork's own app under a placeholder name: its own id, profile, keychain entry and data folder, so it runs beside an installed OpenMausBot. */
export default {
  ...base,
  appId: "io.github.briggsd.omb-lean",
  productName: "OMB Lean",
  artifactName: "OMB-Lean-${version}-${arch}.${ext}",
  protocols: [],
  extraMetadata: { name: "omb-lean" },
  mac: { ...base.mac, target: [{ target: "dir", arch: ["arm64"] }] },
};
