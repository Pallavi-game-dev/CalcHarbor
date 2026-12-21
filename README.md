# CalcHarbor

Angular 21 CLI project with 50 standalone calculator components and Angular Router.

Use Node.js 24 and npm. Run `npm ci` on a fresh checkout, then `npm start` and open http://localhost:4200/. Run `npm test` for formula and route checks. Run `npm run build` to compile Angular, generate static entry pages under dist and create CalcHarbor-offline.html. Serve dist at the domain root with directory indexes enabled. Use the offline HTML for a double-click preview.

## Editing one calculator

For example, open src/app/calculators/sip-calculator/.

- sip-calculator.component.ts defines the standalone component.
- sip-calculator.component.html controls the page layout.
- sip-calculator.model.mjs contains the formula, fields, defaults and guide.
- sip-calculator.routes.ts loads the component and sets the page title.

src/app/app.routes.ts maps URL paths to lazy route files. The same file redirects older .html links. The shared calculator panel handles inputs, validation feedback, charts and examples. registry.mjs collects models for the directory and static build. tools.mjs holds common validation and formatting. more.mjs holds calendar arithmetic.

To add another calculator, register its model in registry.mjs, add its route in app.routes.ts and extend test.mjs. Keep the existing numeric IDs stable because several original validation rules reference them.
