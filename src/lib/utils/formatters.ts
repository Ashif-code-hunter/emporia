export const f = (n: number): string =>
  new Intl.NumberFormat("en-US").format(n);

export const fc = (n: number): string => "¥" + f(n || 0);

export const fu = (n: number): string => "$" + (n || 0).toFixed(2);

export const fd = (n: number, d = 2): string => Number(n || 0).toFixed(d);
