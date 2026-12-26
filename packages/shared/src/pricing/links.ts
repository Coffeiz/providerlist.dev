// Keep published fragments stable across prerendering and client-side navigation.
export function offeringAnchor(id: string, market?: string): string {
  const points = Array.from(id, (char) => char.codePointAt(0)!.toString(16));
  return (market ? market + '-' : '') + 'offering-' + points.join('-');
}

export const comparisonPath = (left: string, right: string) => '/compare/' + left + '/vs/' + right;

// Match explicit dotted versions only. Keep the developer, major version and variant intact.
export function comparisonPairs(models: readonly { id: string; name: string; type?: string | undefined }[]) {
  const families = new Map<string, { id: string; minor: number }[]>();
  for (const model of models) {
    const match = /^(.+?\d+)\.(\d+)(?![\d.])(.*)$/.exec(model.name);
    if (!match || !/^[\w.-]+\/[\w.-]+$/.test(model.id)) continue;
    const key = JSON.stringify([model.id.split('/')[0], model.type, match[1], match[3]]);
    const group = families.get(key) ?? [];
    group.push({ id: model.id, minor: Number(match[2]) });
    families.set(key, group);
  }
  const pairs: [string, string][] = [];
  for (const group of families.values()) {
    group.sort((a, b) => a.minor - b.minor);
    if (new Set(group.map(m => m.minor)).size !== group.length) continue;
    for (const [index, model] of group.entries()) {
      const next = group[index + 1];
      if (next) pairs.push([model.id, next.id]);
    }
  }
  return pairs;
}
