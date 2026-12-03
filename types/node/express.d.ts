type User = import("../../src/models/user");

// Extend Express Request type to include user property
declare global {
    namespace Express {
        interface Request {
            user?: User;
        }
    }
}

export {}
