import {createAuthClient} from "better-auth/react";

const baseURL = window.location.origin;
export const authClient = createAuthClient({baseURL});
