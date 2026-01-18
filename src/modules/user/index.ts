import { BackendModule } from '../../core/app/moduleLoader';
import router from './userController';

export const UserModule: BackendModule = {
    name: 'UserModule',
    path: '/users',
    routes: router,
};
