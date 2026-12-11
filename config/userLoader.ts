import fs from 'node:fs';
import path from 'node:path';

export interface LoginUser {
  userName: string;
}

export interface RegisterUser {
  firstName: string;
  lastName: string;
  userName: string;
  password?: string;
}

type RawLoginUserEntry = string | { userName?: string; [key: string]: string | undefined };

interface RawUserJson {
  Loginusers?: RawLoginUserEntry[];
  NewRegisterusers?: Array<{
    firstName?: string;
    lastName?: string;
    userName?: string;
    Password?: string;
    password?: string;
  }>;
}

export interface ParsedUsersConfig {
  loginUsers: LoginUser[];
  registerUsers: RegisterUser[];
}

function extractLoginUserName(entry: RawLoginUserEntry): string | undefined {
  if (typeof entry === 'string') {
    return entry;
  }

  if (typeof entry?.userName === 'string' && entry.userName.trim()) {
    return entry.userName;
  }

  const firstValue = Object.values(entry ?? {}).find(
    (val): val is string => typeof val === 'string' && val.trim().length > 0
  );

  return firstValue;
}

export function loadUsersConfig(
  jsonPath = path.resolve(process.cwd(), 'user.json')
): ParsedUsersConfig {
  if (!fs.existsSync(jsonPath)) {
    throw new Error(`user.json not found at: ${jsonPath}`);
  }

  const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as RawUserJson;

  const loginUsers: LoginUser[] = (raw.Loginusers ?? []).map((entry, idx) => {
    const resolvedName = extractLoginUserName(entry);
    if (!resolvedName?.trim()) {
      throw new Error(`Missing userName in Loginusers at index ${idx}`);
    }
    return { userName: resolvedName.trim() };
  });

  const registerUsers: RegisterUser[] = (raw.NewRegisterusers ?? []).map((entry, idx) => {
    if (!entry.firstName?.trim() || !entry.lastName?.trim() || !entry.userName?.trim()) {
      throw new Error(
        `Missing firstName, lastName, or userName in NewRegisterusers at index ${idx}`
      );
    }

    return {
      firstName: entry.firstName.trim(),
      lastName: entry.lastName.trim(),
      userName: entry.userName.trim(),
      password: (entry.Password ?? entry.password)?.trim(),
    };
  });

  if (loginUsers.length === 0 && registerUsers.length === 0) {
    throw new Error(`No users found in ${jsonPath}`);
  }

  return { loginUsers, registerUsers };
}

export function getLoginUser(index = 0): LoginUser {
  const { loginUsers } = loadUsersConfig();
  if (index < 0 || index >= loginUsers.length) {
    throw new Error(`Loginusers index ${index} out of range (total: ${loginUsers.length})`);
  }
  return loginUsers[index];
}

export function getLoginUserByName(targetUserName: string): LoginUser {
  const { loginUsers } = loadUsersConfig();
  const match = loginUsers.find((u) => u.userName === targetUserName);

  if (!match) {
    throw new Error(`User "${targetUserName}" not found in Loginusers in user.json`);
  }

  return match;
}

export function getRegisterUser(index = 0): RegisterUser {
  const { registerUsers } = loadUsersConfig();
  if (index < 0 || index >= registerUsers.length) {
    throw new Error(
      `NewRegisterusers index ${index} out of range (total: ${registerUsers.length})`
    );
  }
  return registerUsers[index];
}

export function getRegisterUserByName(targetUserName: string): RegisterUser {
  const { registerUsers } = loadUsersConfig();
  const match = registerUsers.find((u) => u.userName === targetUserName);   

    if (!match) {
    throw new Error(`User "${targetUserName}" not found in NewRegisterusers in user.json`);
  } 
  return match;
}