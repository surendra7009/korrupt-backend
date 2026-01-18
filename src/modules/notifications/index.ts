
import { BackendModule } from '../../core/app/moduleLoader';
import notificationRouter from './notificationController';

export const NotificationModule: BackendModule = {
    name: 'notifications',
    path: '/notifications',
    routes: notificationRouter
};
