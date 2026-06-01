import { Router } from 'express'
import { listSuppliers, getSupplier, addSupplier, editSupplier, deleteSupplier, supplierStatement } from '../controllers/supplier.controller'
import { verifyToken } from '../middleware/auth'
import { requireRole } from '../middleware/requireRole'
import { validateRequest } from '../middleware/validateRequest'
import { createSupplierSchema, updateSupplierSchema } from '../validators/supplier.validator'

const router = Router()
router.use(verifyToken)

router.get('/', requireRole('ADMIN', 'MANAGER', 'ACCOUNTANT'), listSuppliers)
router.get('/:id', requireRole('ADMIN', 'MANAGER', 'ACCOUNTANT'), getSupplier)
router.get('/:id/statement', requireRole('ADMIN', 'MANAGER', 'ACCOUNTANT'), supplierStatement)
router.post('/', requireRole('ADMIN', 'MANAGER'), validateRequest(createSupplierSchema), addSupplier)
router.put('/:id', requireRole('ADMIN', 'MANAGER'), validateRequest(updateSupplierSchema), editSupplier)
router.delete('/:id', requireRole('ADMIN'), deleteSupplier)

export default router
