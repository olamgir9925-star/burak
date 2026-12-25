export interface T {
    getLogin: (req: import("express").Request, res: import("express").Response) => void;
    getSignup: (req: import("express").Request, res: import("express").Response) => void;
    goHome(arg0: string, goHome: any): unknown;
    (key: string): any;
}

