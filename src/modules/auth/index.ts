import { BackendModule } from '../../core/app/moduleLoader';
import router from './authController';

export const AuthModule: BackendModule = {
    name: 'AuthModule',
    path: '/auth',
    routes: router,
};
