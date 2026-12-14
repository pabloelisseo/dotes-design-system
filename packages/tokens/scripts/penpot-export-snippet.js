// Paste into the Penpot MCP `execute_code` tool with the .ES file open.
// Returns the token catalog in the same Tokens Studio multi-set format as
// Penpot's own export, ready to save as packages/tokens/penpot/tokens.json.
const cat = penpot.library.local.tokens;
const out = {};
for (const s of cat.sets) {
  const root = {};
  for (const t of s.tokens) {
    const parts = t.name.split('.');
    let n = root;
    for (const p of parts.slice(0, -1)) n = (n[p] ??= {});
    const v = Array.isArray(t.value) ? t.value.join(', ') : t.value;
    n[parts.at(-1)] = { $value: v, $type: t.type, $description: t.description || '' };
  }
  out[s.name] = root;
}
out.$themes = [];
out.$metadata = {
  tokenSetOrder: cat.sets.map((s) => s.name),
  activeThemes: [],
  activeSets: cat.sets.filter((s) => s.active).map((s) => s.name),
};
return JSON.stringify(out, null, 2);
