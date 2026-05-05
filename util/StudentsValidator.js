const Ajv = require("ajv").default;

const schema = {
    "type": "object",
    "properties": {
        "name": {
            "type": "string",
            "pattern": "^[A-Z][a-z]*$"
        },
        "dept":{
            "type": "string",
            //"enum": ["SD", "SA", "IT", "HR", "DEV", "OPS"],
            minLength: 2,
            maxLength: 3
        }
    },
    "required":["name", "dept"],
};

const ajv = new Ajv();
module.exports = ajv.compile(schema);