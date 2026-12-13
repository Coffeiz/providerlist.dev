import { compareDecimal, roundDecimal } from './decimal.ts';

export function displayPriceAmount(value: string): string {
  const rounded = roundDecimal(value, 3);
  if (compareDecimal(value, '0') > 0 && compareDecimal(rounded, '0') === 0) return '<0.001';
  const [integer = '0', fraction = ''] = rounded.split('.');
  const significantFraction = fraction.replace(/0+$/, '');
  return significantFraction ? `${integer}.${significantFraction}` : integer;
}

export function pricingGroupConditions(group: {
  readonly deployment?: string;
  readonly region?: string;
  readonly conditions?: readonly unknown[];
}): unknown[] | undefined {
  const conditions = [...(group.conditions ?? [])];
  if (group.deployment) conditions.unshift({ field: 'deployment.scope', value: group.deployment });
  if (group.region) conditions.unshift({ field: 'deployment.region', value: group.region });
  return conditions.length ? conditions : undefined;
}
