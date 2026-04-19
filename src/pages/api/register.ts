import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { email } = req.body as { email?: string };
  if (!email) return res.status(400).json({ message: "Email is required." });
  // Simulate: reject test@fail.com to demo API error display
  if (email === "test@fail.com")
    return res.status(409).json({ message: "An account with this email already exists." });
  return res.status(200).json({ ok: true });
}
