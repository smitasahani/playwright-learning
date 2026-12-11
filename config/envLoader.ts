import fs from 'node:fs';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';

export interface EnvConfig {
  uiBaseUrl: string;
  restBaseUrl: string;
  password: string;
}

type RawEnvXml = {
  config?: {
    uiBaseUrl?: string;
    restBaseUrl?: string;
    password?: string;
  };
};

function requireValue(
  value: string | undefined,
  tagName: string,
  filePath: string,
  trimTrailingSlash = false
): string {
  let cleaned = value?.trim() ?? '';
  if (trimTrailingSlash) {
    cleaned = cleaned.replace(/\/+$/, '');
  }
  if (!cleaned) {
    throw new Error(`Missing or empty <${tagName}> in ${filePath}`);
  }
  return cleaned;
}

export function loadEnvConfig(
  xmlPath = path.resolve(process.cwd(), 'env.xml')
): EnvConfig {
  if (!fs.existsSync(xmlPath)) {
    throw new Error(`env.xml not found at: ${xmlPath}`);
  }

  const xmlContent = fs.readFileSync(xmlPath, 'utf-8');
  const parser = new XMLParser({ trimValues: true });
  const parsed = parser.parse(xmlContent) as RawEnvXml;

  if (!parsed.config) {
    throw new Error(`Invalid env.xml at ${xmlPath}: missing <config> root`);
  }

  return {
    uiBaseUrl: requireValue(parsed.config.uiBaseUrl, 'uiBaseUrl', xmlPath, true),
    restBaseUrl: requireValue(parsed.config.restBaseUrl, 'restBaseUrl', xmlPath, true),
    password: requireValue(parsed.config.password, 'password', xmlPath, false),
  };
}