
import { BackendModule } from '../../core/app/moduleLoader';
import storageRouter from './storageController';

export const StorageModule: BackendModule = {
    name: 'storage',
    path: '/files',
    routes: storageRouter
};
