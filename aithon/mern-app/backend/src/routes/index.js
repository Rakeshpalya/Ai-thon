import express from 'express';
import IndexController from '../controllers/index.js';

const router = express.Router();
const indexController = new IndexController();

const setRoutes = (app) => {
    router.get('/', indexController.home);
    router.get('/api/data', indexController.getData);
    // Add more routes as needed

    app.use('/api', router);
};

export default setRoutes;