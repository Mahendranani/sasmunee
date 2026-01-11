---
description: Deploy to Surge.sh
---

# Deploy to Surge.sh

This workflow deploys the React application to Surge.sh.

## Steps

1. Install Surge globally (if not already installed)
```bash
npm install -g surge
```

2. Build the production version of the app
// turbo
```bash
npm run build
```

3. Deploy to Surge.sh
```bash
surge ./build
```

## Notes
- Surge will prompt you to create an account or login if you haven't already
- You can specify a custom domain by adding it after the build path: `surge ./build your-domain.surge.sh`
- The build folder contains the static files that will be deployed
