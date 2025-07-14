#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { marked } = require('marked');

class ClickUpDocUpdater {
  constructor() {
    this.apiToken = process.env.CLICKUP_API_TOKEN;
    this.spaceId = process.env.CLICKUP_TEAM_ID;
    this.teamId = process.env.CLICKUP_TEAM_ID;
    this.folderId = process.env.CLICKUP_FOLDER_ID;
    this.baseUrlV2 = 'https://api.clickup.com/api/v2';
    this.baseUrlV3 = 'https://api.clickup.com/api/v3';
    this.docsPath = path.join(__dirname, '../docs/brd/main');
    this.workspaceName = this.getWorkspaceName();

    if (!this.apiToken) {
      throw new Error('CLICKUP_API_TOKEN not found in environment variables');
    }
  }

  getWorkspaceName() {
    const packageJsonPath = path.join(__dirname, '../package.json');
    if (fs.existsSync(packageJsonPath)) {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      return packageJson.name || 'brd';
    }
    return 'brd';
  }

  async getFolders() {
    try {
      const response = await fetch(`${this.baseUrlV2}/space/${this.spaceId}/folder`, {
        method: 'GET',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get folders: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data.folders || [];
    } catch (error) {
      console.error(`❌ Error getting folders:`, error.message);
      throw error;
    }
  }

  async findFolderByName(folderName) {
    try {
      const folders = await this.getFolders();
      return folders.find(folder => folder.name?.toLowerCase?.() === folderName.toLowerCase() || folder.name?.toLowerCase?.() === folderName?.toLowerCase?.() + 's');
    } catch (error) {
      console.error(`❌ Error finding folder ${folderName}:`, error.message);
      throw error;
    }
  }

  async getDocuments(folderId) {
    try {
      const response = await fetch(`${this.baseUrlV2}/folder/${folderId}`, {
        method: 'GET',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get documents: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data.docs || [];
    } catch (error) {
      console.error(`❌ Error getting documents:`, error.message);
      throw error;
    }
  }

  async findDocumentByName(folderId, documentName) {
    try {
      const documents = await this.getDocuments(folderId);
      console.log(documents);
      return documents.find(doc => doc.name?.toLowerCase?.()?.trim?.() === documentName.toLowerCase?.()?.trim?.());
    } catch (error) {
      console.error(`❌ Error finding document ${documentName}:`, error.message);
      throw error;
    }
  }

  async getDocumentPages(documentId) {
    try {
      const response = await fetch(`${this.baseUrlV3}/workspaces/${this.teamId}/docs/${documentId}/pages`, {
        method: 'GET',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get document pages: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data.pages || [];
    } catch (error) {
      console.error(`❌ Error getting document pages:`, error.message);
      throw error;
    }
  }

  async findPageByName(documentId, pageName) {
    try {
      const pages = await this.getDocumentPages(documentId);
      return pages.find(page => page.name === pageName);
    } catch (error) {
      console.error(`❌ Error finding page ${pageName}:`, error.message);
      throw error;
    }
  }

  async updatePage(documentId, pageId, pageName, content) {
    try {
      console.log(`Updating page: ${pageName} in document ${documentId}`);

      const response = await fetch(`${this.baseUrlV3}/workspaces/${this.teamId}/docs/${documentId}/pages/${pageId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: pageName,
          content: content,
          content_format: 'text/md'
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to update page: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log(`✅ Page updated: ${pageName} (Page ID: ${data?.id})`);
      return data?.id;
    } catch (error) {
      console.error(`❌ Error updating page ${pageName}:`, error.message);
      throw error;
    }
  }

  async createPage(documentId, pageName, content) {
    try {
      console.log(`Creating page: ${pageName} in document ${documentId}`);

      const response = await fetch(`${this.baseUrlV3}/workspaces/${this.teamId}/docs/${documentId}/pages`, {
        method: 'POST',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          parent_page_id: null,
          sub_title: pageName,
          content_format: 'text/md',
          name: pageName,
          content: content
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create page: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log(`✅ Page created: ${pageName} (Page ID: ${data?.id})`);
      return data?.id;
    } catch (error) {
      console.error(`❌ Error creating page ${pageName}:`, error.message);
      throw error;
    }
  }

  async readMarkdownFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return content;
    } catch (error) {
      console.error(`❌ Error reading file ${filePath}:`, error.message);
      throw error;
    }
  }

  async updateSpecificDoc(fileName) {
    try {
      console.log('🚀 Starting specific document update to ClickUp...\n');
      console.log(`📁 Workspace name: ${this.workspaceName}`);
      console.log(`📄 Target file: ${fileName}\n`);
      
      // Find the workspace folder
      const existingFolder = await this.findFolderByName(this.workspaceName);
      
      if (!existingFolder) {
        throw new Error(`Folder '${this.workspaceName}' not found in ClickUp. Please run the upload script first.`);
      }

      console.log(`✅ Found workspace folder: ${this.workspaceName} (ID: ${existingFolder.id})`);

      // Find the summary document
      const summaryDocName = 'summary';
      const existingSummaryDoc = await this.findDocumentByName(existingFolder.id, summaryDocName);
      
      if (!existingSummaryDoc) {
        throw new Error(`Summary document not found. Please run the upload script first.`);
      }

      console.log(`✅ Found summary document: ${summaryDocName} (ID: ${existingSummaryDoc.id})`);

      // Check if file exists locally
      const filePath = path.join(this.docsPath, fileName);
      if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
      }

      // Read the file content
      const content = await this.readMarkdownFile(filePath);
      const pageName = fileName.replace('.md', '');

      // Check if page exists in the document
      const existingPage = await this.findPageByName(existingSummaryDoc.id, pageName);

      if (existingPage) {
        console.log(`✅ Found existing page: ${pageName} (ID: ${existingPage.id})`);
        console.log(`🔄 Updating page content...`);
        await this.updatePage(existingSummaryDoc.id, existingPage.id, pageName, content);
      } else {
        console.log(`🆕 Page not found, creating new page: ${pageName}`);
        await this.createPage(existingSummaryDoc.id, pageName, content);
      }
      
      console.log('\n🎉 Document update completed successfully!');
      console.log(`📋 Folder ID: ${existingFolder.id}`);
      console.log(`📄 Summary document ID: ${existingSummaryDoc.id}`);
      console.log(`📝 Updated page: ${pageName}`);
    } catch (error) {
      console.error('\n💥 Update failed:', error.message);
      process.exit(1);
    }
  }

  async validateEnvironment() {
    console.log('🔍 Validating environment...');

    if (!this.apiToken) {
      throw new Error('CLICKUP_API_TOKEN is not set in environment variables');
    }

    if (!fs.existsSync(this.docsPath)) {
      throw new Error(`Docs path does not exist: ${this.docsPath}`);
    }

    console.log('✅ Environment validation passed\n');
  }

  showUsage() {
    console.log('📖 Usage:');
    console.log('  node clickup-doc-update.js <filename>');
    console.log('');
    console.log('📝 Examples:');
    console.log('  node clickup-doc-update.js brd.md');
    console.log('  node clickup-doc-update.js technical-design-doc.md');
    console.log('  node clickup-doc-update.js planning.md');
    console.log('');
    console.log('📁 Available files in docs/brd/main/:');
    const mainDir = this.docsPath;
    if (fs.existsSync(mainDir)) {
      const entries = fs.readdirSync(mainDir, { withFileTypes: true });
      const files = entries.filter(e => e.isFile() && e.name.endsWith('.md')).map(e => e.name);
      files.forEach(file => console.log(`  - ${file}`));
    }
  }
}

// Main execution
async function main() {
  try {
    const updater = new ClickUpDocUpdater();
    
    // Check if filename is provided
    const fileName = process.argv[2];
    
    if (!fileName) {
      console.log('❌ No filename provided\n');
      updater.showUsage();
      process.exit(1);
    }

    // Validate that the file has .md extension
    if (!fileName.endsWith('.md')) {
      console.log('❌ File must have .md extension\n');
      updater.showUsage();
      process.exit(1);
    }

    await updater.validateEnvironment();
    await updater.updateSpecificDoc(fileName);
  } catch (error) {
    console.error('💥 Script failed:', error.message);
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = ClickUpDocUpdater; 