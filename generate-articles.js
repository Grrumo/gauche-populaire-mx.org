#!/usr/bin/env node
/**
 * Script pour générer articles.json à partir des fichiers markdown
 * Usage: node generate-articles.js
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const articlesDir = path.join(__dirname, 'articles');
const outputFile = path.join(__dirname, 'articles.json');

function getArticles() {
  if (!fs.existsSync(articlesDir)) {
    console.log('Le dossier articles n\'existe pas');
    return [];
  }

  const files = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'));

  return files.map(file => {
    const content = fs.readFileSync(path.join(articlesDir, file), 'utf8');
    const { data, content: body } = matter(content);

    return {
      slug: file.replace('.md', ''),
      title: data.title || 'Sans titre',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
      author: data.author || 'Équipe Gauche Populaire',
      image: data.image || '',
      language: data.language || 'fr',
      tags: data.tags || [],
      excerpt: body.substring(0, 200).trim() + '...',
      body: body.trim()
    };
  }).sort((a, b) => new Date(b.date) - new Date(a.date));
}

function generateJSON() {
  const articles = getArticles();
  fs.writeFileSync(outputFile, JSON.stringify(articles, null, 2), 'utf8');
  console.log(`✓ ${articles.length} articles générés dans articles.json`);
}

generateJSON();
