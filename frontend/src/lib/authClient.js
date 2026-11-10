import { createAuthClient } from "better-auth/react";

const baseURL = import.meta.env.DEV ? "http://localhost:3000" : window.location.origin;
export const authClient = createAuthClient({baseURL});