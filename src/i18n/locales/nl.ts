// Dutch. Machine-generated baseline. Improvements welcome - see CONTRIBUTING.md.
import type { Strings } from '../index';

export const STRINGS_NL: Strings = {
  common: {
    run: 'Uitvoeren',
    back: 'Terug',
    cancel: 'Annuleren',
    close: 'Sluiten',
    file: 'Bestand',
    created: 'Aangemaakt',
    updated: 'Bijgewerkt',
    viewed: 'Bekeken',
    createdKeyed: 'Aangemaakt ({key})',
    updatedKeyed: 'Bijgewerkt ({key})',
    viewedKeyed: 'Bekeken ({key})',
    scanAndPreview: 'Scannen en voorbeeld',
    scanningFiles: 'Bestanden scannen…',
    doneWithErrors: 'Klaar met {errors} fout(en).',
  },
  commands: {
    updateCurrentFile: 'Datums in huidig bestand bijwerken',
    toggleAutomaticDates: 'Automatische datums in- of uitschakelen',
    pauseAutomaticDates: 'Automatische datums 5 minuten pauzeren',
  },
  statusBar: {
    on: 'FDM: aan',
    off: 'FDM: uit',
    pausedWithMinutes: 'FDM: gepauzeerd ({remaining}m)',
    tooltip:
      'Frontmatter Date Manager: klik om automatische datums in of uit te schakelen',
  },
  notices: {
    inversionDetectedAndFixed:
      'Frontmatter Date Manager: datums in verkeerde volgorde zijn gevonden en hersteld. Gebruik "Datums in verkeerde volgorde zoeken" in de instellingen om te controleren.',
    timestampsUpdated: 'Datums bijgewerkt.',
    timestampsAlreadyCurrent: 'Timestamps are already up to date.',
    timestampsUpdateScheduled: 'Timestamps will update shortly.',
    ignoredExcalidraw:
      "Excalidraw drawings are excluded. Turn on 'Include Excalidraw drawings' in the plugin settings to add dates to them.",
    ignoredByFilterRule:
      "This file is excluded by a rule in 'Files and folders to skip'.",
    ignoredCanvas: 'Canvas files are not supported.',
    ignoredEmpty: 'This file is empty, so there is nothing to date.',
    ignoredUnchanged:
      'Alle datums zijn al ingevuld en de notitie is niet gewijzigd sinds de laatste update.',
    ignoredNoDateKeys:
      'No date property names are configured in the plugin settings.',
    ignoredInvalidPropertyName:
      "De namen van de datumeigenschappen in de plug-ininstellingen zijn ongeldig. Elk deel rond '>' heeft een naam nodig, bijvoorbeeld meta > updated.",
    propertySkippedOnce:
      'Frontmatter Date Manager, {file}: {reason} Andere datums worden gewoon geschreven. Deze melding verschijnt één keer per sessie.',
    skippedParentNotGroup:
      '"{name}" is niet geschreven: "{parent}" bevat een waarde die geen groep is.',
    skippedSharedGroup:
      '"{name}" is niet geschreven: "{parent}" wordt via een YAML-verwijzing (& en *) gedeeld met een andere eigenschap, en schrijven zou beide wijzigen.',
    skippedHoldsContainer:
      '"{name}" is niet geschreven: er staat een groep of lijst, die de plug-in nooit vervangt.',
    skippedInvalidName:
      '"{name}" is geen geldige eigenschapsnaam: elk deel rond \'>\' heeft een naam nodig. Pas dit aan in de plug-ininstellingen.',
    ignoredInvalidFileTimes:
      "The file's creation or modification time could not be read.",
    ignoredNotMarkdown: 'Only Markdown notes get date properties.',
    excalidrawHasUnsavedChanges:
      'The drawing has unsaved changes - dates will update after Excalidraw saves it.',
    failedToUpdateWithReason: 'Datums bijwerken mislukt: {reason}',
    failedToUpdate: 'Datums bijwerken mislukt.',
    automaticDatesOn: 'Automatische datums ingeschakeld.',
    automaticDatesOff:
      'Automatische datums uitgeschakeld. Datums veranderen nu alleen via het opdrachtenpalet en de bulkbewerkingen.',
    automaticDatesPausedForMinutes:
      'Automatische datums gepauzeerd voor {minutes} minuten. Ze worden automatisch hervat.',
    automaticDatesResumed:
      'Frontmatter Date Manager: automatische datums hervat.',
    nothingToPause:
      'Automatische datums zijn uitgeschakeld, dus er is niets om te pauzeren.',
    automaticDatesOffSkipped:
      'Automatische datums zijn uitgeschakeld, dus deze notitie is niet bijgewerkt.',
    ignoredJustArrived:
      'Deze notitie is net binnengekomen van een ander apparaat. Als er nu een datum wordt geschreven, kan tekst verdwijnen die daar nog wordt getypt. Probeer het over een minuut opnieuw.',
    syncedNoteKeptDate:
      'Frontmatter Date Manager, {file}: deze notitie is op een ander apparaat bewerkt, maar de datum van die bewerking is niet ingesteld. Voer de opdracht "{command}" uit om die in te stellen.',
    syncNotRecognized:
      'Frontmatter Date Manager herkent notities die via Obsidian Sync binnenkomen niet in deze versie van Obsidian. Schakel automatische datums uit op apparaten waarop je geen notities bewerkt, zodat er geen tekst verloren gaat, en meld dit aan de auteur van de plug-in.',
    malformedFrontmatter:
      'Frontmatter Date Manager: mislukt\nOnjuiste eigenschappen in dit bestand: {filePath}\n\n{message}',
  },
  bulkChrome: {
    summaryWillChange: '{changed} bestand(en) worden gewijzigd',
    summarySkipped: '{skipped} overgeslagen',
    summaryErrors: '{errors} fout(en)',
    pagerPrev: 'Vorige',
    pagerNext: 'Volgende',
    pageInfo: 'Pagina {current} van {total}',
    downloadFullPreview: 'Volledig voorbeeld downloaden',
    downloadThisList: 'Deze lijst downloaden',
    downloadSuccess:
      '{count} rij(en) gedownload als {filename} naar uw downloadmap.',
    downloadFailed: 'Het voorbeeldbestand kon niet worden gedownload.',
    failureColumnError: 'Fout',
    skippedColumnReason: 'Reden',
    skippedTableIntro:
      '{count} notitie(s) zijn overgeslagen en ongewijzigd gelaten:',
    valuesWillNotBeWrittenIntro:
      'Waarden die niet worden geschreven: {count}. De rest van elke notitie wel:',
    valuesNotWrittenIntro:
      'Niet geschreven waarden: {count}. De rest van elke notitie is geschreven:',
    invalidPropertyNames:
      "Geen geldige eigenschapsnaam: {names}. Elk deel rond '>' heeft een naam nodig - pas dit aan in de plug-ininstellingen.",
    skippedUnsavedChanges:
      'De notitie heeft niet-opgeslagen wijzigingen in een open editor. Sla deze op of sluit deze en voer daarna een nieuwe voorvertoning uit.',
    skippedJustArrived:
      'Obsidian Sync heeft deze notitie net van een ander apparaat binnengehaald of staat op het punt dat te doen. Als er nu wordt geschreven, kan tekst verdwijnen die daar nog wordt getypt. Voer over een minuut een nieuwe voorvertoning uit.',
    skippedExcalidrawUnsaved:
      'The Excalidraw drawing has unsaved changes or is busy saving. Save or close it, then run a new preview.',
    progressCounter: '{count}/{max}',
  },
  settings: {
    validation: {
      propertyNameRequired: 'Voer een eigenschapsnaam in.',
      counterNameCollision:
        'Deze naam wordt al gebruikt door een andere eigenschap hierboven.',
      invalidPath:
        "Elk deel rond '>' heeft een naam nodig, bijvoorbeeld meta > updated.",
      dateNameCollision:
        'Een andere datum van deze plug-in gebruikt deze naam al.',
      nestingConflict:
        'Deze naam en een andere eigenschapsnaam van deze plug-in zitten in elkaar (zoals meta en meta > updated). Gebruik namen die elkaar niet bevatten.',
    },
    description: {
      syncIntro:
        'Synchronisatiediensten, back-uptools en andere plug-ins herschrijven bestanden vaak zonder de inhoud te wijzigen - waardoor de datums van het bestand op schijf worden gereset. Daardoor is het onmogelijk om te zien wanneer u een notitie echt voor het laatst hebt bewerkt.',
      pluginIntro:
        'Deze plug-in schrijft de aanmaak- en laatst-bewerkt-datums rechtstreeks in de eigenschappen van elke notitie en herkent echte wijzigingen door de inhoud te vergelijken, zodat uw datums echte bewerkingen weerspiegelen - geen synchronisatie-artefacten.',
    },
    dates: {
      enableNoneHint:
        'Schakel hierboven minstens één datum in om de plug-in in te stellen.',
      dotHint:
        "Dit is één eigenschap met een punt in de naam. Gebruik in plaats daarvan '>' om haar in een groep te plaatsen, bijvoorbeeld meta > updated.",
      automatic: {
        name: 'Automatische datums',
        desc: 'Laat de plug-in de onderstaande datums zelf actueel houden: de aanmaakdatum wordt toegevoegd bij de eerste bewerking van een notitie, de laatst-bewerkt-datum bij elke bewerking en de laatst-geopend-datum wanneer u een notitie opent. Als dit is uitgeschakeld, veranderen datums alleen via de opdracht "Datums in huidig bestand bijwerken" en de bulkbewerkingen.',
        offHint:
          'Automatische datums zijn uitgeschakeld, dus de datums hierboven worden niet vanzelf toegevoegd of bijgewerkt. Schakel "Automatische datums" hierboven in, of gebruik de opdracht "Datums in huidig bestand bijwerken" of de bulkbewerkingen.',
      },
      created: {
        enableName: 'Aanmaakdatum bijhouden',
        enableDesc:
          'Voeg een aanmaakdatum toe aan notities die er nog geen hebben. Deze wordt toegevoegd bij de eerste bewerking van de notitie.',
        propertyName: 'Eigenschap voor aanmaakdatum',
        propertyDesc:
          "Naam van de eigenschap waarin de aanmaakdatum wordt opgeslagen. Scheid de niveaus met '>' om haar in een groep te plaatsen, bijvoorbeeld meta > created.",
        propertyPlaceholder: 'Created',
      },
      updated: {
        enableName: 'Laatst-bewerkt-datum bijhouden',
        enableDesc: 'Werk deze datum bij telkens wanneer u de notitie bewerkt.',
        propertyName: 'Eigenschap voor laatst-bewerkt-datum',
        propertyDesc:
          "Naam van de eigenschap waarin de laatst-bewerkt-datum wordt opgeslagen. Scheid de niveaus met '>' om haar in een groep te plaatsen, bijvoorbeeld meta > updated.",
        propertyPlaceholder: 'Updated',
      },
      updateCount: {
        enableName: 'Bewerkingen tellen',
        enableDesc:
          'Voeg een numerieke eigenschap toe die telkens met één omhooggaat wanneer u een notitie bewerkt. Een geschatte activiteitsteller, geen exacte geschiedenis.',
        propertyName: 'Eigenschap voor bewerkingsteller',
        propertyDesc:
          "Naam van de eigenschap waarin de bewerkingsteller wordt opgeslagen. Scheid de niveaus met '>' om haar in een groep te plaatsen, bijvoorbeeld meta > edits.",
      },
      renameAsEdit: {
        enableName: 'Hernoemen als bewerking tellen',
        enableDesc:
          'Als u een notitie in Obsidian op dit apparaat hernoemt, wordt de laatst-bewerkt-datum bijgewerkt, net als bij het bewerken van de tekst. Verplaatsen naar een andere map zonder nieuwe naam telt niet. Vraagt Obsidian of koppelingen moeten worden bijgewerkt, dan verschijnt de datum na uw antwoord. Bij een vertraging van 0 voor nieuwe bestanden telt ook de eerste naam van een nieuwe notitie. Gecontroleerd op de computer, nog niet op telefoons.',
      },
      viewed: {
        enableName: 'Laatst-geopend-datum bijhouden',
        enableDesc: 'Sla de datum op telkens wanneer u de notitie opent.',
        propertyName: 'Eigenschap voor laatst-geopend-datum',
        propertyDesc:
          "Naam van de eigenschap waarin de laatst-geopend-datum wordt opgeslagen. Scheid de niveaus met '>' om haar in een groep te plaatsen, bijvoorbeeld meta > viewed.",
        propertyPlaceholder: 'Viewed',
      },
    },
    formatting: {
      heading: 'Datumopmaak',
      dateFormat: {
        name: 'Datumformaat',
        desc: 'Hoe datums en tijden in uw notities worden geschreven.',
        formatCodesLink: 'Beschikbare formaatcodes bekijken',
        currentlyPreview: 'Nu: {preview}',
        invalidWithHint: 'Ongeldig formaat. {hint}',
        invalidFormat: 'Ongeldige datumformaattekst.',
        obsidianDefault:
          "Obsidian-standaard: yyyy-MM-dd'T'HH:mm:ss (datum en tijd, lokale tijdzone)",
      },
      timezone: {
        name: 'Tijdzone',
        desc: 'Tijdzone die wordt gebruikt bij het schrijven van datums. Laat leeg om de tijdzone van uw apparaat te gebruiken ({localTz}).',
        placeholder: 'Lokaal ({localTz})',
        resetTooltip: 'Terugzetten naar lokale tijdzone',
        invalidTimezone: 'Onbekende tijdzonenaam.',
      },
      numberProperties: {
        name: 'Datums met alleen cijfers zonder aanhalingstekens opslaan',
        desc: 'Als uw datumformaat alleen cijfers bevat (zoals een unix-tijd), schrijf het dan als een gewoon getal (updated: 1712930400) in plaats van als tekst tussen aanhalingstekens (updated: "1712930400"). Geen effect als uw formaat streepjes of dubbele punten bevat.',
      },
    },
    behavior: {
      heading: 'Gedrag',
      statusBarMode: {
        name: 'Statusbalkindicator',
        desc: 'Wanneer in de statusbalk wordt getoond of automatische datums zijn ingeschakeld. Klik op de indicator om ze in of uit te schakelen. De statusbalk is niet beschikbaar op mobiel.',
        optionAlways: 'Altijd',
        optionWhenInactive: 'Alleen wanneer uitgeschakeld of gepauzeerd',
        optionNever: 'Nooit',
      },
      minSeconds: {
        name: 'Minimaal aantal seconden tussen updates',
        desc: 'Voorkomt dat de datum te vaak wordt bijgewerkt terwijl u typt of tussen notities wisselt.',
      },
      trackExcalidraw: {
        name: 'Include Excalidraw drawings',
        desc: 'Add dates to Excalidraw drawings like to any note. A drawing is never written to while it has unsaved changes, and the last-opened date is never written to drawings. Rename key and Reformat dates always cover every note.',
      },
      changeDetection: {
        name: 'Wijzigingsdetectie (inhoud-hashing)',
        desc: 'Indien ingeschakeld, wordt de laatst-bewerkt-datum alleen geschreven wanneer de inhoud van de notitie daadwerkelijk verandert - dit voorkomt valse updates van synchronisatie-plug-ins.',
      },
      hashTrackingMode: {
        name: 'Wat telt als een wijziging',
        desc: 'Welk deel van een notitie telt als een wijziging. "Alleen tekst" - het bewerken van eigenschappen (tags, aliassen, enz.) werkt de datum niet bij. "Alleen eigenschappen" - het bewerken van de notitietekst werkt de datum niet bij. "Beide" - elke bewerking werkt de datum bij.',
        optionBody: 'Alleen notitietekst (standaard)',
        optionFrontmatter: 'Alleen eigenschappen',
        optionBoth: 'Tekst en eigenschappen',
        changedNotice:
          'Bijhoudmodus gewijzigd. Bouw de hashcache opnieuw op (bij bulkbewerkingen) zodat datums nauwkeurig blijven.',
      },
      excludeKeys: {
        name: 'Deze eigenschappen negeren',
        desc: "Het bewerken van deze eigenschappen werkt de datum niet bij. U kunt er meerdere tegelijk toevoegen, gescheiden door komma's. De eigenschappen created, updated en viewed worden altijd automatisch genegeerd.",
        placeholder: 'Eigenschapsnaam zoals tags',
        addTooltip: 'Eigenschap toevoegen',
        listHeading: 'Genegeerde eigenschappen',
        emptyState: 'Geen genegeerde eigenschappen.',
      },
    },
    filterRules: {
      name: 'Bestanden en mappen om over te slaan',
      pageDesc:
        'Kies bestanden of mappen die nooit automatisch een datumupdate krijgen.',
      ruleCount: 'Regels: {count}',
      descIntro:
        'Kies bestanden of mappen die met rust moeten worden gelaten (geen automatische datumupdates). ',
      descOnePerLine: 'Eén patroon per regel. Regels die beginnen met ',
      descCommentsAre: ' zijn opmerkingen. Begin een regel met ',
      descAddBack: ' om een pad terug toe te voegen. ',
      descLastWins: 'Als meerdere regels overeenkomen, wint de laatste.',
      advancedSyntaxLink: 'Geavanceerde syntaxis (gitignore-stijl)',
      noRulesWarning:
        'Geen regels ingesteld - alle notities krijgen automatische datumupdates.',
      placeholderExcludeFolder: '# Een map uitsluiten',
      placeholderExcludeByPattern: '# Uitsluiten op patroon',
      placeholderReinclude: '# Een specifiek bestand terug opnemen',
      parseError: 'Regel {lineNumber}: {message} - "{text}"',
      previewButton: 'Overeenkomende bestanden tonen',
      previewSummary:
        '{tracked} notities bijgehouden, {excluded} notities overgeslagen',
      skippedFilesSummary: 'Overgeslagen bestanden ({excluded})',
      skippedMore: '...en nog {count}',
      reference: {
        summary: 'Naslag voor patroonsyntaxis',
        sectionBasics: 'Syntaxisbasis',
        basicsCommentDesc: 'Regels die beginnen met # worden genegeerd',
        basicsBlankDesc: 'Lege regels worden genegeerd',
        basicsExcludeDesc:
          'Uitsluiten - bestanden in templates/ worden overgeslagen',
        basicsReincludeDesc:
          'Terug opnemen - prefix met ! om uitsluiting ongedaan te maken',
        basicsLastWinsDesc: 'Als meerdere regels overeenkomen, wint de laatste',
        sectionExcludeFolder: 'Een map uitsluiten',
        excludeFolderAllFilesDesc: 'Alle bestanden in templates/',
        excludeFolderSameEffectDesc:
          'Hetzelfde effect (afsluitende schuine streep is optioneel)',
        excludeFolderNestedDesc: 'Geneste map',
        sectionReinclude: 'Terug opnemen (een uitsluiting ongedaan maken)',
        reincludeExcludeWholeDesc: 'Sluit de hele map uit',
        reincludeKeepDesc: 'Maar blijf dit specifieke bestand bijhouden',
        sectionWildcards: 'Jokertekens',
        wildcardStarDesc: 'Alle tekens behalve /',
        wildcardDoubleStarDesc: 'Alle tekens inclusief / (over mappen heen)',
        wildcardQuestionDesc: 'Precies één teken',
        sectionWildcardExamples: 'Voorbeelden met jokertekens',
        wildcardExCanvasRootDesc:
          'Bestanden die eindigen op .canvas.md in de hoofdmap van de kluis',
        wildcardExCanvasAnyDesc:
          'Bestanden die eindigen op .canvas.md in een willekeurige map',
        wildcardExDailyDesc: 'Bestanden zoals daily/2024-01-01.md',
        wildcardExTwoCharDesc: 'Bestandsnamen van twee tekens in notes/',
        sectionSpecificFiles: 'Specifieke bestanden',
        specificFilesOneExactDesc: 'Eén exact bestand',
        specificFilesRootDesc: 'Een bestand in de hoofdmap van de kluis',
        sectionPathsWithSpaces: 'Paden met spaties',
        pathsWithSpacesAsIsDesc: 'Schrijf het pad gewoon zoals het is',
        pathsWithSpacesNoQuotesDesc: 'Geen aanhalingstekens nodig rond spaties',
        sectionNonLatin: 'Niet-Latijnse tekens',
        nonLatinCyrillicDesc: 'Cyrillische mapnaam',
        nonLatinChineseDesc: 'Chinese tekens',
        nonLatinFullPathDesc: 'Volledig niet-Latijns pad',
        sectionObsidianExamples: 'Obsidian-specifieke voorbeelden',
        obsidianTemplateFolderDesc: 'Sjabloonmap',
        obsidianDailyFolderDesc: 'Map met dagelijkse notities',
        obsidianAttachmentsDesc: 'Map met bijlagen / media',
        obsidianCanvasDesc: 'Alle canvasbestanden',
        obsidianExcalidrawDesc:
          "Excalidraw drawings by file name (matches only the default suffix; the 'Include Excalidraw drawings' toggle is the reliable switch)",
        obsidianInboxDesc: 'Map voor inbox / kladblok',
        obsidianArchiveDesc: 'Gearchiveerde notities',
        sectionAllowlist:
          'Witte-lijstmodus (alleen specifieke mappen bijhouden)',
        allowlistExcludeEverythingDesc: 'Sluit eerst alles uit',
        allowlistReincludeWantedDesc: 'Neem dan alleen op wat u wilt',
        allowlistReincludeAnotherDesc: 'Neem nog een map terug op',
        emptyNote:
          'Wanneer dit veld leeg is, krijgen alle notities automatische datumupdates.',
      },
    },
    inversions: {
      heading: 'Datum van wijziging vóór datum van aanmaak',
      strategy: {
        name: 'Hoe datums in verkeerde volgorde te herstellen',
        desc: 'Wat te doen wanneer de laatst-bewerkt-datum vroeger is dan de aanmaakdatum. Geldt voor automatische bewerkingen en stelt de standaard in voor het bulkhulpmiddel.',
        optionDisabled: 'Niet herstellen (alleen detecteren)',
        optionCreatedToUpdated:
          'Stel de aanmaakdatum gelijk aan de laatst-bewerkt-datum',
        optionUpdatedToCreated:
          'Stel de laatst-bewerkt-datum gelijk aan de aanmaakdatum',
        optionMaxAll: 'Stel beide in op de meest recente datum',
      },
      tolerance: {
        name: 'Kleine verschillen negeren (seconden)',
        desc: 'Negeer datums in verkeerde volgorde wanneer het verschil kleiner is dan dit. Een kleine waarde verbergt kleine klokverschillen.',
      },
    },
    advanced: {
      pageName: 'Geavanceerd',
      pageDesc: 'Opties voor timing, cache en automatisering.',
      newFileDelay: {
        name: 'Vertraging voor nieuwe bestanden',
        desc: 'Wacht dit aantal milliseconden voordat een datum op een nieuw aangemaakte notitie wordt gezet. Helpt conflicten met sjabloon-plug-ins te voorkomen. Stel in op 0 om uit te schakelen.',
      },
      autoPopulateCache: {
        name: 'Cache automatisch vullen bij opstarten',
        desc: 'Wanneer de plug-in laadt, bouw wijzigingsdetectiegegevens op voor notities die deze nog niet hebben. Wordt op de achtergrond uitgevoerd.',
      },
      maxCacheEntries: {
        name: 'Maximaal aantal cache-items',
        desc: 'Wanneer de cache deze limiet overschrijdt, worden de oudste ongebruikte items verwijderd. 0 = geen limiet.',
      },
      skipRenameLinkUpdates: {
        name: 'Experimenteel: datum niet bijwerken na het hernoemen van een notitie',
        desc: 'Experimenteel. Wanneer je een notitie hernoemt, behouden de notities die ernaar linken hun bestaande datum in plaats van een nieuwe te krijgen. Werkt alleen met links in [[wikilink]]-stijl en bij het hernoemen van een enkele notitie, niet van een map. In zeldzame gevallen werkt een eigen bewerking die alleen een link wijzigt de datum niet bij. Vereist dat "Echte inhoudswijzigingen detecteren" aan blijft.',
      },
      postUpdateCommand: {
        name: 'Opdracht na update',
        desc: 'Voer een Obsidian-opdracht uit nadat een datum is bijgewerkt. Laat leeg om uit te schakelen.',
        optionNone: 'Geen',
      },
    },
    bulk: {
      heading: 'Bulkbewerkingen',
      populate: {
        name: 'Datums instellen vanuit de eigen datums van het bestand',
        desc: 'Vul de aanmaak- en laatst-bewerkt-datums in vanuit de eigen aanmaak- en wijzigingsdatums van elk bestand op schijf. Ideaal voor de eerste instelling.',
        button: 'Datums invullen',
      },
      rename: {
        name: 'Een eigenschap hernoemen',
        desc: 'Verplaats waarden van een oude eigenschapsnaam naar een nieuwe in alle notities. Handig na het wijzigen van een eigenschapsnaam hierboven.',
        button: 'Eigenschap hernoemen',
      },
      reformat: {
        name: 'Bestaande datums opnieuw opmaken',
        desc: 'Zoek datums in een oud formaat en herschrijf ze in uw huidige formaat. Handig na het wijzigen van het datumformaat hierboven.',
        button: 'Datums opnieuw opmaken',
      },
      findInversions: {
        name: 'Datums in verkeerde volgorde zoeken',
        desc: 'Scan uw notities en toon degene waarvan de laatst-bewerkt-datum vroeger is dan de aanmaakdatum. U kunt vervolgens de hierboven gekozen oplossing toepassen.',
        button: 'Datums in verkeerde volgorde zoeken',
      },
      rebuildCache: {
        name: 'Hashcache opnieuw opbouwen',
        desc: 'Herbereken wijzigingsdetectiegegevens (inhoud-hashes) voor al uw notities. Handig na het wijzigen van wat hierboven als een wijziging telt.',
        button: 'Cache opnieuw opbouwen',
      },
    },
  },
  modals: {
    populate: {
      configureTitle: 'Datums instellen vanuit de eigen datums van het bestand',
      configureSubtitleLine1: 'Vul de aanmaak- en laatst-bewerkt-datums in',
      configureSubtitleLine2:
        'vanuit de eigen aanmaak- en wijzigingsdatums van elk bestand op schijf.',
      modeName: 'Welke datums instellen',
      modeDesc: 'Kies welke datums u wilt invullen.',
      modeOptionBoth: 'Zowel aangemaakt als bijgewerkt',
      modeOptionCreated: 'Alleen aanmaakdatums',
      modeOptionUpdated: 'Alleen wijzigingsdatums',
      overrideName: 'Bestanden die al datums hebben',
      overrideDesc:
        'Vul alleen de ontbrekende datums in, of overschrijf de bestaande.',
      overrideOptionFillMissing: 'Alleen ontbrekende invullen (veilig)',
      overrideOptionOverwriteAll: 'Alles overschrijven (vervangt bestaande)',
      autoUpdateNoteTitle: 'Opmerking over automatische datums:',
      autoUpdateNoteBody:
        'Als automatische datums ingeschakeld zijn geweest, weerspiegelen de eigen datums van het bestand op schijf mogelijk al de bewerkingen van de plug-in zelf, niet de oorspronkelijke datums. Gebruik deze functie voor het beste resultaat voordat u automatische datums inschakelt of direct na het installeren van de plug-in.',
      warningTitleCreatedUnreliable:
        'De aanmaakdatum van het bestand is onbetrouwbaar op sommige platforms',
      warningTitlePlatformNote: 'Platformopmerking',
      platformMacWin: 'macOS / Windows',
      platformMacWinNote: 'echte aanmaakdatum van het bestand',
      platformLinux: 'Linux',
      platformLinuxNote:
        'systeem meldt een latere datum, niet de echte aanmaakdatum',
      platformAndroid: 'Android',
      platformAndroidNote: 'hangt af van het apparaat, vaak onbetrouwbaar',
      platformIos: 'iOS',
      platformIosNote: 'doorgaans betrouwbaar',
      platformReliable: 'Betrouwbaar',
      platformUnreliable: 'ONBETROUWBAAR',
      platformLineName: '{name}: {prefix}',
      platformYourPlatformSuffix: ' (uw platform)',
      syncNoteLine1:
        'Gesynchroniseerde kluizen: bestandsdatums kunnen worden gereset door synchronisatiediensten',
      syncNoteLine2: '(Obsidian Sync, iCloud, Dropbox, Git).',
      syncNoteLine3:
        'De laatst-bewerkt-datum is doorgaans betrouwbaarder dan de aanmaakdatum.',
      recommendation:
        'Aanbeveling: controleer de resultaten na het uitvoeren. Maak eerst een back-up.',
      overwriteWarning:
        'Dit vervangt bestaande datums in uw notities. Dit kan niet ongedaan worden gemaakt. Maak eerst een back-up.',
      noPropertyConfigured:
        'Geen eigenschapsnaam geconfigureerd voor: {missing}. Controleer de plug-in-instellingen.',
      previewTitle: 'Voorbeeld: datums instellen',
      noFilesNeedUpdating:
        'Geen bestanden hoeven te worden bijgewerkt. Alle in aanmerking komende bestanden hebben al de gevraagde datums.',
      previewOverwriteWarning:
        'Overschrijfmodus: bestaande datums worden vervangen. Dit kan niet ongedaan worden gemaakt. Maak eerst een back-up.',
      settingDates: 'Datums instellen…',
      stopped: 'Gestopt.',
      doneWithErrorsSubtitle: '{processed} bestand(en) bijgewerkt.',
      doneTitle: 'Klaar! {processed} bestand(en) bijgewerkt.',
    },
    rename: {
      configureTitle: 'Een eigenschap hernoemen',
      configureSubtitle:
        'Verplaats waarden van de ene eigenschapsnaam naar de andere in alle notities.',
      validationEnterOld: 'Voer de oude eigenschapsnaam in om door te gaan.',
      validationEnterNew: 'Voer de nieuwe eigenschapsnaam in om door te gaan.',
      validationMustDiffer:
        'Oude en nieuwe eigenschapsnaam moeten verschillen.',
      oldKeyName: 'Oude eigenschapsnaam',
      oldKeyDesc:
        'De eigenschapsnaam die momenteel in uw notities wordt gebruikt.',
      oldKeyPlaceholder: 'Date_created',
      newKeyName: 'Nieuwe eigenschapsnaam',
      newKeyDesc: 'De nieuwe eigenschapsnaam om te gebruiken.',
      newKeyPlaceholder: 'Created',
      deleteOldName: 'Oude eigenschap verwijderen na hernoemen',
      deleteOldDesc:
        'Verwijder de oude eigenschap na het kopiëren van de waarde naar de nieuwe.',
      namesCannotBeEmpty: 'Eigenschapsnamen mogen niet leeg zijn.',
      previewTitle: 'Voorbeeld: eigenschap hernoemen',
      noNotesUseProperty:
        'Geen enkele notitie gebruikt de eigenschap "{oldKey}".',
      conflictWarning:
        '{conflicts} notitie(s) hebben al de eigenschap "{newKey}". De bestaande waarde wordt overschreven.',
      columnArrowNew: '→ {newKey}',
      deleteWarning:
        'De oude eigenschap wordt verwijderd na het kopiëren. Dit kan niet ongedaan worden gemaakt. Maak eerst een back-up.',
      renamingProperty: 'Eigenschap hernoemen…',
      renameStopped: 'Hernoemen gestopt.',
      doneWithErrorsSubtitle: '{processed} bestand(en) bijgewerkt.',
      doneTitle: 'Klaar! {processed} bestand(en) bijgewerkt.',
    },
    reformat: {
      configureTitle: 'Datumformaat standaardiseren',
      configureSubtitle:
        'Lees bestaande datumwaarden en herschrijf ze met het huidige formaat uit de instellingen.',
      invalidFormat: 'Ongeldig formaat',
      targetFormatName: 'Doelformaat',
      targetFormatDesc: '{currentFormat}',
      scopeName: 'Welke velden opnieuw opmaken',
      scopeDesc: 'Kies welke datums u wilt standaardiseren.',
      scopeOptionAll: 'Alle datums',
      scopeOptionCreated: 'Alleen aangemaakt',
      scopeOptionUpdated: 'Alleen bijgewerkt',
      scopeOptionViewed: 'Alleen bekeken',
      autoDetectNote:
        'Datums worden automatisch herkend uit gangbare formaten (ISO 8601, Europees, VS, numerieke datums) en herschreven in uw huidige formaat.',
      noPropertyConfigured:
        'Geen eigenschapsnaam geconfigureerd voor: {missing}. Controleer de plug-in-instellingen.',
      previewTitle: 'Voorbeeld: datums standaardiseren',
      noChangeAmbiguous:
        'Nog niets om te converteren. {ambiguousCount} datum(s) kunnen op twee manieren worden gelezen en blijven ongewijzigd - kies hierboven een dag/maand-volgorde om ze te converteren.',
      noChangeDefault:
        'Geen bestanden hoeven opnieuw te worden opgemaakt. Alle datums zijn al in het doelformaat of konden niet worden gelezen.',
      errorWarningNoChange:
        '{errorCount} bestand(en) hebben datums die niet konden worden gelezen.',
      errorWarningWillSkip:
        '{errorCount} bestand(en) hebben datums die niet konden worden gelezen. Deze worden overgeslagen.',
      checkNote:
        'Rijen met [check] kunnen op twee manieren worden gelezen - bevestig dat de nieuwe datum er goed uitziet.',
      rewriteWarning:
        'Dit herschrijft bestaande datumwaarden ter plaatse. Dit kan niet ongedaan worden gemaakt. Maak eerst een back-up.',
      ambiguityName: 'Datums die op twee manieren kunnen worden gelezen',
      ambiguityDesc:
        '{ambiguousCount} datum(s) kunnen dag-eerst of maand-eerst betekenen (bijv. 01/05/2024).{detectedHint}',
      detectedHintMonthFirst: ' Uw systeem stelt maand eerst voor.',
      detectedHintDayFirst: ' Uw systeem stelt dag eerst voor.',
      ambiguityOptionSkip: 'Onduidelijke datums ongewijzigd laten',
      ambiguityOptionDmy: 'Dag eerst (01/05 = dag 1, maand 5)',
      ambiguityOptionMdy: 'Maand eerst (01/05 = maand 1, dag 5)',
      cellCouldNotRead: '{oldValue} (kon datum niet lezen)',
      cellConversion: '{oldValue} → {newValue}{check}',
      cellNewValue: '{newValue}{check}',
      cellCheckSuffix: ' [check]',
      reformattingDates: 'Datums opnieuw opmaken…',
      reformatStopped: 'Opnieuw opmaken gestopt.',
      doneWithErrorsSubtitle: '{processed} bestand(en) bijgewerkt.',
      doneTitle: 'Klaar! {processed} bestand(en) bijgewerkt.',
    },
    inversions: {
      scanningTitle: 'Datums in verkeerde volgorde zoeken…',
      foundTitle: '{count} notities met datums in verkeerde volgorde gevonden',
      foundSubtitle:
        'Deze notities hebben een laatst-bewerkt-datum die vroeger is dan de aanmaakdatum. Kies hieronder hoe u ze wilt herstellen, of sluit om handmatig te controleren.',
      noneFound: 'Geen datums in verkeerde volgorde gevonden.',
      strategyName: 'Hoe te herstellen',
      strategyDesc: 'Kies hoe u de datums wilt corrigeren.',
      strategyOptionDisabled: 'Niet herstellen (alleen bekijken)',
      strategyOptionCreatedToUpdated:
        'Stel de aanmaakdatum gelijk aan de laatst-bewerkt-datum',
      strategyOptionUpdatedToCreated:
        'Stel de laatst-bewerkt-datum gelijk aan de aanmaakdatum',
      strategyOptionMaxAll: 'Stel beide in op de meest recente datum',
      toleranceNote:
        'Verschillen onder {tolerance} seconden worden genegeerd (ingesteld in de instellingen).',
      columnDelta: 'Δ',
      fixWarning:
        'Dit wijzigt {count} notities. Dit kan niet ongedaan worden gemaakt. Maak eerst een back-up.',
      fixingDates: 'Datums herstellen…',
      stopped: 'Bulkbewerking gestopt.',
      fixedNotice: '{processed} notitie(s) hersteld.',
      doneWithErrorsSubtitle: '{processed} notitie(s) hersteld.',
      doneTitle: 'Klaar! U kunt dit venster veilig sluiten.',
    },
    rebuildCache: {
      loadingFiles: 'Bestanden laden…',
      confirmTitle:
        'Wijzigingsdetectiegegevens opnieuw opbouwen voor {count} bestanden',
      confirmSubtitle:
        'Dit herberekent de inhoudsvingerafdrukken (inhoud-hashes) die worden gebruikt om echte bewerkingen te herkennen. Het wijzigt uw notities niet.',
      rebuilding: 'Opnieuw opbouwen…',
      stopped: 'Bulkbewerking gestopt.',
      doneWithErrorsSubtitle: '{processed} bestand(en) verwerkt.',
      doneTitle: 'Klaar! U kunt dit venster veilig sluiten.',
    },
  },
};
