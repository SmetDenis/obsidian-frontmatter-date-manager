// Italian. Machine-generated baseline. Improvements welcome - see CONTRIBUTING.md.
import type { Strings } from '../index';

export const STRINGS_IT: Strings = {
  common: {
    run: 'Esegui',
    back: 'Indietro',
    cancel: 'Annulla',
    close: 'Chiudi',
    file: 'File',
    created: 'Creato',
    updated: 'Aggiornato',
    viewed: 'Visualizzato',
    createdKeyed: 'Creato ({key})',
    updatedKeyed: 'Aggiornato ({key})',
    viewedKeyed: 'Visualizzato ({key})',
    scanAndPreview: 'Scansiona e mostra anteprima',
    scanningFiles: 'Scansione dei file…',
    doneWithErrors: 'Completato con {errors} errore/i.',
  },
  commands: {
    updateCurrentFile: 'Aggiorna le date del file corrente',
    toggleAutomaticDates: 'Attiva o disattiva le date automatiche',
    pauseAutomaticDates: 'Sospendi le date automatiche per 5 minuti',
  },
  statusBar: {
    on: 'FDM: attivato',
    off: 'FDM: disattivato',
    pausedWithMinutes: 'FDM: in pausa ({remaining}m)',
    tooltip:
      'Frontmatter Date Manager: fai clic per attivare o disattivare le date automatiche',
  },
  notices: {
    inversionDetectedAndFixed:
      'Frontmatter Date Manager: sono state rilevate e corrette date in ordine errato. Usa "Trova date in ordine errato" nelle impostazioni per verificarle.',
    timestampsUpdated: 'Date aggiornate.',
    timestampsAlreadyCurrent: 'Timestamps are already up to date.',
    timestampsUpdateScheduled: 'Timestamps will update shortly.',
    ignoredExcalidraw:
      "Excalidraw drawings are excluded. Turn on 'Include Excalidraw drawings' in the plugin settings to add dates to them.",
    ignoredByFilterRule:
      "This file is excluded by a rule in 'Files and folders to skip'.",
    ignoredCanvas: 'Canvas files are not supported.',
    ignoredEmpty: 'This file is empty, so there is nothing to date.',
    ignoredUnchanged:
      'Tutte le date sono già compilate e la nota non è cambiata dall’ultimo aggiornamento.',
    ignoredNoDateKeys:
      'No date property names are configured in the plugin settings.',
    ignoredInvalidPropertyName:
      "I nomi delle proprietà data nelle impostazioni del plugin non sono validi. Ogni parte attorno a '>' deve avere un nome, per esempio meta > updated.",
    propertySkippedOnce:
      'Frontmatter Date Manager, {file}: {reason} Le altre date vengono scritte come sempre. Questo messaggio viene mostrato una volta per sessione.',
    skippedParentNotGroup:
      '"{name}" non è stato scritto: "{parent}" contiene un valore che non è un gruppo.',
    skippedSharedGroup:
      '"{name}" non è stato scritto: "{parent}" è condiviso con un\'altra proprietà tramite un riferimento YAML (& e *), e scriverci modificherebbe entrambe.',
    skippedHoldsContainer:
      '"{name}" non è stato scritto: contiene un gruppo o un elenco, che il plugin non sostituisce mai.',
    skippedInvalidName:
      '"{name}" non è un nome di proprietà valido: ogni parte attorno a \'>\' deve avere un nome. Correggilo nelle impostazioni del plugin.',
    ignoredInvalidFileTimes:
      "The file's creation or modification time could not be read.",
    ignoredNotMarkdown: 'Only Markdown notes get date properties.',
    excalidrawHasUnsavedChanges:
      'The drawing has unsaved changes - dates will update after Excalidraw saves it.',
    failedToUpdateWithReason: 'Impossibile aggiornare le date: {reason}',
    failedToUpdate: 'Impossibile aggiornare le date.',
    automaticDatesOn: 'Date automatiche attivate.',
    automaticDatesOff:
      'Date automatiche disattivate. Ora le date cambiano solo tramite la tavolozza dei comandi e gli strumenti in blocco.',
    automaticDatesPausedForMinutes:
      'Date automatiche sospese per {minutes} minuti. Riprenderanno automaticamente.',
    automaticDatesResumed:
      'Frontmatter Date Manager: date automatiche riprese.',
    nothingToPause:
      'Le date automatiche sono disattivate, quindi non c’è nulla da sospendere.',
    automaticDatesOffSkipped:
      'Le date automatiche sono disattivate, quindi questa nota non è stata aggiornata.',
    ignoredJustArrived:
      'Questa nota è appena arrivata da un altro dispositivo. Scrivere una data ora potrebbe cancellare testo che lì si sta ancora digitando. Riprova tra un minuto.',
    syncedNoteKeptDate:
      'Frontmatter Date Manager, {file}: questa nota è stata modificata su un altro dispositivo, ma la data di quella modifica non è impostata. Per impostarla, esegui il comando «{command}».',
    syncNotRecognized:
      'Frontmatter Date Manager non riconosce le note che arrivano tramite Obsidian Sync in questa versione di Obsidian. Per non perdere testo, disattiva le date automatiche sui dispositivi in cui non modifichi le note e segnalalo all’autore del plugin.',
    malformedFrontmatter:
      'Frontmatter Date Manager non è riuscito\nProprietà non valide in questo file: {filePath}\n\n{message}',
  },
  bulkChrome: {
    summaryWillChange: 'File che verranno modificati: {changed}',
    summarySkipped: 'Saltati: {skipped}',
    summaryErrors: 'Errori: {errors}',
    pagerPrev: 'Precedente',
    pagerNext: 'Successiva',
    pageInfo: 'Pagina {current} di {total}',
    downloadFullPreview: 'Scarica anteprima completa',
    downloadThisList: 'Scarica questo elenco',
    downloadSuccess:
      'Scaricate {count} riga/righe come {filename} nella cartella dei download.',
    downloadFailed: 'Impossibile scaricare il file di anteprima.',
    failureColumnError: 'Errore',
    skippedColumnReason: 'Motivo',
    skippedTableIntro: '{count} nota/e saltate e lasciate invariate:',
    valuesWillNotBeWrittenIntro:
      'Valori che non verranno scritti: {count}. Il resto di ogni nota sì:',
    valuesNotWrittenIntro:
      'Valori non scritti: {count}. Il resto di ogni nota è stato scritto:',
    invalidPropertyNames:
      "Nome di proprietà non valido: {names}. Ogni parte attorno a '>' deve avere un nome - correggilo nelle impostazioni del plugin.",
    skippedUnsavedChanges:
      'La nota ha modifiche non salvate in un editor aperto. Salvala o chiudila, poi esegui una nuova anteprima.',
    skippedJustArrived:
      'Obsidian Sync ha appena portato questa nota da un altro dispositivo o sta per farlo. Scrivere ora potrebbe cancellare testo che lì si sta ancora digitando. Esegui una nuova anteprima tra un minuto.',
    skippedExcalidrawUnsaved:
      'The Excalidraw drawing has unsaved changes or is busy saving. Save or close it, then run a new preview.',
    progressCounter: '{count}/{max}',
  },
  settings: {
    validation: {
      propertyNameRequired: 'Inserisci il nome di una proprietà.',
      counterNameCollision:
        "Questo nome è già usato da un'altra proprietà qui sopra.",
      invalidPath:
        "Ogni parte attorno a '>' deve avere un nome, per esempio meta > updated.",
      dateNameCollision: "Un'altra data di questo plugin usa già questo nome.",
      nestingConflict:
        "Questo nome e un altro nome di proprietà di questo plugin sono uno dentro l'altro (come meta e meta > updated). Usa nomi che non si contengano a vicenda.",
    },
    description: {
      syncIntro:
        'I servizi di sincronizzazione, gli strumenti di backup e altri plugin spesso riscrivono i file senza modificarne il contenuto - e questo azzera le date del file sul disco. Così diventa impossibile sapere quando hai davvero modificato una nota per l’ultima volta.',
      pluginIntro:
        'Questo plugin scrive le date di creazione e di ultima modifica direttamente nelle proprietà di ogni nota e rileva le modifiche reali confrontando il contenuto, così le tue date riflettono le modifiche effettive - non gli artefatti della sincronizzazione.',
    },
    dates: {
      enableNoneHint:
        'Attiva almeno una data qui sopra per configurare il plugin.',
      dotHint:
        "Questa è una sola proprietà con un punto nel nome. Per metterla in un gruppo, usa invece '>', per esempio meta > updated.",
      automatic: {
        name: 'Date automatiche',
        desc: 'Lascia che il plugin mantenga aggiornate da solo le date qui sotto: la data di creazione viene aggiunta alla prima modifica di una nota, la data di ultima modifica a ogni modifica e la data di ultima apertura quando apri una nota. Quando è disattivato, le date cambiano solo tramite il comando "Aggiorna le date del file corrente" e gli strumenti in blocco.',
        offHint:
          'Le date automatiche sono disattivate, quindi le date qui sopra non vengono aggiunte o aggiornate da sole. Attiva "Date automatiche" qui sopra, oppure usa il comando "Aggiorna le date del file corrente" o gli strumenti in blocco.',
      },
      created: {
        enableName: 'Traccia la data di creazione',
        enableDesc:
          'Aggiunge una data di creazione alle note che non l’hanno ancora. Viene aggiunta alla prima modifica della nota.',
        propertyName: 'Proprietà di creazione',
        propertyDesc:
          "Nome della proprietà in cui viene salvata la data di creazione. Per metterla in un gruppo, separa i livelli con '>', per esempio meta > created.",
        propertyPlaceholder: 'Created',
      },
      updated: {
        enableName: 'Traccia la data di ultima modifica',
        enableDesc: 'Aggiorna questa data ogni volta che modifichi la nota.',
        propertyName: 'Proprietà di aggiornamento',
        propertyDesc:
          "Nome della proprietà in cui viene salvata la data di ultima modifica. Per metterla in un gruppo, separa i livelli con '>', per esempio meta > updated.",
        propertyPlaceholder: 'Updated',
      },
      updateCount: {
        enableName: 'Conta le modifiche',
        enableDesc:
          'Aggiunge una proprietà numerica che aumenta di uno a ogni modifica di una nota. Un conteggio approssimativo dell’attività, non una cronologia esatta.',
        propertyName: 'Proprietà del conteggio modifiche',
        propertyDesc:
          "Nome della proprietà in cui viene salvato il conteggio delle modifiche. Per metterla in un gruppo, separa i livelli con '>', per esempio meta > edits.",
      },
      renameAsEdit: {
        enableName: 'Conta la rinomina come modifica',
        enableDesc:
          'Rinominare una nota in Obsidian su questo dispositivo ne aggiorna la data di ultima modifica, proprio come modificarne il testo. Spostarla in un’altra cartella senza cambiarle nome non conta. Se Obsidian chiede se aggiornare i link, la data compare dopo la risposta. Con un ritardo di 0 per i nuovi file conta anche il primo nome di una nuova nota. Verificato su computer, non ancora su telefono.',
      },
      viewed: {
        enableName: 'Traccia la data di ultima apertura',
        enableDesc: 'Salva la data ogni volta che apri la nota.',
        propertyName: 'Proprietà di visualizzazione',
        propertyDesc:
          "Nome della proprietà in cui viene salvata la data di ultima apertura. Per metterla in un gruppo, separa i livelli con '>', per esempio meta > viewed.",
        propertyPlaceholder: 'Viewed',
      },
    },
    formatting: {
      heading: 'Formato delle date',
      dateFormat: {
        name: 'Formato della data',
        desc: 'Come le date e gli orari vengono scritti nelle tue note.',
        formatCodesLink: 'Vedi i codici di formato disponibili',
        currentlyPreview: 'Attualmente: {preview}',
        invalidWithHint: 'Formato non valido. {hint}',
        invalidFormat: 'Stringa di formato data non valida.',
        obsidianDefault:
          "Predefinito di Obsidian: yyyy-MM-dd'T'HH:mm:ss (data e ora, fuso orario locale)",
      },
      timezone: {
        name: 'Fuso orario',
        desc: 'Fuso orario usato per scrivere le date. Lascia vuoto per usare il fuso orario del tuo dispositivo ({localTz}).',
        placeholder: 'Locale ({localTz})',
        resetTooltip: 'Ripristina il fuso orario locale',
        invalidTimezone: 'Nome del fuso orario sconosciuto.',
      },
      numberProperties: {
        name: 'Salva le date solo numeriche senza virgolette',
        desc: 'Se il tuo formato data è composto solo da cifre (come un timestamp unix), scrivila come numero semplice (updated: 1712930400) invece che come testo tra virgolette (updated: "1712930400"). Nessun effetto se il formato contiene trattini o due punti.',
      },
    },
    behavior: {
      heading: 'Comportamento',
      statusBarMode: {
        name: 'Indicatore nella barra di stato',
        desc: 'Quando mostrare nella barra di stato se le date automatiche sono attive. Fai clic sull’indicatore per attivarle o disattivarle. La barra di stato non è disponibile su dispositivi mobili.',
        optionAlways: 'Sempre',
        optionWhenInactive: 'Solo quando disattivate o in pausa',
        optionNever: 'Mai',
      },
      minSeconds: {
        name: 'Secondi minimi tra gli aggiornamenti',
        desc: 'Evita di aggiornare la data troppo spesso mentre digiti o passi da una nota all’altra.',
      },
      trackExcalidraw: {
        name: 'Include Excalidraw drawings',
        desc: 'Add dates to Excalidraw drawings like to any note. A drawing is never written to while it has unsaved changes, and the last-opened date is never written to drawings. Rename key and Reformat dates always cover every note.',
      },
      changeDetection: {
        name: 'Rilevamento delle modifiche (hashing del contenuto)',
        desc: 'Se abilitata, la data di ultima modifica viene scritta solo quando il contenuto della nota cambia davvero - questo previene falsi aggiornamenti dovuti ai plugin di sincronizzazione.',
      },
      hashTrackingMode: {
        name: 'Cosa conta come modifica',
        desc: 'Quale parte di una nota conta come modifica. "Solo corpo" - modificare le proprietà (tag, alias, ecc.) non aggiornerà la data. "Solo proprietà" - modificare il testo della nota non aggiornerà la data. "Entrambi" - qualsiasi modifica aggiorna la data.',
        optionBody: 'Solo corpo della nota (predefinito)',
        optionFrontmatter: 'Solo proprietà',
        optionBoth: 'Corpo e proprietà',
        changedNotice:
          'Modalità di tracciamento cambiata. Ricostruisci la cache degli hash (nelle operazioni in blocco) affinché le date restino accurate.',
      },
      excludeKeys: {
        name: 'Ignora queste proprietà',
        desc: 'Modificare queste proprietà non aggiornerà la data. Puoi aggiungerne diverse in una volta, separate da virgole. Le proprietà created, updated e viewed vengono sempre ignorate automaticamente.',
        placeholder: 'Nome di una proprietà, ad esempio tags',
        addTooltip: 'Aggiungi proprietà',
        listHeading: 'Proprietà ignorate',
        emptyState: 'Nessuna proprietà ignorata.',
      },
    },
    filterRules: {
      name: 'File e cartelle da saltare',
      pageDesc:
        'Scegli i file o le cartelle che non ricevono mai aggiornamenti automatici della data.',
      ruleCount: 'Regole: {count}',
      descIntro:
        'Scegli i file o le cartelle da lasciare intatti (nessun aggiornamento automatico delle date). ',
      descOnePerLine: 'Un modello per riga. Le righe che iniziano con ',
      descCommentsAre: ' sono commenti. Inizia una riga con ',
      descAddBack: ' per riaggiungere un percorso. ',
      descLastWins: 'Se più righe corrispondono, vince l’ultima.',
      advancedSyntaxLink: 'Sintassi avanzata (stile gitignore)',
      noRulesWarning:
        'Nessuna regola impostata - tutte le note ricevono aggiornamenti automatici delle date.',
      placeholderExcludeFolder: '# Escludi una cartella',
      placeholderExcludeByPattern: '# Escludi per modello',
      placeholderReinclude: '# Riaggiungi un file specifico',
      parseError: 'Riga {lineNumber}: {message} - "{text}"',
      previewButton: 'Mostra anteprima dei file corrispondenti',
      previewSummary: '{tracked} note tracciate, {excluded} note saltate',
      skippedFilesSummary: 'File saltati ({excluded})',
      skippedMore: '...e altri {count}',
      reference: {
        summary: 'Riferimento alla sintassi dei modelli',
        sectionBasics: 'Nozioni di base sulla sintassi',
        basicsCommentDesc: 'Le righe che iniziano con # vengono ignorate',
        basicsBlankDesc: 'Le righe vuote vengono ignorate',
        basicsExcludeDesc: 'Escludi - i file dentro templates/ vengono saltati',
        basicsReincludeDesc:
          'Riaggiungi - usa il prefisso ! per annullare l’esclusione',
        basicsLastWinsDesc: 'Quando più regole corrispondono, vince l’ultima',
        sectionExcludeFolder: 'Escludi una cartella',
        excludeFolderAllFilesDesc: 'Tutti i file dentro templates/',
        excludeFolderSameEffectDesc:
          'Stesso effetto (la barra finale è facoltativa)',
        excludeFolderNestedDesc: 'Cartella annidata',
        sectionReinclude: 'Riaggiungi (annulla un’esclusione)',
        reincludeExcludeWholeDesc: 'Escludi l’intera cartella',
        reincludeKeepDesc: 'Ma continua a tracciare questo file specifico',
        sectionWildcards: 'Caratteri jolly',
        wildcardStarDesc: 'Qualsiasi carattere tranne /',
        wildcardDoubleStarDesc:
          'Qualsiasi carattere incluso / (attraversa le cartelle)',
        wildcardQuestionDesc: 'Esattamente un carattere',
        sectionWildcardExamples: 'Esempi con caratteri jolly',
        wildcardExCanvasRootDesc:
          'File che terminano in .canvas.md nella radice del vault',
        wildcardExCanvasAnyDesc:
          'File che terminano in .canvas.md in qualsiasi cartella',
        wildcardExDailyDesc: 'File come daily/2024-01-01.md',
        wildcardExTwoCharDesc: 'Nomi di file di due caratteri in notes/',
        sectionSpecificFiles: 'File specifici',
        specificFilesOneExactDesc: 'Un file esatto',
        specificFilesRootDesc: 'Un file nella radice del vault',
        sectionPathsWithSpaces: 'Percorsi con spazi',
        pathsWithSpacesAsIsDesc: 'Scrivi semplicemente il percorso così com’è',
        pathsWithSpacesNoQuotesDesc:
          'Non servono virgolette attorno agli spazi',
        sectionNonLatin: 'Caratteri non latini',
        nonLatinCyrillicDesc: 'Nome di cartella in cirillico',
        nonLatinChineseDesc: 'Caratteri cinesi',
        nonLatinFullPathDesc: 'Percorso completo non latino',
        sectionObsidianExamples: 'Esempi specifici per Obsidian',
        obsidianTemplateFolderDesc: 'Cartella dei modelli',
        obsidianDailyFolderDesc: 'Cartella delle note giornaliere',
        obsidianAttachmentsDesc: 'Cartella degli allegati / media',
        obsidianCanvasDesc: 'Tutti i file canvas',
        obsidianExcalidrawDesc:
          "Excalidraw drawings by file name (matches only the default suffix; the 'Include Excalidraw drawings' toggle is the reliable switch)",
        obsidianInboxDesc: 'Cartella in arrivo / blocco appunti',
        obsidianArchiveDesc: 'Note archiviate',
        sectionAllowlist:
          'Modalità lista consentiti (traccia solo cartelle specifiche)',
        allowlistExcludeEverythingDesc: 'Prima escludi tutto',
        allowlistReincludeWantedDesc: 'Poi riaggiungi solo ciò che vuoi',
        allowlistReincludeAnotherDesc: 'Riaggiungi un’altra cartella',
        emptyNote:
          'Quando questo campo è vuoto, tutte le note ricevono aggiornamenti automatici delle date.',
      },
    },
    inversions: {
      heading: 'Data di modifica precedente alla data di creazione',
      strategy: {
        name: 'Come correggere le date in ordine errato',
        desc: 'Cosa fare quando la data di ultima modifica è precedente alla data di creazione. Si applica alle modifiche automatiche e imposta il valore predefinito per lo strumento in blocco.',
        optionDisabled: 'Non correggere (solo rileva)',
        optionCreatedToUpdated:
          'Imposta la data di creazione uguale alla data di ultima modifica',
        optionUpdatedToCreated:
          'Imposta la data di ultima modifica uguale alla data di creazione',
        optionMaxAll: 'Imposta entrambe alla data più recente',
      },
      tolerance: {
        name: 'Ignora differenze minime (secondi)',
        desc: 'Ignora le date in ordine errato quando lo scarto è inferiore a questo valore. Un valore piccolo nasconde minime differenze dell’orologio.',
      },
    },
    advanced: {
      pageName: 'Avanzate',
      pageDesc: 'Opzioni di tempistica, cache e automazione.',
      newFileDelay: {
        name: 'Ritardo per i nuovi file',
        desc: 'Attendi questi millisecondi prima di applicare una data a una nota appena creata. Aiuta a evitare conflitti con i plugin dei modelli. Imposta a 0 per disattivare.',
      },
      autoPopulateCache: {
        name: 'Popola la cache all’avvio',
        desc: 'Quando il plugin si carica, crea i dati di rilevamento delle modifiche per le note che non li hanno ancora. Funziona in background.',
      },
      maxCacheEntries: {
        name: 'Numero massimo di voci nella cache',
        desc: 'Quando la cache supera questo limite, le voci inutilizzate più vecchie vengono rimosse. 0 = nessun limite.',
      },
      skipRenameLinkUpdates: {
        name: 'Sperimentale: non aggiornare la data dopo aver rinominato una nota',
        desc: 'Sperimentale. Quando rinomini una nota, le note che la collegano mantengono la data esistente invece di riceverne una nuova. Funziona solo con i collegamenti in stile [[wikilink]] e quando rinomini una singola nota, non una cartella. In rari casi una tua modifica che cambia solo un collegamento potrebbe non aggiornare la data. Richiede che "Rileva modifiche reali al contenuto" resti attivo.',
      },
      postUpdateCommand: {
        name: 'Comando dopo l’aggiornamento',
        desc: 'Esegui un comando di Obsidian dopo l’aggiornamento di una data. Lascia vuoto per disattivare.',
        optionNone: 'Nessuno',
      },
    },
    bulk: {
      heading: 'Operazioni in blocco',
      populate: {
        name: 'Imposta le date dalle date proprie del file',
        desc: 'Compila le date di creazione e di ultima modifica dalle date di creazione e modifica proprie di ogni file sul disco. Ottimo per la prima configurazione.',
        button: 'Compila le date',
      },
      rename: {
        name: 'Rinomina una proprietà',
        desc: 'Sposta i valori da un vecchio nome di proprietà a uno nuovo in tutte le note. Utile dopo aver cambiato il nome di una proprietà qui sopra.',
        button: 'Rinomina proprietà',
      },
      reformat: {
        name: 'Riformatta le date esistenti',
        desc: 'Trova le date scritte in un vecchio formato e riscrivile nel tuo formato attuale. Utile dopo aver cambiato il formato della data qui sopra.',
        button: 'Riformatta le date',
      },
      findInversions: {
        name: 'Trova date in ordine errato',
        desc: 'Scansiona le tue note ed elenca quelle in cui la data di ultima modifica è precedente alla data di creazione. Puoi poi applicare la correzione scelta qui sopra.',
        button: 'Trova date in ordine errato',
      },
      rebuildCache: {
        name: 'Ricostruisci la cache degli hash',
        desc: 'Ricalcola i dati di rilevamento delle modifiche (hash del contenuto) per tutte le tue note. Utile dopo aver cambiato cosa conta come modifica qui sopra.',
        button: 'Ricostruisci la cache',
      },
    },
  },
  modals: {
    populate: {
      configureTitle: 'Imposta le date dalle date proprie del file',
      configureSubtitleLine1:
        'Compila le date di creazione e di ultima modifica',
      configureSubtitleLine2:
        'dalle date di creazione e modifica proprie di ogni file sul disco.',
      modeName: 'Quali date impostare',
      modeDesc: 'Scegli quali date compilare.',
      modeOptionBoth: 'Sia creazione che aggiornamento',
      modeOptionCreated: 'Solo date di creazione',
      modeOptionUpdated: 'Solo date di aggiornamento',
      overrideName: 'File che hanno già delle date',
      overrideDesc:
        'Compila solo le date mancanti o sovrascrivi quelle esistenti.',
      overrideOptionFillMissing: 'Solo quelle mancanti (sicuro)',
      overrideOptionOverwriteAll:
        'Sovrascrivi tutte (sostituisce quelle esistenti)',
      autoUpdateNoteTitle: 'Nota sulle date automatiche:',
      autoUpdateNoteBody:
        'Se le date automatiche sono state attive, le date proprie del file sul disco potrebbero già riflettere le modifiche del plugin stesso, non le date originali. Per risultati ottimali, usa questa funzione prima di attivare le date automatiche o subito dopo aver installato il plugin.',
      warningTitleCreatedUnreliable:
        'La data di creazione del file è inaffidabile su alcune piattaforme',
      warningTitlePlatformNote: 'Nota sulla piattaforma',
      platformMacWin: 'macOS / Windows',
      platformMacWinNote: 'data di creazione reale del file',
      platformLinux: 'Linux',
      platformLinuxNote:
        'il sistema riporta una data più recente, non la data di creazione reale',
      platformAndroid: 'Android',
      platformAndroidNote: 'dipende dal dispositivo, spesso inaffidabile',
      platformIos: 'iOS',
      platformIosNote: 'generalmente affidabile',
      platformReliable: 'Affidabile',
      platformUnreliable: 'INAFFIDABILE',
      platformLineName: '{name}: {prefix}',
      platformYourPlatformSuffix: ' (la tua piattaforma)',
      syncNoteLine1:
        'Vault sincronizzati: le date dei file possono essere azzerate dai servizi di sincronizzazione',
      syncNoteLine2: '(Obsidian Sync, iCloud, Dropbox, Git).',
      syncNoteLine3:
        'La data di ultima modifica è di solito più affidabile della data di creazione.',
      recommendation:
        'Consiglio: controlla i risultati dopo l’esecuzione. Fai prima un backup.',
      overwriteWarning:
        'Questo sostituirà le date esistenti nelle tue note. Non si può annullare. Fai prima un backup.',
      noPropertyConfigured:
        'Nessun nome di proprietà configurato per: {missing}. Controlla le impostazioni del plugin.',
      previewTitle: 'Anteprima: imposta le date',
      noFilesNeedUpdating:
        'Nessun file da aggiornare. Tutti i file idonei hanno già le date richieste.',
      previewOverwriteWarning:
        'Modalità di sovrascrittura: le date esistenti verranno sostituite. Non si può annullare. Fai prima un backup.',
      settingDates: 'Impostazione delle date…',
      stopped: 'Interrotto.',
      doneWithErrorsSubtitle: 'File aggiornati: {processed}.',
      doneTitle: 'Fatto! File aggiornati: {processed}.',
    },
    rename: {
      configureTitle: 'Rinomina una proprietà',
      configureSubtitle:
        'Sposta i valori da un nome di proprietà a un altro in tutte le note.',
      validationEnterOld:
        'Inserisci il vecchio nome della proprietà per continuare.',
      validationEnterNew:
        'Inserisci il nuovo nome della proprietà per continuare.',
      validationMustDiffer:
        'Il vecchio e il nuovo nome della proprietà devono essere diversi.',
      oldKeyName: 'Vecchio nome della proprietà',
      oldKeyDesc: 'Il nome della proprietà attualmente usato nelle tue note.',
      oldKeyPlaceholder: 'Date_created',
      newKeyName: 'Nuovo nome della proprietà',
      newKeyDesc: 'Il nuovo nome di proprietà da usare.',
      newKeyPlaceholder: 'Created',
      deleteOldName: 'Elimina la vecchia proprietà dopo la rinomina',
      deleteOldDesc:
        'Rimuovi la vecchia proprietà dopo aver copiato il suo valore in quella nuova.',
      namesCannotBeEmpty: 'I nomi delle proprietà non possono essere vuoti.',
      previewTitle: 'Anteprima: rinomina proprietà',
      noNotesUseProperty: 'Nessuna nota usa la proprietà "{oldKey}".',
      conflictWarning:
        '{conflicts} nota/e hanno già la proprietà "{newKey}". Il valore esistente verrà sovrascritto.',
      columnArrowNew: '→ {newKey}',
      deleteWarning:
        'La vecchia proprietà verrà eliminata dopo la copia. Non si può annullare. Fai prima un backup.',
      renamingProperty: 'Rinomina della proprietà…',
      renameStopped: 'Rinomina interrotta.',
      doneWithErrorsSubtitle: 'File aggiornati: {processed}.',
      doneTitle: 'Fatto! File aggiornati: {processed}.',
    },
    reformat: {
      configureTitle: 'Standardizza il formato delle date',
      configureSubtitle:
        'Analizza i valori di data esistenti e riscrivili usando il formato attuale dalle impostazioni.',
      invalidFormat: 'Formato non valido',
      targetFormatName: 'Formato di destinazione',
      targetFormatDesc: '{currentFormat}',
      scopeName: 'Quali campi riformattare',
      scopeDesc: 'Scegli quali date standardizzare.',
      scopeOptionAll: 'Tutte le date',
      scopeOptionCreated: 'Solo creazione',
      scopeOptionUpdated: 'Solo aggiornamento',
      scopeOptionViewed: 'Solo visualizzazione',
      autoDetectNote:
        'Le date vengono rilevate automaticamente dai formati comuni (ISO 8601, europeo, statunitense, date numeriche) e riscritte nel tuo formato attuale.',
      noPropertyConfigured:
        'Nessun nome di proprietà configurato per: {missing}. Controlla le impostazioni del plugin.',
      previewTitle: 'Anteprima: standardizza le date',
      noChangeAmbiguous:
        'Ancora nulla da convertire. {ambiguousCount} data/e possono essere lette in due modi e vengono lasciate invariate - scegli un ordine giorno/mese qui sopra per convertirle.',
      noChangeDefault:
        'Nessun file da riformattare. Tutte le date sono già nel formato di destinazione oppure non sono state interpretate.',
      errorWarningNoChange:
        '{errorCount} file hanno date che non sono state interpretate.',
      errorWarningWillSkip:
        '{errorCount} file hanno date che non sono state interpretate. Verranno saltati.',
      checkNote:
        'Le righe contrassegnate con [check] possono essere lette in due modi - verifica che la nuova data sia corretta.',
      rewriteWarning:
        'Questo riscrive sul posto i valori di data esistenti. Non si può annullare. Fai prima un backup.',
      ambiguityName: 'Date che possono essere lette in due modi',
      ambiguityDesc:
        '{ambiguousCount} data/e possono significare giorno-prima o mese-prima (ad esempio 01/05/2024).{detectedHint}',
      detectedHintMonthFirst: ' Il tuo sistema suggerisce il mese prima.',
      detectedHintDayFirst: ' Il tuo sistema suggerisce il giorno prima.',
      ambiguityOptionSkip: 'Lascia invariate le date poco chiare',
      ambiguityOptionDmy: 'Giorno prima (01/05 = giorno 1, mese 5)',
      ambiguityOptionMdy: 'Mese prima (01/05 = mese 1, giorno 5)',
      cellCouldNotRead: '{oldValue} (impossibile leggere la data)',
      cellConversion: '{oldValue} → {newValue}{check}',
      cellNewValue: '{newValue}{check}',
      cellCheckSuffix: ' [check]',
      reformattingDates: 'Riformattazione delle date…',
      reformatStopped: 'Riformattazione interrotta.',
      doneWithErrorsSubtitle: 'File aggiornati: {processed}.',
      doneTitle: 'Fatto! File aggiornati: {processed}.',
    },
    inversions: {
      scanningTitle: 'Ricerca di date in ordine errato…',
      foundTitle: 'Trovate {count} note con date in ordine errato',
      foundSubtitle:
        'Queste note hanno una data di ultima modifica precedente alla data di creazione. Scegli qui sotto come correggerle, oppure chiudi per verificarle manualmente.',
      noneFound: 'Nessuna data in ordine errato trovata.',
      strategyName: 'Come correggere',
      strategyDesc: 'Scegli come correggere le date.',
      strategyOptionDisabled: 'Non correggere (solo verifica)',
      strategyOptionCreatedToUpdated:
        'Imposta la data di creazione uguale alla data di ultima modifica',
      strategyOptionUpdatedToCreated:
        'Imposta la data di ultima modifica uguale alla data di creazione',
      strategyOptionMaxAll: 'Imposta entrambe alla data più recente',
      toleranceNote:
        'Vengono ignorate le differenze inferiori a {tolerance} secondi (impostato nelle impostazioni).',
      columnDelta: 'Δ',
      fixWarning:
        'Questo modificherà {count} note. Non si può annullare. Fai prima un backup.',
      fixingDates: 'Correzione delle date…',
      stopped: 'Operazione in blocco interrotta.',
      fixedNotice: 'Note corrette: {processed}.',
      doneWithErrorsSubtitle: 'Note corrette: {processed}.',
      doneTitle: 'Fatto! Puoi chiudere tranquillamente questa finestra.',
    },
    rebuildCache: {
      loadingFiles: 'Caricamento dei file…',
      confirmTitle:
        'Ricostruisci i dati di rilevamento delle modifiche per {count} file',
      confirmSubtitle:
        'Questo ricalcola le impronte del contenuto (hash del contenuto) usate per rilevare le modifiche reali. Non cambia le tue note.',
      rebuilding: 'Ricostruzione…',
      stopped: 'Operazione in blocco interrotta.',
      doneWithErrorsSubtitle: 'File elaborati: {processed}.',
      doneTitle: 'Fatto! Puoi chiudere tranquillamente questa finestra.',
    },
  },
};
