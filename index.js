#!/usr/bin/env node

import { execSync } from 'child_process'
import fs from 'fs'
import os from 'os'
import path from 'path'

// Temp folder to clone repo
const tmpDir = path.join(os.tmpdir(), `devtify-rule-${Date.now()}`)

// Your private Git repo (must use SSH)
const gitRepo = 'git@gitlab.com:devtify/base-project/cursor-rules.git'

console.log('🚀 Cloning private rules repo...')
try {
  execSync(`git clone ${gitRepo} ${tmpDir}`, { stdio: 'inherit' })
} catch (err) {
  console.error('❌ Failed to clone repo. Ensure you have SSH access.')
  process.exit(1)
}

// Function to copy directory recursively
function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true })
  }
  
  const items = fs.readdirSync(src)
  items.forEach(item => {
    const srcPath = path.join(src, item)
    const destPath = path.join(dest, item)
    
    if (fs.statSync(srcPath).isDirectory()) {
      copyDirectory(srcPath, destPath)
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  })
}

// Directories to copy from the repo
const directoriesToCopy = [
  { src: '.cursor', dest: '.cursor' },
  { src: '.vscode', dest: '.vscode' },
  { src: 'docs', dest: 'docs' }
]

console.log('📦 Copying configuration and documentation to current directory...')

directoriesToCopy.forEach(({ src, dest }) => {
  const srcPath = path.join(tmpDir, src)
  const destPath = path.join(process.cwd(), dest)
  
  if (fs.existsSync(srcPath)) {
    console.log(`📁 Copying ${src}/ directory...`)
    copyDirectory(srcPath, destPath)
  } else {
    console.log(`⚠️  ${src}/ directory not found in repo, skipping...`)
  }
})

// Clean up temp directory
console.log('🧹 Cleaning up temporary files...')
fs.rmSync(tmpDir, { recursive: true, force: true })

console.log('✅ Configuration and documentation initialized successfully.')
