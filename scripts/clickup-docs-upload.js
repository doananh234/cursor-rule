#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { marked } = require('marked');

class ClickUpDocsUploader {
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

  async createFolder(folderName) {
    try {
      console.log(`Creating folder: ${folderName}`);

      const response = await fetch(`${this.baseUrlV2}/space/${this.spaceId}/folder`, {
        method: 'POST',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: folderName
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create folder: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log(`✅ Folder created: ${folderName} (ID: ${data?.id})`);
      return data?.id;
    } catch (error) {
      console.error(`❌ Error creating folder ${folderName}:`, error.message);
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
      return documents.find(doc => doc.name === documentName);
    } catch (error) {
      console.error(`❌ Error finding document ${documentName}:`, error.message);
      throw error;
    }
  }

  async createDocument(folderId, fileName, content) {
    try {
      console.log(`Creating document: ${fileName}`);
      
      const response = await fetch(`${this.baseUrlV3}/workspaces/${this.teamId}/docs`, {
        method: 'POST',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json',
          'accept': 'application/json'
        },
        body: JSON.stringify({
          parent: {
            id: folderId,
            type: 5
          },
          create_page: false,
          name: fileName.replace('.md', ''),
          visibility: 'PRIVATE'
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create document: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log(`✅ Document created: ${fileName} (ID: ${data?.id})`);

      const htmlContent = marked(content);
      
      await this.addContentToDocument(data.id, fileName, content, htmlContent);
      
      return data?.id;
    } catch (error) {
      console.error(`❌ Error creating document ${fileName}:`, error.message);
      throw error;
    }
  }

  async addContentToDocument(documentId, fileName, markdownContent, htmlContent) {
    try {
      console.log(`Adding content to document: ${fileName}`);
      
      const response = await fetch(`${this.baseUrlV3}/workspaces/${this.teamId}/docs/${documentId}/pages`, {
        method: 'POST',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json',
          'accept': 'application/json'
        },
        body: JSON.stringify({
          parent_page_id: null,
          sub_title: fileName.replace('.md', ''),
          content_format: 'text/md',
          name: fileName.replace('.md', ''),
          content: markdownContent
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to add content to document: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log(`✅ Content added to document: ${fileName} (Page ID: ${data?.id})`);
      return data?.id;
    } catch (error) {
      console.error(`❌ Error adding content to document ${fileName}:`, error.message);
      throw error;
    }
  }

  async updateDocument(documentId, fileName, content) {
    try {
      console.log(`Updating document: ${fileName}`);

      const response = await fetch(`${this.baseUrlV2}/doc/${documentId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: fileName.replace('.md', ''),
          content: content
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to update document: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log(`✅ Document updated: ${fileName} (ID: ${data?.id})`);
      return data?.id;
    } catch (error) {
      console.error(`❌ Error updating document ${fileName}:`, error.message);
      throw error;
    }
  }

  async createSubDocument(parentDocId, fileName, content) {
    try {
      console.log(`Creating sub-document: ${fileName} under parent doc ID: ${parentDocId}`);
      const response = await fetch(`${this.baseUrlV3}/workspaces/${this.teamId}/docs`, {
        method: 'POST',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json',
          'accept': 'application/json'
        },
        body: JSON.stringify({
          parent: {
            id: parentDocId,
            type: 5
          },
          create_page: true,
          name: fileName.replace('.md', ''),
          visibility: 'PRIVATE'
        })
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create sub-document: ${response.status} ${errorText}`);
      }
      const data = await response.json();
      console.log(`✅ Sub-document created: ${fileName} (ID: ${data?.id})`);
      
      const htmlContent = marked(content);
      await this.addContentToDocument(data.id, fileName, content, htmlContent);
      
      return data?.id;
    } catch (error) {
      console.error(`❌ Error creating sub-document ${fileName}:`, error.message);
      throw error;
    }
  }

  async updateSubDocument(documentId, fileName, content) {
    try {
      console.log(`Updating sub-document: ${fileName}`);

      const response = await fetch(`${this.baseUrlV2}/doc/${documentId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `${this.apiToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: fileName.replace('.md', ''),
          content: content
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to update sub-document: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log(`✅ Sub-document updated: ${fileName} (ID: ${data?.id})`);
      return data?.id;
    } catch (error) {
      console.error(`❌ Error updating sub-document ${fileName}:`, error.message);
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

  async uploadSDLCDocs() {
    try {
      console.log('🚀 Starting SDLC documentation upload to ClickUp...\n');
      console.log(`📁 Workspace name: ${this.workspaceName}`);
      
      let targetFolderId = this.folderId;
      const existingFolder = await this.findFolderByName(this.workspaceName);
      
      if (existingFolder) {
        console.log(`✅ Found existing folder: ${this.workspaceName} (ID: ${existingFolder.id})`);
        targetFolderId = existingFolder.id;
      } else {
        console.log(`📁 Creating new folder: ${this.workspaceName}`);
        targetFolderId = await this.createFolder(this.workspaceName);
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      const mainDir = this.docsPath;
      const entries = fs.readdirSync(mainDir, { withFileTypes: true });
      const files = entries.filter(e => e.isFile() && e.name.endsWith('.md')).map(e => e.name);
      const subfolders = entries.filter(e => e.isDirectory());

      console.log(`\n📄 Creating summary document...`);
      
      const summaryDocName = 'summary';
      const existingSummaryDoc = await this.findDocumentByName(targetFolderId, summaryDocName);
      let summaryDocId;
      
      if (existingSummaryDoc) {
        console.log(`✅ Found existing summary document: ${summaryDocName} (ID: ${existingSummaryDoc.id})`);
        summaryDocId = existingSummaryDoc.id;
      } else {
        console.log(`🆕 Creating new summary document: ${summaryDocName}`);
        summaryDocId = await this.createDocument(targetFolderId, `${summaryDocName}.md`, `# ${summaryDocName}`);
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      console.log(`\n📄 Processing ${files.length} root documents as pages...`);
      
      for (const file of files) {
        const filePath = path.join(mainDir, file);
        const content = await this.readMarkdownFile(filePath);
        const pageName = file.replace('.md', '');
        
        console.log(`🆕 Creating page: ${pageName} in summary document`);
        await this.addContentToDocument(summaryDocId, pageName, content, marked(content));
        
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      console.log(`\n📁 Processing ${subfolders.length} subfolders as pages...`);
      
      for (const folder of subfolders) {
        const folderPath = path.join(mainDir, folder.name);
        const subFiles = fs.readdirSync(folderPath).filter(f => f.endsWith('.md'));
        
        if (subFiles.length === 0) continue;
        
        console.log(`\n📂 Processing subfolder: ${folder.name}`);
        
        for (const subFile of subFiles) {
          const subFilePath = path.join(folderPath, subFile);
          const subContent = await this.readMarkdownFile(subFilePath);
          const pageName = `${folder.name}-${subFile.replace('.md', '')}`;
          
          console.log(`🆕 Creating page: ${pageName} in summary document`);
          await this.addContentToDocument(summaryDocId, pageName, subContent, marked(subContent));
          
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
      
      console.log('\n🎉 All SDLC documents processed successfully in ClickUp!');
      console.log(`📋 Folder ID: ${targetFolderId}`);
      console.log(`📁 Folder name: ${this.workspaceName}`);
      console.log(`📄 Summary document ID: ${summaryDocId}`);
    } catch (error) {
      console.error('\n💥 Upload failed:', error.message);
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
}

// Main execution
async function main() {
  try {
    const uploader = new ClickUpDocsUploader();
    await uploader.validateEnvironment();
    await uploader.uploadSDLCDocs();
  } catch (error) {
    console.error('💥 Script failed:', error.message);
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = ClickUpDocsUploader; 