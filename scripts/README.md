# ClickUp Documentation Scripts

This directory contains scripts for managing SDLC documentation in ClickUp.

## Prerequisites

1. **Environment Setup**: Create a `.env` file in the `scripts/` directory with your ClickUp API token:

   ```
   CLICKUP_API_TOKEN=your_clickup_api_token_here
   ```

2. **Install Dependencies**: Run `pnpm install` in the `scripts/` directory to install required packages.

## Scripts

### 1. Upload All SDLC Documents (`clickup-docs-upload.js`)

Uploads all SDLC documents from `docs/brd/main/` to ClickUp as a single summary document with multiple pages.

**Usage:**

```bash
# Using npm script
pnpm run upload-docs

# Direct execution
node clickup-docs-upload.js
```

**What it does:**

- Creates a workspace folder in ClickUp (if it doesn't exist)
- Creates a "summary" document in the folder
- Uploads all `.md` files from `docs/brd/main/` as pages in the summary document
- Handles both root files and subfolder files

### 2. Update Specific Document (`clickup-doc-update.js`)

Updates a specific document in ClickUp. This script is useful when you've made changes to a single document and want to update it without re-uploading everything.

**Usage:**

```bash
# Using npm script
pnpm run update-doc brd.md
pnpm run update-doc technical-design-doc.md
pnpm run update-doc planning.md

# Direct execution
node clickup-doc-update.js brd.md
node clickup-doc-update.js technical-design-doc.md
```

**What it does:**

- Finds the existing workspace folder and summary document
- Checks if the specified document exists as a page in the summary document
- Updates the existing page or creates a new one if it doesn't exist
- Only updates the specified document, leaving others unchanged

## Available Documents

The following documents are available in `docs/brd/main/`:

- `brd.md` - Business Requirements Document
- `engineering.md` - Engineering Requirements
- `planning.md` - Project Planning
- `project-management.md` - Project Management
- `task.md` - Task Breakdown
- `technical-design-doc.md` - Technical Design Document
- `testing-strategy.md` - Testing Strategy
- `ui-design.md` - UI/UX Design

## Workflow

1. **Initial Setup**: Run the upload script once to create the workspace and upload all documents
2. **Regular Updates**: Use the update script when you modify specific documents
3. **Full Refresh**: Use the upload script again if you want to completely refresh all documents

## Error Handling

Both scripts include comprehensive error handling:

- Validates environment variables
- Checks for file existence
- Handles API errors gracefully
- Provides clear error messages

## Configuration

The scripts are configured to work with:

- **Space ID**: `90185587903`
- **Team ID**: `90181463532`
- **Folder ID**: `90165900577`
- **Workspace Name**: Derived from `package.json` name or defaults to "phone-call-agent"

## Troubleshooting

1. **API Token Issues**: Ensure your `CLICKUP_API_TOKEN` is valid and has the necessary permissions
2. **File Not Found**: Make sure the document exists in `docs/brd/main/` before trying to update it
3. **Workspace Not Found**: Run the upload script first to create the workspace structure
4. **Permission Errors**: Check that your API token has write permissions for the specified space

## Examples

```bash
# Upload all documents for the first time
pnpm run upload-docs

# Update a specific document after making changes
pnpm run update-doc brd.md

# Update technical design document
pnpm run update-doc technical-design-doc.md

# Check available documents
node clickup-doc-update.js
```
