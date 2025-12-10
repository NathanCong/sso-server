import Router from '@koa/router';
import TestController from '@/controllers/TestController';
import SSOController from '@/controllers/SSOController';

const router = new Router();

// api 测试接口
router.get('/test', TestController.index);

// get 请求
router.get('/getEmployees', SSOController.getEmployees);

// post 请求
router.post('/addEmployee', SSOController.addEmployee);
router.post('/delEmployee', SSOController.delEmployee);

export default router;
