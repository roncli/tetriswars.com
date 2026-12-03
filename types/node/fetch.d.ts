// undici changed json() to return unknown instead of any in nodejs/undici#2181.  While this is nice for type safety in TypeScript, we don't need have type safety in JavaScript.  With the recent changes to TypeScript 6, this now forces us to cast the result of every call to json() to any.  So, this file exists to avoid having to cast every call to json() to any in JavaScript.
declare global {
    interface Response {
        json(): Promise<any>;
    }
}

export {};
