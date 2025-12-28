const express = require("express");
const {
    createModule,
    getModules,
    updateModule,
    deleteModule,
} = require("../controllers/auth/module.controller");
const verifyToken = require("../middlewares/authMiddleware");
const router = express.Router();

/**
 * @swagger
 * /api/module/add:
 *   post:
 *     summary: Create a new module
 *     tags: [Module]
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
 *                 example: User Management
 *     responses:
 *       201:
 *         description: Module created successfully
 *       400:
 *         description: Module already exists
 */
router.post("/add", createModule);

/**
 * @swagger
 * /api/module/getall:
 *   get:
 *     summary: Get all modules
 *     tags: [Module]
 *     responses:
 *       200:
 *         description: List of modules
 */
router.get("/getall", verifyToken, getModules);

/**
 * @swagger
 * /api/module/{id}:
 *   put:
 *     summary: Update module
 *     tags: [Module]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Module updated
 */
router.put("/:id", updateModule);

/**
 * @swagger
 * /api/module/{id}:
 *   delete:
 *     summary: Delete module
 *     tags: [Module]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Module deleted
 */
router.delete("/:id", deleteModule);

module.exports = router;
