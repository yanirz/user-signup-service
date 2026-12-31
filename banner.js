const template = require("lodash/template");

module.exports = (source, data) => template(source)(data);
