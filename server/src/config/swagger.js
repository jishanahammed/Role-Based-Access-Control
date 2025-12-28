const swaggerJSDoc = require("swagger-jsdoc");
const path = require("path");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "User API",
            version: "1.0.0",
            description: "Express MongoDB User API",
        },
        servers: [
            {
                url: "http://localhost:7000",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT", // optional, just for display
                },
            },
        },
        security: [
            { bearerAuth: [] } // applies Bearer token globally to all routes
        ],
    },

    apis: [path.join(__dirname, "../routes/*.js")], // path to route files
};

module.exports = swaggerJSDoc(options);
