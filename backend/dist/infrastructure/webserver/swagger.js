"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupSwagger = setupSwagger;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Photo Album API',
            version: '1.0.0',
            description: 'API para gestión de álbumes de fotos con Cloudinary',
        },
        servers: [
            {
                url: 'http://localhost:3001/api',
                description: 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                cookieAuth: {
                    type: 'apiKey',
                    in: 'cookie',
                    name: 'accessToken',
                },
            },
        },
    },
    apis: [
        './src/infrastructure/webserver/routes/*.ts', // rutas documentadas
        './src/interfaces/controllers/*.ts', // controladores con anotaciones
    ],
};
const swaggerSpec = (0, swagger_jsdoc_1.default)(options);
function setupSwagger(app) {
    // Ruta para la documentación
    app.use('/api/docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerSpec));
    // Redirigir la raíz a la documentación
    app.get('/', (_req, res) => {
        res.redirect('/api/docs');
    });
    // Ruta para obtener el JSON de Swagger (útil para testing)
    app.get('/api/docs.json', (_req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.send(swaggerSpec);
    });
}
//# sourceMappingURL=swagger.js.map