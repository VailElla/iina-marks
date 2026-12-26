<p align="center">
  <a href="./README.md">English</a> &nbsp;·&nbsp; <a href="./README.zh-CN.md">简体中文</a> &nbsp;·&nbsp; <a href="./README.zh-TW.md">繁體中文</a> &nbsp;·&nbsp; <a href="./README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="./README.ko.md">한국어</a><br>
  <a href="./README.es.md">Español</a> &nbsp;·&nbsp; <strong>Français</strong> &nbsp;·&nbsp; <a href="./README.de.md">Deutsch</a> &nbsp;·&nbsp; <a href="./README.ru.md">Русский</a> &nbsp;·&nbsp; <a href="./README.pt-BR.md">Português</a>
</p>

# IINA Marks

Marquez un moment avec **B**, ou appuyez sur **I** et **O** pour sauvegarder une plage tout en regardant une vidéo locale dans [IINA](https://iina.io/). Ajoutez des notes plus tard et transmettez simplement le JSON ou le CSV de cette vidéo à un éditeur ou à un script.

[Téléchargez le plugin](https://github.com/VailElla/iina-marks/releases/latest/download/iina-marks.iinaplgz)

## Installer

Dans IINA Settings → Plugins, installez depuis GitHub en utilisant `VailElla/iina-marks`. Alternativement, ouvrez le fichier `.iinaplgz` téléchargé avec IINA. Activez **IINA Marks** et rouvrez votre vidéo. Testé avec IINA 1.5.2 sur Apple Silicon. Aucun outil supplémentaire n’est nécessaire.

| Clé | Action |
| --- | --- |
| B | Sauvez un point immédiatement |
| I | Démarrez une zone |
| O | Terminez la zone à une position ultérieure |
| J / K | Passer au repère précédent ou suivant, avec retour au début ou à la fin de la liste |
| Control + M | Ouvrez le panneau marques |

Appuyez sur les touches de lettres sans Shift. Toutes les actions sont disponibles dans le menu Plugin. Pour éviter les conflits avec un autre plugin, modifiez les noms de touches mpv dans les préférences du plugin ou saisissez `none`, puis redémarrez IINA.

## Revue et exportation

Cliquez sur une heure dans le menu latéral pour y accéder. **Note** remplace la note de la ligne concernée. Utilisez **×** pour supprimer une marque après confirmation. Des points peuvent être ajoutés à l’intérieur d’un intervalle. Terminez ou annulez un intervalle ouvert avant d’exporter.

Cliquez sur **JSON** ou **CSV** en bas de la barre latérale. Pour `Interview.mp4`, le plugin crée `Interview.json` ou `Interview.csv` à côté de la source. Les noms de fichiers existants reçoivent un suffixe numérique. Le répertoire doit être écriturable. Chaque export inclut le nom de fichier et uniquement les marques de ce vidéo, dans l’ordre chronologique. Utilisez JSON pour conserver le texte des notes exactement. CSV ajoute un apostrophe avant le texte de type formule pour les lecteurs de feuilles de calcul.

```json
{
  "version": 1,
  "video": "Interview.mp4",
  "unit": "seconds",
  "marks": [
    {"id":"a","type":"point","start":18.25,"end":null,"note":"Check spelling"},
    {"id":"b","type":"range","start":42.3,"end":69.8,"note":"Opening answer"}
  ]
}
```

## Stockage et confidentialité

Les marques et les séquences inachevées sont sauvegardées automatiquement dans le répertoire de données local du plugin, indexées par le chemin absolu du fichier. Déplacer ou renommer un vidéo rompt l’association. Exportez d’abord. Remplacer une vidéo au même chemin réutilise ses marques. Les exports omettent le chemin parent. Ce sont des fichiers de transfert manuel et ne peuvent pas être importés dans cette version.

Le plugin utilise l'affichage à l'écran et l'accès aux fichiers de IINA pour le stockage local et les exports. Il ne fait aucune requête réseau, n'exécute aucun commande externe et ne écrit jamais dans la vidéo. Les notes et les noms de fichiers peuvent contenir des informations privées. Examinez-les avant de les partager.

## Développement

Exécutez `node --test test.js` avec Node.js 22 ou ultérieur. Exécutez `./package.sh` sur macOS pour construire l’archive de sortie. Le plugin lui-même utilise du JavaScript et de l’HTML simples. Pour vérifier la lecture, utilisez une vidéo temporaire, marquez deux points et une plage en plein écran, ajoutez une note, rouvrez, faites la recherche et comparez les deux exports.

La convention de navigation J/K a été inspirée par [Bookmarks Pro](https://github.com/aminozuur/iina-bookmarks-pro). Ce plugin a été développé indépendamment avec OpenAI Codex. Licencié sous la [Licence MIT](LICENSE).
