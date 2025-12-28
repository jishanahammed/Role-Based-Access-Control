const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const swaggerUi = require("swagger-ui-express");

const dbConnect = require("./config/dbConnect");
const authRoutes = require("./routes/userRoutes");
const moduleRoutes = require("./routes/moduleRoutes");
const swaggerSpec = require("./config/swagger");

dotenv.config();
dbConnect();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/module", moduleRoutes);

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});
