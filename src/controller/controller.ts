import {
  createShortCode,
  fetchUrlFromShortCode,
  incrementClickCount,
} from "../repository/repository";
import { Request, Response } from "express";

function getBaseUrl(req: Request): string {
  const protocol = req.protocol;
  const host = req.headers.host;
  return `${protocol}://${host}`;
}

export const createCode = (
  req: Request<{}, {}, { url: string; expiresIn?: number }>,
  res: Response
) => {
  const { url, expiresIn } = req.body || {};

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(url);
  } catch {
    return res.status(400).json({ error: "Invalid URL" });
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return res.status(400).json({ error: "Only http/https URLs are allowed" });
  }

  const shortCode = createShortCode(parsedUrl.toString(), expiresIn);
  const shortUrl = `${getBaseUrl(req)}/${shortCode}`;

  console.log(`[create] ${parsedUrl.toString()} -> ${shortUrl}`);

  return res.json({ short_url: shortUrl });
};

export const getUrl = (req: Request<{ code: string }>, res: Response) => {
  const { code } = req.params;
  const link = fetchUrlFromShortCode(code);

  if (!link) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  if (link.expiresAt && Date.now() > link.expiresAt) {
    console.log(`[expired] /${code}`);
    return res.status(410).json({ error: "Short URL expired" });
  }

  incrementClickCount(code);
  console.log(`[redirect] /${code} -> ${link.url}`);
  return res.redirect(302, link.url);
};
