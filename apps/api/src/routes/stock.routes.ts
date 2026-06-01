import { Router } from 'express'
import { verifyToken } from '../middleware/auth'
import { requireRole } from '../middleware/requireRole'
import * as ctrl from '../controllers/stock.controller'

const router = Router()

router.use(verifyToken)

router.get('/transfers', requireRole('ADMIN', 'MANAGER', 'ACCOUNTANT', 'STAFF'), ctrl.listTransfers)
router.post('/transfer', requireRole('MANAGER', 'ADMIN'), ctrl.createTransfer)
router.get('/inventory', requireRole('ADMIN', 'MANAGER', 'ACCOUNTANT', 'STAFF'), ctrl.getInventoryHandler)
router.get('/low-stock', requireRole('ADMIN', 'MANAGER', 'ACCOUNTANT', 'STAFF'), ctrl.getLowStockHandler)
router.get('/expiring', requireRole('ADMIN', 'MANAGER', 'ACCOUNTANT', 'STAFF'), ctrl.getExpiringHandler)

export default router
