import { createAuthClient } from "better-auth/react";

// No baseURL: the client talks to the origin that served the page, so the same
// build works on localhost, workers.dev and a custom domain.
export const authClient = createAuthClient();
