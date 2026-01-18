import { Router } from 'express';

export interface BackendModule {
    name: string;
    path: string;
    routes: Router;
    onRegister?: (app: any) => Promise<void>;
}

const modules: BackendModule[] = [];

export const registerModule = (module: BackendModule) => {
    console.log(`[ModuleLoader] Registering module: ${module.name}`);
    modules.push(module);
};

export const getRegisteredModules = () => modules;
