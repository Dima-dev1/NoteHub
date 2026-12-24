import axios from "axios";

import { siteUrl } from "@/lib/siteUrl";

// The server needs the full address, the browser is already on it.
const baseURL = typeof window === "undefined" ? `${siteUrl}/api` : "/api";

export const nextServer = axios.create({
  baseURL,
  withCredentials: true,
});
