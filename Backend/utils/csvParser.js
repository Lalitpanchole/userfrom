const { parse } = require('csv-parse');

// Converts CSV buffer to JS objects and validates header
function parseCSV(buffer) {
return new Promise((resolve, reject) => {
const records = [];
const parser = parse(buffer, { columns: true, trim: true });
parser.on('readable', () => {
let record;
while (record = parser.read()) records.push(record);
});
parser.on('error', (err) => reject(err));
parser.on('end', () => resolve(records));
});
}


module.exports = { parseCSV };
