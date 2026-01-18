
import { BackendModule } from '../../core/app/moduleLoader';
import router from './accessControlController';

export const AccessControlModule: BackendModule = {
    name: 'AccessControl',
    path: '/access-control',
    routes: router,
};
