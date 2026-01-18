
import { Router } from 'express';
import { prisma } from '../../core/database/prisma';

const router = Router();

// GET /roles - List all roles
/**
 * @swagger
 * tags:
 *   name: Access Control
 *   description: Role and Permission management
 */

/**
 * @swagger
 * /access-control/roles:
 *   get:
 *     summary: List all roles
 *     tags: [Access Control]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of roles
 */
router.get('/roles', async (req, res) => {
    try {
        const roles = await prisma.role.findMany({
            include: {
                users: true,
                permissions: { include: { permission: true } }
            }
        });
        res.json({ success: true, data: roles });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch roles' });
    }
});

/**
 * @swagger
 * /access-control/roles:
 *   post:
 *     summary: Create a new role
 *     tags: [Access Control]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Role created
 */
router.post('/roles', async (req, res) => {
    try {
        const role = await prisma.role.create({
            data: {
                name: req.body.name,
                description: req.body.description,
            }
        });
        res.json({ success: true, data: role });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to create role' });
    }
});

/**
 * @swagger
 * /access-control/roles/{id}:
 *   put:
 *     summary: Update a role
 *     tags: [Access Control]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Role updated
 */
router.put('/roles/:id', async (req, res) => {
    try {
        const role = await prisma.role.update({
            where: { id: req.params.id },
            data: {
                name: req.body.name,
                description: req.body.description,
            }
        });
        res.json({ success: true, data: role });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to update role' });
    }
});

/**
 * @swagger
 * /access-control/roles/{id}:
 *   delete:
 *     summary: Delete a role
 *     tags: [Access Control]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Role deleted
 */
router.delete('/roles/:id', async (req, res) => {
    try {
        const role = await prisma.role.findUnique({ where: { id: req.params.id } });
        if (role?.isSystem) {
            return res.status(403).json({ success: false, error: 'Cannot delete system roles' });
        }

        await prisma.role.delete({
            where: { id: req.params.id }
        });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to delete role' });
    }
});

export default router;
