import meta from '@es/tokens/meta.json';

export type TokenRow = {
  name: string; cssVar: string; type: string; value: string;
  reference: string | null; set: 'core' | 'semantic'; description: string;
};
export const tokens = meta as TokenRow[];
export const byName = (name: string) => {
  const t = tokens.find((t) => t.name === name);
  if (!t) throw new Error(`Token ${name} not found in @es/tokens`);
  return t;
};
export const colours = tokens.filter((t) => t.type === 'color');
