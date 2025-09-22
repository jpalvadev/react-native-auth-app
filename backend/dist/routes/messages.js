"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../db");
const schema_1 = require("../db/schema");
const auth_1 = require("../middleware/auth");
const drizzle_orm_1 = require("drizzle-orm");
const router = (0, express_1.Router)();
// Get all messages
router.get('/', auth_1.auth, async (req, res) => {
    try {
        const allMessages = await db_1.db.select().from(schema_1.messages);
        return res.json(allMessages);
    }
    catch (error) {
        return res.status(500).json({ error: 'Error fetching messages' });
    }
});
// Get message by id
router.get('/:id', auth_1.auth, async (req, res) => {
    const { id } = req.params;
    const [message] = await db_1.db
        .select()
        .from(schema_1.messages)
        .where((0, drizzle_orm_1.eq)(schema_1.messages.id, parseInt(id)));
    return res.json(message);
});
// Create message
router.post('/', auth_1.auth, async (req, res) => {
    try {
        const { content } = req.body;
        const [newMessage] = await db_1.db
            .insert(schema_1.messages)
            .values({
            content,
            userId: req.user.id,
        })
            .returning();
        return res.status(201).json(newMessage);
    }
    catch (error) {
        return res.status(400).json({ error: 'Error creating message' });
    }
});
// Update message
router.patch('/:id', auth_1.auth, async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;
        // Check if message exists and belongs to user
        const [message] = await db_1.db
            .select()
            .from(schema_1.messages)
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.messages.id, parseInt(id)), (0, drizzle_orm_1.eq)(schema_1.messages.userId, req.user.id)));
        if (!message) {
            return res.status(404).json({ error: 'Message not found or unauthorized' });
        }
        const [updatedMessage] = await db_1.db
            .update(schema_1.messages)
            .set({ content, updatedAt: new Date() })
            .where((0, drizzle_orm_1.eq)(schema_1.messages.id, parseInt(id)))
            .returning();
        return res.json(updatedMessage);
    }
    catch (error) {
        return res.status(400).json({ error: 'Error updating message' });
    }
});
// Delete message
router.delete('/:id', auth_1.auth, async (req, res) => {
    try {
        const { id } = req.params;
        // Check if message exists and belongs to user
        const [message] = await db_1.db
            .select()
            .from(schema_1.messages)
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.messages.id, parseInt(id)), (0, drizzle_orm_1.eq)(schema_1.messages.userId, req.user.id)));
        if (!message) {
            return res.status(404).json({ error: 'Message not found or unauthorized' });
        }
        await db_1.db.delete(schema_1.messages).where((0, drizzle_orm_1.eq)(schema_1.messages.id, parseInt(id)));
        return res.status(204).send();
    }
    catch (error) {
        return res.status(400).json({ error: 'Error deleting message' });
    }
});
exports.default = router;
