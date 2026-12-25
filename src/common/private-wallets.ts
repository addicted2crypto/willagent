import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

export interface PrivateWallets {
  /** name -> address */
  aliases: Record<string, string>;
  /** address -> X handle, without the @ */
  twitter: Record<string, string>;
}

const lowerKeys = (o: Record<string, string> = {}) =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k.toLowerCase(), v]));

/**
 * Your own wallet tags, kept out of git. Copy data/private-wallets.example.json
 * to data/private-wallets.json. Without that file, both lists start empty.
 */
export function loadPrivateWallets(
  file = join(process.cwd(), 'data', 'private-wallets.json'),
): PrivateWallets {
  if (!existsSync(file)) return { aliases: {}, twitter: {} };
  const raw = JSON.parse(readFileSync(file, 'utf8')) as Partial<PrivateWallets>;
  const aliases = lowerKeys(raw.aliases);
  for (const name of Object.keys(aliases)) aliases[name] = aliases[name].toLowerCase();
  return { aliases, twitter: lowerKeys(raw.twitter) };
}
