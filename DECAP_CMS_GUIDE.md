# Configuration Decap CMS pour Gauche Populaire

## 🚀 Démarrage rapide

### 1. Authentification GitHub (une seule fois)

Accédez à: **`https://populaire.gauche-mx.org/admin/`**

Vous serez redirigé vers GitHub pour authentifier. Acceptez l'accès.

> **⚠️ Important**: Vous devez être propriétaire ou collaborateur du repository GitHub pour accéder à l'interface d'administration.

### 2. Interface d'administration

Une fois authentifié, vous verrez:
- **Collections** (menu à gauche): Articles
- **Formulaire d'édition** au centre
- **Aperçu** à droite

### 3. Créer un nouvel article

1. Cliquez sur **"Articles"** dans le menu
2. Cliquez sur **"Nouveau article"** (bouton vert)
3. Remplissez le formulaire:
   - **Titre**: Le titre de votre article
   - **Description**: Un résumé court (1-2 phrases)
   - **Date**: Quand publier (auto-rempli à aujourd'hui)
   - **Auteur**: Votre nom (optionnel)
   - **Image**: Photo de couverture (optionnel)
   - **Contenu**: Le corps de l'article en Markdown
   - **Langue**: FR ou ES
   - **Tags**: Mots-clés pertinents
4. Cliquez **"Publier"** (bouton en haut à droite)

### 4. Après la publication

Decap CMS va:
1. Créer un fichier `.md` dans le dossier `/articles/`
2. Faire un commit sur votre branche `main`
3. Push automatiquement vers GitHub

Votre article apparaît alors instantanément sur:
- `/fr/articles.html` (si langue = FR)
- `/es/articulos.html` (si langue = ES)

---

## 📝 Format Markdown

Vos articles utilisent le format Markdown. Exemples:

```markdown
# Titre principal
## Sous-titre
**Gras** | *Italique* | ~~Barré~~

- Liste à puces
- Élément 2

1. Liste numérotée
2. Élément 2

[Lien texte](https://url.com)
![Image](https://url-image.webp)

> Citation
```

---

## 🔧 Maintenance

### Regénérer `articles.json`

Si vous modifiez manuellement les fichiers `.md`, regénérez le fichier JSON:

```bash
npm install gray-matter  # Première fois seulement
node generate-articles.js
git add articles.json
git commit -m "Mettre à jour la liste des articles"
git push
```

### Dossiers importants

```
/admin/
  ├── config.yml          ← Configuration Decap CMS
  └── index.html          ← Interface d'administration

/articles/
  └── 2026-12-30-bienvenue.md  ← Articles en Markdown

/fr/articles.html         ← Page listant les articles (FR)
/es/articulos.html        ← Page listant les articles (ES)
articles.json             ← JSON des articles (auto-généré)
```

---

## ⚙️ Configuration avancée

Fichier: `/admin/config.yml`

Vous pouvez ajouter de nouveaux champs au formulaire. Exemple - ajouter une catégorie:

```yaml
- label: "Catégorie"
  name: "category"
  widget: "select"
  options:
    - { label: "Élections", value: "elections" }
    - { label: "Société", value: "societe" }
    - { label: "Politique", value: "politique" }
```

---

## 🆘 Dépannage

### Problème: "Authentification échouée"
- Vérifiez que vous êtes le propriétaire ou collaborateur du repo
- Signalez à GitHub que l'application Decap CMS est autorisée

### Problème: Les articles n'apparaissent pas
- Vérifiez que le fichier `.md` est bien dans `/articles/`
- Vérifiez la langue (FR ou ES) dans le frontmatter
- Regénérez `articles.json`:
  ```bash
  node generate-articles.js
  ```

### Problème: Images ne s'affichent pas
- Assurez-vous que l'URL commence par `/assets/images/articles/`
- Vérifiez que l'image est bien téléchargée dans le dossier

---

## 📱 Responsive & SEO

Les pages d'articles incluent:
- ✅ Meta tags (description, og:image, etc.)
- ✅ hreflang (FR/ES)
- ✅ Sitemap prêt à être mis à jour
- ✅ Design responsive

---

## 🔐 Sécurité

- Seuls les collaborateurs GitHub peuvent publier
- Les articles sont versionnés (historique Git complet)
- Pas d'accès direct à la base de données
- Backups automatiques via Git

---

## 📚 Ressources

- [Decap CMS Docs](https://decapcms.org/docs/intro/)
- [Configuration Guide](https://decapcms.org/docs/configuration-options/)
- [Markdown Guide](https://www.markdownguide.org/)
