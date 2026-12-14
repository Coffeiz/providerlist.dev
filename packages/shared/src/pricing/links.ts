// Keep published fragments stable across prerendering and client-side navigation.
export function offeringAnchor(id: string, market?: string): string {
  const points = Array.from(id, (char) => char.codePointAt(0)!.toString(16));
  return (market ? market + '-' : '') + 'offering-' + points.join('-');
}

export const comparisons = [['openai/gpt-6-2-astra', 'openai/gpt-6-3-astra']] as const;
export const comparisonPath = (left: string, right: string) => '/compare/' + left + '/vs/' + right;
