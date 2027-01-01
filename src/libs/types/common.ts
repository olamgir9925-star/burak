export interface T {
    Login(arg0: string, Login: any): unknown;
    getSignup(arg0: string, getSignup: any): unknown;
    goHome: (req: import("express").Request, res: import("express").Response) => void;
    getLogin: (req: import("express").Request, res: import("express").Response) => void;
    processLogin: (req: import("express").Request, res: import("express").Response) => Promise<void>;
    processSignup: (req: import("express").Request, res: import("express").Response) => Promise<void>;
    login(arg0: string, login: any): unknown;
    signup(arg0: string, signup: any): unknown;
    
    (key: string): any;
}

