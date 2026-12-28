import { authHandlers } from './auth';
import { routeHandlers } from './route';
import { systemManageHandlers } from './system-manage';

export const handlers = [...authHandlers, ...routeHandlers, ...systemManageHandlers];
