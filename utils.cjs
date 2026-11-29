const base = require('./base.cjs');
const { project } = require('./typescript.cjs');

module.exports = [...base, project];
