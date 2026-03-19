export type Link = {
  url: string;
  createdAt: number;
  expiresAt?: number;
  clicks: number;
};

type Repository = {
  data: Map<string, Link>;
  counter: number;
};

const repository: Repository = {
  data: new Map(),
  counter: 1,
};

export function createShortCode(url: string, expiresIn?: number): string {
  const id = repository.counter++;
  const code = id.toString(36);
  const now = Date.now();

  repository.data.set(code, {
    url,
    createdAt: now,
    expiresAt: expiresIn ? now + expiresIn * 1000 : undefined,
    clicks: 0,
  });

  return code;
}

export function fetchUrlFromShortCode(code: string): Link | undefined {
  return repository.data.get(code);
}

export function incrementClickCount(code: string) {
  const link = repository.data.get(code);
  if (link) {
    link.clicks += 1;
  }
}
