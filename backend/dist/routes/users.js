"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const db_1 = require("../db");
const schema_1 = require("../db/schema");
const auth_1 = require("../middleware/auth");
const drizzle_orm_1 = require("drizzle-orm");
const promises_1 = __importDefault(require("fs/promises"));
const router = (0, express_1.Router)();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
// Configure multer for file uploads
const storage = multer_1.default.diskStorage({
    destination: './uploads/avatars',
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}${path_1.default.extname(file.originalname)}`);
    },
});
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: 1000000 }, // 1MB limit
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png/;
        const mimetype = filetypes.test(file.mimetype);
        const extname = filetypes.test(path_1.default.extname(file.originalname).toLowerCase());
        if (mimetype && extname) {
            return cb(null, true);
        }
        cb(new Error('Error: Images only!'));
    },
});
// Register
router.post('/register', async (req, res) => {
    try {
        const { email, password, name } = req.body;
        // Check if user exists
        const existingUser = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.email, email));
        if (existingUser.length > 0) {
            return res.status(400).json({ error: 'Email already exists' });
        }
        // Hash password
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        // Create user
        const [newUser] = await db_1.db
            .insert(schema_1.users)
            .values({
            email,
            password: hashedPassword,
            name,
        })
            .returning();
        // Generate token
        const token = jsonwebtoken_1.default.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET);
        return res.status(201).json({ token });
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({ error: 'Error creating user' });
    }
});
// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        // Find user
        const [user] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.email, email));
        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        // Check password
        const isMatch = await bcrypt_1.default.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        // Generate token
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email }, JWT_SECRET);
        return res.json({ token });
    }
    catch (error) {
        return res.status(400).json({ error: 'Error logging in' });
    }
});
// Get User Info
router.get('/me', auth_1.auth, async (req, res) => {
    try {
        // Get full user info from database
        const [userInfo] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.id, req.user.id));
        if (!userInfo) {
            return res.status(404).json({ error: 'User not found' });
        }
        // Don't send password back to client
        const { password: _, ...userWithoutPassword } = userInfo;
        return res.json(userWithoutPassword);
    }
    catch (error) {
        console.error(error);
        return res.status(400).json({ error: 'Error fetching user info' });
    }
});
// Upload avatar
router.post('/me/avatar', auth_1.auth, upload.single('avatar'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Please upload a file' });
        }
        // Get current user to check for existing avatar
        const [currentUser] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.id, req.user.id));
        // If user has an existing avatar, delete it
        if (currentUser?.avatar) {
            const oldAvatarPath = path_1.default.join(__dirname, '../..', currentUser.avatar);
            try {
                await promises_1.default.unlink(oldAvatarPath);
            }
            catch (err) {
                console.error('Error deleting old avatar:', err);
                // Continue even if delete fails
            }
        }
        const avatarPath = `/uploads/avatars/${req.file.filename}`;
        await db_1.db.update(schema_1.users).set({ avatar: avatarPath }).where((0, drizzle_orm_1.eq)(schema_1.users.id, req.user.id));
        return res.json({ avatar: avatarPath });
    }
    catch (error) {
        return res.status(400).json({ error: 'Error uploading avatar' });
    }
});
exports.default = router;
