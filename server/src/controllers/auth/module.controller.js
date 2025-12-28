const Module = require("../../models/auth/ModuleModel");

// ➕ Create Module
const createModule = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ message: "Module name is required" });
        }

        const exists = await Module.findOne({ name });
        if (exists) {
            return res.status(400).json({ message: "Module already exists" });
        }

        const module = await Module.create({ name });

        res.status(201).json({
            message: "Module created successfully",
            data: module,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✏️ Update Module
const updateModule = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        const module = await Module.findByIdAndUpdate(
            id,
            { name },
            { new: true }
        );

        if (!module) {
            return res.status(404).json({ message: "Module not found" });
        }

        res.status(200).json({
            message: "Module updated successfully",
            data: module,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ❌ Delete Module
const deleteModule = async (req, res) => {
    try {
        const { id } = req.params;

        const module = await Module.findByIdAndDelete(id);

        if (!module) {
            return res.status(404).json({ message: "Module not found" });
        }

        res.status(200).json({
            message: "Module deleted successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 📄 Get Module List
const getModules = async (req, res) => {
    try {
        const modules = await Module.find().sort({ createdAt: -1 });

        res.status(200).json({
            total: modules.length,
            data: modules,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createModule,
    updateModule,
    deleteModule,
    getModules,
};
