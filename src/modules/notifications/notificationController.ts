
import { Router } from 'express';
import { prisma } from '../../core/database/prisma';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Notifications
 *   description: Notification management
 */

/**
 * @swagger
 * /notifications:
 *   get:
 *     summary: List my notifications
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user notifications
 */
router.get('/', async (req, res) => {
    // In a real app, userId comes from req.user (middleware).
    try {
        let userId = req.headers['x-user-id'] as string;

        if (!userId) {
            const admin = await prisma.user.findFirst({ where: { email: 'admin@growexx.com' } });
            if (admin) userId = admin.id;
        }

        if (!userId) {
            return res.status(401).json({ success: false, error: 'User not identified' });
        }

        const notifications = await prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 20
        });
        res.json({ success: true, data: notifications });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch notifications' });
    }
});

/**
 * @swagger
 * /notifications/manage:
 *   get:
 *     summary: List all notifications (Admin)
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all notifications
 */
router.get('/manage', async (req, res) => {
    try {
        const notifications = await prisma.notification.findMany({
            include: { user: { select: { email: true, firstName: true, lastName: true } } },
            orderBy: { createdAt: 'desc' },
            take: 100
        });
        res.json({ success: true, data: notifications });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch notifications' });
    }
});

/**
 * @swagger
 * /notifications/send:
 *   post:
 *     summary: Send a notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - message
 *               - recipientId
 *             properties:
 *               title:
 *                 type: string
 *               message:
 *                 type: string
 *               type:
 *                 type: string
 *                 enum: [INFO, SUCCESS, WARNING, ERROR]
 *               recipientId:
 *                 type: string
 *                 description: User ID or "ALL"
 *     responses:
 *       200:
 *         description: Notification sent
 */
router.post('/send', async (req, res) => {
    try {
        const { title, message, type, recipientId } = req.body;

        if (recipientId === 'ALL') {
            const users = await prisma.user.findMany({ select: { id: true } });
            const data = users.map(u => ({
                userId: u.id,
                title,
                message,
                type: type || 'INFO',
                isRead: false
            }));

            await prisma.notification.createMany({ data });
            res.json({ success: true, message: `Sent to ${users.length} users` });
        } else {
            await prisma.notification.create({
                data: {
                    userId: recipientId,
                    title,
                    message,
                    type: type || 'INFO'
                }
            });
            res.json({ success: true, message: 'Notification sent' });
        }
    } catch (error) {
        console.error("Send error:", error);
        res.status(500).json({ success: false, error: 'Failed to send notification' });
    }
});

/**
 * @swagger
 * /notifications/test:
 *   post:
 *     summary: Create a test notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               message:
 *                 type: string
 *               type:
 *                 type: string
 *     responses:
 *       200:
 *         description: Test notification created
 */
router.post('/test', async (req, res) => {
    try {
        const admin = await prisma.user.findFirst({ where: { email: 'admin@growexx.com' } });
        if (!admin) return res.status(404).json({ error: 'Admin not found' });

        const type = req.body.type || 'INFO';

        const notification = await prisma.notification.create({
            data: {
                userId: admin.id,
                title: req.body.title || 'Test Notification',
                message: req.body.message || 'This is a test notification generated at ' + new Date().toLocaleTimeString(),
                type
            }
        });
        res.json({ success: true, data: notification });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Failed to create notification' });
    }
});

/**
 * @swagger
 * /notifications/{id}/read:
 *   put:
 *     summary: Mark notification as read
 *     tags: [Notifications]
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
 *         description: Notification marked as read
 */
router.put('/:id/read', async (req, res) => {
    try {
        await prisma.notification.update({
            where: { id: req.params.id },
            data: { isRead: true }
        });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to update notification' });
    }
});

export default router;
