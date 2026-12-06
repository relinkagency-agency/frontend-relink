/** @format */

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

type Db = ReturnType<typeof createDb>;

function createDb() {
    const url = process.env.DATABASE_URL;
    if (!url) {
        throw new Error('DATABASE_URL environment variable is not set');
    }
    return drizzle(neon(url), { schema });
}

// Created on first use rather than at import, so `next build` and edge/worker
// bundling don't need DATABASE_URL just to load the module.
let instance: Db | undefined;

export const db = new Proxy({} as Db, {
    get(_target, prop, receiver) {
        instance ??= createDb();
        return Reflect.get(instance, prop, receiver);
    },
});
