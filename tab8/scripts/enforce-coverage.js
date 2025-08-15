const fs = require('fs');

const threshold = parseInt(process.argv[2] || '80', 10);

try {
	const report = JSON.parse(fs.readFileSync('./coverage/coverage-summary.json', 'utf8'));
	const pct = report.total.lines.pct;
	if (pct < threshold) {
		console.error(`Coverage ${pct}% < ${threshold}%`);
		process.exit(1);
	} else {
		console.log(`Coverage ${pct}% >= ${threshold}%`);
	}
} catch (e) {
	console.error('Coverage report not found or invalid');
	process.exit(1);
}