## cdk-workshop-hitcounter-api

CDK TypeScript sample (follow-along from the CDK workshop).  
This project demonstrates a small CDK app that provisions:

- A Lambda function that returns a greeting: [`lambda/hello.js`](lambda/hello.js) (`hello.handler`)
- A reusable `HitCounter` construct that records hits in DynamoDB and forwards requests to the downstream Lambda: [`lib/hitcounter.ts`](lib/hitcounter.ts) — see [`HitCounter`](lib/hitcounter.ts) and [`HitCounterProps`](lib/hitcounter.ts)
- An API Gateway that exposes the hit-counting Lambda via the stack [`CdkWorkshopStack`](lib/cdk-workshop-stack.ts)

Repository structure (relevant files)
- Stack and construct: [`lib/cdk-workshop-stack.ts`](lib/cdk-workshop-stack.ts), [`lib/hitcounter.ts`](lib/hitcounter.ts)  
- Lambda handlers: [`lambda/hello.js`](lambda/hello.js), [`lambda/hitcounter.js`](lambda/hitcounter.js)  
- Tests: [`test/cdk-workshop.test.ts`](test/cdk-workshop.test.ts)  
- Project config: [`package.json`](package.json), [`tsconfig.json`](tsconfig.json)

Quick start
1. Install deps:
   npm install

2. Build:
   npm run build

3. Run tests:
   npm run test

4. CDK:
   - synth: npx cdk synth
   - deploy: npx cdk deploy

Notes
- The stack wiring is implemented in [`CdkWorkshopStack`](lib/cdk-workshop-stack.ts).
- The `HitCounter` construct packages the hit-counter Lambda from the `lambda/` folder; see [`lib/hitcounter.ts`](lib/hitcounter.ts) and the runtime handler in [`lambda/hitcounter.js`](lambda/hitcounter.js).
- The repo uses TypeScript with emitted declaration files (.d.ts) and JS compiled outputs under `lib/` for local/CI use.

References
- Stack: [`CdkWorkshopStack`](lib/cdk-workshop-stack.ts)  
- Construct: [`HitCounter`](lib/hitcounter.ts) / [`HitCounterProps`](lib/hitcounter.ts)  
- Lambda handlers: [`lambda/hello.js`](lambda/hello.js),