// French. Machine-generated baseline. Improvements welcome - see CONTRIBUTING.md.
import type { Strings } from '../index';

export const STRINGS_FR: Strings = {
  common: {
    run: 'Exécuter',
    back: 'Retour',
    cancel: 'Annuler',
    close: 'Fermer',
    file: 'Fichier',
    created: 'Créée',
    updated: 'Modifiée',
    viewed: 'Consultée',
    createdKeyed: 'Créée ({key})',
    updatedKeyed: 'Modifiée ({key})',
    viewedKeyed: 'Consultée ({key})',
    scanAndPreview: 'Analyser et prévisualiser',
    scanningFiles: 'Analyse des fichiers…',
    doneWithErrors: 'Terminé avec {errors} erreur(s).',
  },
  commands: {
    updateCurrentFile: 'Mettre à jour les dates du fichier actuel',
    toggleAutomaticDates: 'Activer ou désactiver les dates automatiques',
    pauseAutomaticDates: 'Suspendre les dates automatiques pendant 5 minutes',
  },
  statusBar: {
    on: 'FDM : activé',
    off: 'FDM : désactivé',
    pausedWithMinutes: 'FDM : en pause ({remaining}min)',
    tooltip:
      'Frontmatter Date Manager : cliquez pour activer ou désactiver les dates automatiques',
  },
  notices: {
    inversionDetectedAndFixed:
      'Frontmatter Date Manager : des dates dans le désordre ont été détectées et corrigées. Utilisez "Trouver les dates dans le désordre" dans les paramètres pour vérifier.',
    timestampsUpdated: 'Dates mises à jour.',
    timestampsAlreadyCurrent: 'Timestamps are already up to date.',
    timestampsUpdateScheduled: 'Timestamps will update shortly.',
    ignoredExcalidraw:
      "Excalidraw drawings are excluded. Turn on 'Include Excalidraw drawings' in the plugin settings to add dates to them.",
    ignoredByFilterRule:
      "This file is excluded by a rule in 'Files and folders to skip'.",
    ignoredCanvas: 'Canvas files are not supported.',
    ignoredEmpty: 'This file is empty, so there is nothing to date.',
    ignoredUnchanged:
      'Toutes les dates sont déjà renseignées, et la note n’a pas changé depuis la dernière mise à jour.',
    ignoredNoDateKeys:
      'No date property names are configured in the plugin settings.',
    ignoredInvalidPropertyName:
      "Les noms des propriétés de date dans les paramètres du module ne sont pas valides. Chaque partie autour de '>' doit avoir un nom, par exemple meta > updated.",
    propertySkippedOnce:
      "Frontmatter Date Manager, {file} : {reason} Les autres dates sont écrites normalement. Ce message s'affiche une fois par session.",
    skippedParentNotGroup:
      '"{name}" n\'a pas été écrit : "{parent}" contient une valeur qui n\'est pas un groupe.',
    skippedSharedGroup:
      '"{name}" n\'a pas été écrit : "{parent}" est partagé avec une autre propriété par une référence YAML (& et *), et y écrire modifierait les deux.',
    skippedHoldsContainer:
      '"{name}" n\'a pas été écrit : il contient un groupe ou une liste, que le module ne remplace jamais.',
    skippedInvalidName:
      "\"{name}\" n'est pas un nom de propriété valide : chaque partie autour de '>' doit avoir un nom. Corrigez-le dans les paramètres du module.",
    ignoredInvalidFileTimes:
      "The file's creation or modification time could not be read.",
    ignoredNotMarkdown: 'Only Markdown notes get date properties.',
    excalidrawHasUnsavedChanges:
      'The drawing has unsaved changes - dates will update after Excalidraw saves it.',
    failedToUpdateWithReason: 'Échec de la mise à jour des dates : {reason}',
    failedToUpdate: 'Échec de la mise à jour des dates.',
    automaticDatesOn: 'Dates automatiques activées.',
    automaticDatesOff:
      'Dates automatiques désactivées. Les dates ne changent désormais que via la palette de commandes et les outils groupés.',
    automaticDatesPausedForMinutes:
      'Dates automatiques suspendues pendant {minutes} minutes. Elles reprendront automatiquement.',
    automaticDatesResumed:
      'Frontmatter Date Manager : dates automatiques reprises.',
    nothingToPause:
      'Les dates automatiques sont désactivées, il n’y a donc rien à suspendre.',
    automaticDatesOffSkipped:
      'Les dates automatiques sont désactivées, cette note n’a donc pas été mise à jour.',
    ignoredJustArrived:
      'Cette note vient d’arriver d’un autre appareil. Écrire une date maintenant pourrait effacer du texte encore en cours de saisie là-bas. Réessayez dans une minute.',
    syncedNoteKeptDate:
      'Frontmatter Date Manager, {file} : cette note a été modifiée sur un autre appareil, mais la date de cette modification n’y figure pas. Pour l’ajouter, exécutez la commande « {command} ».',
    syncNotRecognized:
      'Frontmatter Date Manager ne reconnaît pas les notes qui arrivent par Obsidian Sync dans cette version d’Obsidian. Pour ne pas perdre de texte, désactivez les dates automatiques sur les appareils où vous ne modifiez pas de notes et signalez-le à l’auteur du plugin.',
    malformedFrontmatter:
      'Échec de Frontmatter Date Manager\nPropriétés mal formées dans ce fichier : {filePath}\n\n{message}',
  },
  bulkChrome: {
    summaryWillChange: '{changed} fichier(s) seront modifiés',
    summarySkipped: '{skipped} ignorés',
    summaryErrors: '{errors} erreur(s)',
    pagerPrev: 'Précédent',
    pagerNext: 'Suivant',
    pageInfo: 'Page {current} sur {total}',
    downloadFullPreview: 'Télécharger l’aperçu complet',
    downloadThisList: 'Télécharger cette liste',
    downloadSuccess:
      '{count} ligne(s) téléchargées sous {filename} dans votre dossier de téléchargements.',
    downloadFailed: 'Impossible de télécharger le fichier d’aperçu.',
    failureColumnError: 'Erreur',
    skippedColumnReason: 'Raison',
    skippedTableIntro:
      '{count} note(s) ont été ignorées et laissées inchangées :',
    valuesWillNotBeWrittenIntro:
      'Valeurs qui ne seront pas écrites : {count}. Le reste de chaque note le sera :',
    valuesNotWrittenIntro:
      'Valeurs non écrites : {count}. Le reste de chaque note a été écrit :',
    invalidPropertyNames:
      "Nom de propriété non valide : {names}. Chaque partie autour de '>' doit avoir un nom - corrigez-le dans les paramètres du module.",
    skippedUnsavedChanges:
      'La note contient des modifications non enregistrées dans un éditeur ouvert. Enregistrez-la ou fermez-la, puis lancez un nouvel aperçu.',
    skippedJustArrived:
      'Obsidian Sync vient d’apporter cette note d’un autre appareil ou s’apprête à le faire. Écrire maintenant pourrait effacer du texte encore en cours de saisie là-bas. Lancez un nouvel aperçu dans une minute.',
    skippedExcalidrawUnsaved:
      'The Excalidraw drawing has unsaved changes or is busy saving. Save or close it, then run a new preview.',
    progressCounter: '{count}/{max}',
  },
  settings: {
    validation: {
      propertyNameRequired: 'Saisissez un nom de propriété.',
      counterNameCollision:
        'Ce nom est déjà utilisé par une autre propriété ci-dessus.',
      invalidPath:
        "Chaque partie autour de '>' doit avoir un nom, par exemple meta > updated.",
      dateNameCollision: 'Une autre date de ce module utilise déjà ce nom.',
      nestingConflict:
        "Ce nom et un autre nom de propriété de ce module sont imbriqués l'un dans l'autre (comme meta et meta > updated). Utilisez des noms qui ne se contiennent pas.",
    },
    description: {
      syncIntro:
        'Les services de synchronisation, les outils de sauvegarde et d’autres modules réécrivent souvent les fichiers sans changer leur contenu - ce qui réinitialise les dates du fichier sur le disque. Il devient alors impossible de savoir quand vous avez réellement modifié une note pour la dernière fois.',
      pluginIntro:
        'Ce module écrit les dates de création et de dernière modification directement dans les propriétés de chaque note, et détecte les vrais changements en comparant le contenu, afin que vos dates reflètent les modifications réelles - et non les artefacts de synchronisation.',
    },
    dates: {
      enableNoneHint:
        'Activez au moins une date ci-dessus pour configurer le module.',
      dotHint:
        "Il s'agit d'une seule propriété avec un point dans son nom. Pour la placer dans un groupe, utilisez plutôt '>', par exemple meta > updated.",
      automatic: {
        name: 'Dates automatiques',
        desc: 'Laissez le module maintenir automatiquement les dates ci-dessous à jour : la date de création est ajoutée lors de la première modification d’une note, la date de dernière modification à chaque modification, et la date de dernière ouverture lorsque vous ouvrez une note. Lorsque désactivé, les dates ne changent que via la commande "Mettre à jour les dates du fichier actuel" et les outils groupés.',
        offHint:
          'Les dates automatiques sont désactivées, les dates ci-dessus ne sont donc pas ajoutées ni mises à jour automatiquement. Activez "Dates automatiques" ci-dessus, ou utilisez la commande "Mettre à jour les dates du fichier actuel" ou les outils groupés.',
      },
      created: {
        enableName: 'Suivre la date de création',
        enableDesc:
          'Ajouter une date de création aux notes qui n’en ont pas encore. Elle est ajoutée lors de la première modification de la note.',
        propertyName: 'Propriété de création',
        propertyDesc:
          "Nom de la propriété où la date de création est enregistrée. Pour la placer dans un groupe, séparez les niveaux par '>', par exemple meta > created.",
        propertyPlaceholder: 'Created',
      },
      updated: {
        enableName: 'Suivre la date de dernière modification',
        enableDesc:
          'Mettre à jour cette date chaque fois que vous modifiez la note.',
        propertyName: 'Propriété de modification',
        propertyDesc:
          "Nom de la propriété où la date de dernière modification est enregistrée. Pour la placer dans un groupe, séparez les niveaux par '>', par exemple meta > updated.",
        propertyPlaceholder: 'Updated',
      },
      updateCount: {
        enableName: 'Compter les modifications',
        enableDesc:
          'Ajouter une propriété numérique qui augmente de un chaque fois que vous modifiez une note. Un décompte d’activité approximatif, pas un historique exact.',
        propertyName: 'Propriété du nombre de modifications',
        propertyDesc:
          "Nom de la propriété où le nombre de modifications est enregistré. Pour la placer dans un groupe, séparez les niveaux par '>', par exemple meta > edits.",
      },
      renameAsEdit: {
        enableName: 'Compter un renommage comme une modification',
        enableDesc:
          'Renommer une note dans Obsidian sur cet appareil met à jour sa date de dernière modification, comme une modification du texte. La déplacer dans un autre dossier sans changer son nom ne compte pas. Si Obsidian demande s’il faut mettre à jour les liens, la date apparaît après votre réponse. Avec un délai de 0 pour les nouveaux fichiers, le premier nom d’une nouvelle note compte aussi. Vérifié sur ordinateur, pas encore sur téléphone.',
      },
      viewed: {
        enableName: 'Suivre la date de dernière ouverture',
        enableDesc: 'Enregistrer la date à chaque ouverture de la note.',
        propertyName: 'Propriété de consultation',
        propertyDesc:
          "Nom de la propriété où la date de dernière ouverture est enregistrée. Pour la placer dans un groupe, séparez les niveaux par '>', par exemple meta > viewed.",
        propertyPlaceholder: 'Viewed',
      },
    },
    formatting: {
      heading: 'Format des dates',
      dateFormat: {
        name: 'Format de date',
        desc: 'Comment les dates et heures sont écrites dans vos notes.',
        formatCodesLink: 'Voir les codes de format disponibles',
        currentlyPreview: 'Actuellement : {preview}',
        invalidWithHint: 'Format invalide. {hint}',
        invalidFormat: 'Chaîne de format de date invalide.',
        obsidianDefault:
          "Format Obsidian par défaut : yyyy-MM-dd'T'HH:mm:ss (date et heure, fuseau horaire local)",
      },
      timezone: {
        name: 'Fuseau horaire',
        desc: 'Fuseau horaire utilisé lors de l’écriture des dates. Laissez vide pour utiliser le fuseau horaire de votre appareil ({localTz}).',
        placeholder: 'Local ({localTz})',
        resetTooltip: 'Réinitialiser sur le fuseau horaire local',
        invalidTimezone: 'Nom de fuseau horaire inconnu.',
      },
      numberProperties: {
        name: 'Enregistrer les dates en chiffres sans guillemets',
        desc: 'Si votre format de date ne contient que des chiffres (comme un horodatage unix), l’écrire comme un nombre simple (updated: 1712930400) plutôt que comme du texte entre guillemets (updated: "1712930400"). Sans effet si votre format contient des tirets ou des deux-points.',
      },
    },
    behavior: {
      heading: 'Comportement',
      statusBarMode: {
        name: 'Indicateur de la barre d’état',
        desc: 'Quand afficher dans la barre d’état si les dates automatiques sont activées. Cliquez sur l’indicateur pour les activer ou les désactiver. La barre d’état n’est pas disponible sur mobile.',
        optionAlways: 'Toujours',
        optionWhenInactive: 'Seulement si désactivées ou en pause',
        optionNever: 'Jamais',
      },
      minSeconds: {
        name: 'Secondes minimum entre les mises à jour',
        desc: 'Évite de mettre à jour la date trop souvent pendant que vous tapez ou passez d’une note à l’autre.',
      },
      trackExcalidraw: {
        name: 'Include Excalidraw drawings',
        desc: 'Add dates to Excalidraw drawings like to any note. A drawing is never written to while it has unsaved changes, and the last-opened date is never written to drawings. Rename key and Reformat dates always cover every note.',
      },
      changeDetection: {
        name: 'Détection des changements (hachage du contenu)',
        desc: 'Une fois activée, la date de dernière modification n’est écrite que lorsque le contenu de la note change réellement - cela évite les fausses mises à jour des modules de synchronisation.',
      },
      hashTrackingMode: {
        name: 'Ce qui compte comme un changement',
        desc: 'Quelle partie d’une note compte comme un changement. "Corps seulement" - modifier les propriétés (étiquettes, alias, etc.) ne mettra pas la date à jour. "Propriétés seulement" - modifier le texte de la note ne mettra pas la date à jour. "Les deux" - toute modification met la date à jour.',
        optionBody: 'Corps de la note seulement (par défaut)',
        optionFrontmatter: 'Propriétés seulement',
        optionBoth: 'Corps et propriétés',
        changedNotice:
          'Mode de suivi modifié. Reconstruisez le cache de hachage (dans les opérations groupées) pour que les dates restent exactes.',
      },
      excludeKeys: {
        name: 'Ignorer ces propriétés',
        desc: 'Modifier ces propriétés ne mettra pas la date à jour. Vous pouvez en ajouter plusieurs à la fois, séparées par des virgules. Les propriétés created, updated et viewed sont toujours ignorées automatiquement.',
        placeholder: 'Nom de propriété comme tags',
        addTooltip: 'Ajouter une propriété',
        listHeading: 'Propriétés ignorées',
        emptyState: 'Aucune propriété ignorée.',
      },
    },
    filterRules: {
      name: 'Fichiers et dossiers à ignorer',
      pageDesc:
        'Choisissez les fichiers ou dossiers qui ne reçoivent jamais de mise à jour automatique des dates.',
      ruleCount: 'Règles : {count}',
      descIntro:
        'Choisissez les fichiers ou dossiers à laisser tranquilles (pas de mise à jour automatique des dates). ',
      descOnePerLine: 'Un motif par ligne. Les lignes commençant par ',
      descCommentsAre: ' sont des commentaires. Commencez une ligne par ',
      descAddBack: ' pour réintégrer un chemin. ',
      descLastWins: 'Si plusieurs lignes correspondent, la dernière l’emporte.',
      advancedSyntaxLink: 'Syntaxe avancée (style gitignore)',
      noRulesWarning:
        'Aucune règle définie - toutes les notes reçoivent des mises à jour automatiques des dates.',
      placeholderExcludeFolder: '# Exclure un dossier',
      placeholderExcludeByPattern: '# Exclure par motif',
      placeholderReinclude: '# Réintégrer un fichier spécifique',
      parseError: 'Ligne {lineNumber} : {message} - "{text}"',
      previewButton: 'Prévisualiser les fichiers correspondants',
      previewSummary: '{tracked} notes suivies, {excluded} notes ignorées',
      skippedFilesSummary: 'Fichiers ignorés ({excluded})',
      skippedMore: '...et {count} de plus',
      reference: {
        summary: 'Référence de syntaxe des motifs',
        sectionBasics: 'Bases de la syntaxe',
        basicsCommentDesc: 'Les lignes commençant par # sont ignorées',
        basicsBlankDesc: 'Les lignes vides sont ignorées',
        basicsExcludeDesc:
          'Exclure - les fichiers dans templates/ sont ignorés',
        basicsReincludeDesc:
          'Réintégrer - préfixez avec ! pour annuler l’exclusion',
        basicsLastWinsDesc:
          'Quand plusieurs règles correspondent, la dernière l’emporte',
        sectionExcludeFolder: 'Exclure un dossier',
        excludeFolderAllFilesDesc: 'Tous les fichiers dans templates/',
        excludeFolderSameEffectDesc:
          'Même effet (la barre oblique finale est facultative)',
        excludeFolderNestedDesc: 'Dossier imbriqué',
        sectionReinclude: 'Réintégrer (annuler une exclusion)',
        reincludeExcludeWholeDesc: 'Exclure tout le dossier',
        reincludeKeepDesc: 'Mais continuer à suivre ce fichier précis',
        sectionWildcards: 'Caractères génériques',
        wildcardStarDesc: 'N’importe quels caractères sauf /',
        wildcardDoubleStarDesc:
          'N’importe quels caractères y compris / (traverse les dossiers)',
        wildcardQuestionDesc: 'Exactement un caractère',
        sectionWildcardExamples: 'Exemples de caractères génériques',
        wildcardExCanvasRootDesc:
          'Fichiers se terminant par .canvas.md à la racine du coffre',
        wildcardExCanvasAnyDesc:
          'Fichiers se terminant par .canvas.md dans n’importe quel dossier',
        wildcardExDailyDesc: 'Fichiers comme daily/2024-01-01.md',
        wildcardExTwoCharDesc: 'Noms de fichiers à deux caractères dans notes/',
        sectionSpecificFiles: 'Fichiers spécifiques',
        specificFilesOneExactDesc: 'Un fichier précis',
        specificFilesRootDesc: 'Un fichier à la racine du coffre',
        sectionPathsWithSpaces: 'Chemins avec des espaces',
        pathsWithSpacesAsIsDesc: 'Écrivez simplement le chemin tel quel',
        pathsWithSpacesNoQuotesDesc:
          'Pas besoin de guillemets autour des espaces',
        sectionNonLatin: 'Caractères non latins',
        nonLatinCyrillicDesc: 'Nom de dossier en cyrillique',
        nonLatinChineseDesc: 'Caractères chinois',
        nonLatinFullPathDesc: 'Chemin complet non latin',
        sectionObsidianExamples: 'Exemples propres à Obsidian',
        obsidianTemplateFolderDesc: 'Dossier de modèles',
        obsidianDailyFolderDesc: 'Dossier des notes quotidiennes',
        obsidianAttachmentsDesc: 'Dossier des pièces jointes / médias',
        obsidianCanvasDesc: 'Tous les fichiers canvas',
        obsidianExcalidrawDesc:
          "Excalidraw drawings by file name (matches only the default suffix; the 'Include Excalidraw drawings' toggle is the reliable switch)",
        obsidianInboxDesc: 'Dossier boîte de réception / brouillons',
        obsidianArchiveDesc: 'Notes archivées',
        sectionAllowlist:
          'Mode liste blanche (suivre uniquement certains dossiers)',
        allowlistExcludeEverythingDesc: 'D’abord, tout exclure',
        allowlistReincludeWantedDesc:
          'Puis réintégrer uniquement ce que vous voulez',
        allowlistReincludeAnotherDesc: 'Réintégrer un autre dossier',
        emptyNote:
          'Quand ce champ est vide, toutes les notes reçoivent des mises à jour automatiques des dates.',
      },
    },
    inversions: {
      heading: 'Date de modification antérieure à la date de création',
      strategy: {
        name: 'Comment corriger les dates dans le désordre',
        desc: 'Que faire quand la date de dernière modification est antérieure à la date de création. S’applique aux modifications automatiques et définit la valeur par défaut de l’outil groupé.',
        optionDisabled: 'Ne pas corriger (détecter seulement)',
        optionCreatedToUpdated:
          'Définir la date de création sur la date de dernière modification',
        optionUpdatedToCreated:
          'Définir la date de dernière modification sur la date de création',
        optionMaxAll: 'Définir les deux sur la date la plus récente',
      },
      tolerance: {
        name: 'Ignorer les écarts minimes (secondes)',
        desc: 'Ignorer les dates dans le désordre quand l’écart est inférieur à cette valeur. Une petite valeur masque les minuscules différences d’horloge.',
      },
    },
    advanced: {
      pageName: 'Avancé',
      pageDesc: 'Options de temporisation, de cache et d’automatisation.',
      newFileDelay: {
        name: 'Délai pour les nouveaux fichiers',
        desc: 'Attendre ce nombre de millisecondes avant d’apposer une date sur une note nouvellement créée. Aide à éviter les conflits avec les modules de modèles. Mettez 0 pour désactiver.',
      },
      autoPopulateCache: {
        name: 'Remplir le cache au démarrage',
        desc: 'Au chargement du module, construire les données de détection des changements pour les notes qui n’en ont pas encore. S’exécute en arrière-plan.',
      },
      maxCacheEntries: {
        name: 'Nombre maximum d’entrées du cache',
        desc: 'Quand le cache dépasse cette limite, les entrées inutilisées les plus anciennes sont supprimées. 0 = pas de limite.',
      },
      skipRenameLinkUpdates: {
        name: "Expérimental : ne pas mettre à jour la date après le renommage d'une note",
        desc: "Expérimental. Lorsque vous renommez une note, les notes qui pointent vers elle conservent leur date actuelle au lieu d'en recevoir une nouvelle. Ne fonctionne qu'avec les liens de type [[wikilink]] et lors du renommage d'une seule note, pas d'un dossier. Dans de rares cas, une modification de votre part qui ne change qu'un lien peut ne pas mettre à jour la date. Nécessite que \"Détecter les vrais changements de contenu\" reste activé.",
      },
      postUpdateCommand: {
        name: 'Commande après mise à jour',
        desc: 'Exécuter une commande Obsidian après la mise à jour d’une date. Laissez vide pour désactiver.',
        optionNone: 'Aucune',
      },
    },
    bulk: {
      heading: 'Opérations groupées',
      populate: {
        name: 'Définir les dates à partir des dates du fichier',
        desc: 'Remplir les dates de création et de dernière modification à partir des dates de création et de modification de chaque fichier sur le disque. Idéal pour une première configuration.',
        button: 'Remplir les dates',
      },
      rename: {
        name: 'Renommer une propriété',
        desc: 'Déplacer les valeurs d’un ancien nom de propriété vers un nouveau dans toutes les notes. Utile après avoir changé un nom de propriété ci-dessus.',
        button: 'Renommer la propriété',
      },
      reformat: {
        name: 'Reformater les dates existantes',
        desc: 'Trouver les dates écrites dans un ancien format et les réécrire dans votre format actuel. Utile après avoir changé le format de date ci-dessus.',
        button: 'Reformater les dates',
      },
      findInversions: {
        name: 'Trouver les dates dans le désordre',
        desc: 'Analyser vos notes et lister celles où la date de dernière modification est antérieure à la date de création. Vous pouvez ensuite appliquer la correction choisie ci-dessus.',
        button: 'Trouver les dates dans le désordre',
      },
      rebuildCache: {
        name: 'Reconstruire le cache de hachage',
        desc: 'Recalculer les données de détection des changements (hachages du contenu) pour toutes vos notes. Utile après avoir changé ce qui compte comme un changement ci-dessus.',
        button: 'Reconstruire le cache',
      },
    },
  },
  modals: {
    populate: {
      configureTitle: 'Définir les dates à partir des dates du fichier',
      configureSubtitleLine1:
        'Remplir les dates de création et de dernière modification',
      configureSubtitleLine2:
        'à partir des dates de création et de modification de chaque fichier sur le disque.',
      modeName: 'Quelles dates définir',
      modeDesc: 'Choisissez les dates à remplir.',
      modeOptionBoth: 'Création et modification',
      modeOptionCreated: 'Dates de création seulement',
      modeOptionUpdated: 'Dates de modification seulement',
      overrideName: 'Fichiers qui ont déjà des dates',
      overrideDesc:
        'Remplir uniquement les dates manquantes, ou écraser celles qui existent.',
      overrideOptionFillMissing: 'Manquantes seulement (sûr)',
      overrideOptionOverwriteAll:
        'Tout écraser (remplace les valeurs existantes)',
      autoUpdateNoteTitle: 'Remarque sur les dates automatiques :',
      autoUpdateNoteBody:
        'Si les dates automatiques ont été activées, les dates du fichier sur le disque peuvent déjà refléter les modifications du module, et non les dates d’origine. Pour de meilleurs résultats, utilisez cette fonction avant d’activer les dates automatiques ou juste après l’installation du module.',
      warningTitleCreatedUnreliable:
        'La date de création du fichier n’est pas fiable sur certaines plateformes',
      warningTitlePlatformNote: 'Remarque sur la plateforme',
      platformMacWin: 'macOS / Windows',
      platformMacWinNote: 'date de création réelle du fichier',
      platformLinux: 'Linux',
      platformLinuxNote:
        'le système signale une date ultérieure, pas la date de création réelle',
      platformAndroid: 'Android',
      platformAndroidNote: 'dépend de l’appareil, souvent peu fiable',
      platformIos: 'iOS',
      platformIosNote: 'généralement fiable',
      platformReliable: 'Fiable',
      platformUnreliable: 'NON FIABLE',
      platformLineName: '{name}: {prefix}',
      platformYourPlatformSuffix: ' (votre plateforme)',
      syncNoteLine1:
        'Coffres synchronisés : les dates des fichiers peuvent être réinitialisées par les services de synchronisation',
      syncNoteLine2: '(Obsidian Sync, iCloud, Dropbox, Git).',
      syncNoteLine3:
        'La date de dernière modification est généralement plus fiable que la date de création.',
      recommendation:
        'Recommandation : vérifiez les résultats après l’exécution. Faites d’abord une sauvegarde.',
      overwriteWarning:
        'Cela remplacera les dates existantes dans vos notes. C’est irréversible. Faites d’abord une sauvegarde.',
      noPropertyConfigured:
        'Aucun nom de propriété configuré pour : {missing}. Vérifiez les paramètres du module.',
      previewTitle: 'Aperçu : définir les dates',
      noFilesNeedUpdating:
        'Aucun fichier à mettre à jour. Tous les fichiers éligibles ont déjà les dates demandées.',
      previewOverwriteWarning:
        'Mode écrasement : les dates existantes seront remplacées. C’est irréversible. Faites d’abord une sauvegarde.',
      settingDates: 'Définition des dates…',
      stopped: 'Arrêté.',
      doneWithErrorsSubtitle: '{processed} fichier(s) mis à jour.',
      doneTitle: 'Terminé ! {processed} fichier(s) mis à jour.',
    },
    rename: {
      configureTitle: 'Renommer une propriété',
      configureSubtitle:
        'Déplacer les valeurs d’un nom de propriété vers un autre dans toutes les notes.',
      validationEnterOld: 'Saisissez l’ancien nom de propriété pour continuer.',
      validationEnterNew:
        'Saisissez le nouveau nom de propriété pour continuer.',
      validationMustDiffer:
        'L’ancien et le nouveau nom de propriété doivent être différents.',
      oldKeyName: 'Ancien nom de propriété',
      oldKeyDesc: 'Le nom de propriété actuellement utilisé dans vos notes.',
      oldKeyPlaceholder: 'Date_created',
      newKeyName: 'Nouveau nom de propriété',
      newKeyDesc: 'Le nouveau nom de propriété à utiliser.',
      newKeyPlaceholder: 'Created',
      deleteOldName: 'Supprimer l’ancienne propriété après le renommage',
      deleteOldDesc:
        'Supprimer l’ancienne propriété après avoir copié sa valeur dans la nouvelle.',
      namesCannotBeEmpty: 'Les noms de propriété ne peuvent pas être vides.',
      previewTitle: 'Aperçu : renommer la propriété',
      noNotesUseProperty: 'Aucune note n’utilise la propriété "{oldKey}".',
      conflictWarning:
        '{conflicts} note(s) ont déjà la propriété "{newKey}". La valeur existante sera écrasée.',
      columnArrowNew: '→ {newKey}',
      deleteWarning:
        'L’ancienne propriété sera supprimée après la copie. C’est irréversible. Faites d’abord une sauvegarde.',
      renamingProperty: 'Renommage de la propriété…',
      renameStopped: 'Renommage arrêté.',
      doneWithErrorsSubtitle: '{processed} fichier(s) mis à jour.',
      doneTitle: 'Terminé ! {processed} fichier(s) mis à jour.',
    },
    reformat: {
      configureTitle: 'Uniformiser le format de date',
      configureSubtitle:
        'Analyser les valeurs de date existantes et les réécrire en utilisant le format actuel des paramètres.',
      invalidFormat: 'Format invalide',
      targetFormatName: 'Format cible',
      targetFormatDesc: '{currentFormat}',
      scopeName: 'Quels champs reformater',
      scopeDesc: 'Choisissez les dates à uniformiser.',
      scopeOptionAll: 'Toutes les dates',
      scopeOptionCreated: 'Création seulement',
      scopeOptionUpdated: 'Modification seulement',
      scopeOptionViewed: 'Consultation seulement',
      autoDetectNote:
        'Les dates sont détectées automatiquement à partir des formats courants (ISO 8601, européen, américain, dates numériques) et réécrites dans votre format actuel.',
      noPropertyConfigured:
        'Aucun nom de propriété configuré pour : {missing}. Vérifiez les paramètres du module.',
      previewTitle: 'Aperçu : uniformiser les dates',
      noChangeAmbiguous:
        'Rien à convertir pour l’instant. {ambiguousCount} date(s) peuvent se lire de deux façons et restent inchangées - choisissez un ordre jour/mois ci-dessus pour les convertir.',
      noChangeDefault:
        'Aucun fichier à reformater. Toutes les dates sont déjà au format cible ou n’ont pas pu être analysées.',
      errorWarningNoChange:
        '{errorCount} fichier(s) ont des dates qui n’ont pas pu être analysées.',
      errorWarningWillSkip:
        '{errorCount} fichier(s) ont des dates qui n’ont pas pu être analysées. Elles seront ignorées.',
      checkNote:
        'Les lignes marquées [check] peuvent se lire de deux façons - vérifiez que la nouvelle date semble correcte.',
      rewriteWarning:
        'Cela réécrit les valeurs de date existantes sur place. C’est irréversible. Faites d’abord une sauvegarde.',
      ambiguityName: 'Dates qui peuvent se lire de deux façons',
      ambiguityDesc:
        '{ambiguousCount} date(s) peuvent signifier jour en premier ou mois en premier (par exemple 01/05/2024).{detectedHint}',
      detectedHintMonthFirst: ' Votre système suggère le mois en premier.',
      detectedHintDayFirst: ' Votre système suggère le jour en premier.',
      ambiguityOptionSkip: 'Laisser les dates ambiguës inchangées',
      ambiguityOptionDmy: 'Jour en premier (01/05 = jour 1, mois 5)',
      ambiguityOptionMdy: 'Mois en premier (01/05 = mois 1, jour 5)',
      cellCouldNotRead: '{oldValue} (date illisible)',
      cellConversion: '{oldValue} → {newValue}{check}',
      cellNewValue: '{newValue}{check}',
      cellCheckSuffix: ' [check]',
      reformattingDates: 'Reformatage des dates…',
      reformatStopped: 'Reformatage arrêté.',
      doneWithErrorsSubtitle: '{processed} fichier(s) mis à jour.',
      doneTitle: 'Terminé ! {processed} fichier(s) mis à jour.',
    },
    inversions: {
      scanningTitle: 'Recherche des dates dans le désordre…',
      foundTitle: '{count} notes trouvées avec des dates dans le désordre',
      foundSubtitle:
        'Ces notes ont une date de dernière modification antérieure à la date de création. Choisissez ci-dessous comment les corriger, ou fermez pour vérifier manuellement.',
      noneFound: 'Aucune date dans le désordre trouvée.',
      strategyName: 'Comment corriger',
      strategyDesc: 'Choisissez comment corriger les dates.',
      strategyOptionDisabled: 'Ne pas corriger (vérifier seulement)',
      strategyOptionCreatedToUpdated:
        'Définir la date de création sur la date de dernière modification',
      strategyOptionUpdatedToCreated:
        'Définir la date de dernière modification sur la date de création',
      strategyOptionMaxAll: 'Définir les deux sur la date la plus récente',
      toleranceNote:
        'Les écarts inférieurs à {tolerance} secondes sont ignorés (défini dans les paramètres).',
      columnDelta: 'Δ',
      fixWarning:
        'Cela modifiera {count} notes. C’est irréversible. Faites d’abord une sauvegarde.',
      fixingDates: 'Correction des dates…',
      stopped: 'Opération groupée arrêtée.',
      fixedNotice: '{processed} note(s) corrigées.',
      doneWithErrorsSubtitle: '{processed} note(s) corrigées.',
      doneTitle:
        'Terminé ! Vous pouvez fermer cette fenêtre en toute sécurité.',
    },
    rebuildCache: {
      loadingFiles: 'Chargement des fichiers…',
      confirmTitle:
        'Reconstruire les données de détection des changements pour {count} fichiers',
      confirmSubtitle:
        'Cela recalcule les empreintes de contenu (hachages) utilisées pour détecter les vraies modifications. Vos notes ne sont pas modifiées.',
      rebuilding: 'Reconstruction…',
      stopped: 'Opération groupée arrêtée.',
      doneWithErrorsSubtitle: '{processed} fichier(s) traités.',
      doneTitle:
        'Terminé ! Vous pouvez fermer cette fenêtre en toute sécurité.',
    },
  },
};
