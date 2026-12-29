// Chinese (Traditional). Machine-generated baseline. Improvements welcome - see CONTRIBUTING.md.
import type { Strings } from '../index';

export const STRINGS_ZH_TW: Strings = {
  common: {
    run: '執行',
    back: '返回',
    cancel: '取消',
    close: '關閉',
    file: '檔案',
    created: '建立',
    updated: '更新',
    viewed: '檢視',
    createdKeyed: '建立（{key}）',
    updatedKeyed: '更新（{key}）',
    viewedKeyed: '檢視（{key}）',
    scanAndPreview: '掃描並預覽',
    scanningFiles: '正在掃描檔案…',
    doneWithErrors: '完成，有 {errors} 個錯誤。',
  },
  commands: {
    updateCurrentFile: '更新目前檔案的日期',
    toggleAutomaticDates: '開啟或關閉自動日期',
    pauseAutomaticDates: '暫停自動日期 5 分鐘',
  },
  statusBar: {
    on: 'FDM：開啟',
    off: 'FDM：關閉',
    pausedWithMinutes: 'FDM：已暫停（{remaining} 分鐘）',
    tooltip: 'Frontmatter Date Manager：按一下即可開啟或關閉自動日期',
  },
  notices: {
    inversionDetectedAndFixed:
      'Frontmatter Date Manager：偵測到並已修正順序錯誤的日期。請在設定中使用「尋找順序錯誤的日期」進行檢查。',
    timestampsUpdated: '日期已更新。',
    timestampsAlreadyCurrent: 'Timestamps are already up to date.',
    timestampsUpdateScheduled: 'Timestamps will update shortly.',
    ignoredExcalidraw:
      "Excalidraw drawings are excluded. Turn on 'Include Excalidraw drawings' in the plugin settings to add dates to them.",
    ignoredByFilterRule:
      "This file is excluded by a rule in 'Files and folders to skip'.",
    ignoredCanvas: 'Canvas files are not supported.',
    ignoredEmpty: 'This file is empty, so there is nothing to date.',
    ignoredUnchanged: '所有日期都已填寫完成，且此筆記自上次更新後未曾變更。',
    ignoredNoDateKeys:
      'No date property names are configured in the plugin settings.',
    ignoredInvalidPropertyName:
      "外掛設定中的日期屬性名稱無效。'>' 兩側的每一部分都需要名稱，例如 meta > updated。",
    propertySkippedOnce:
      'Frontmatter Date Manager，{file}：{reason} 其他日期照常寫入。此訊息每個工作階段只顯示一次。',
    skippedParentNotGroup: '未寫入 "{name}"："{parent}" 中的值不是群組。',
    skippedSharedGroup:
      '未寫入 "{name}"："{parent}" 透過 YAML 參照（& 和 *）與另一個屬性共用，寫入會同時改變兩者。',
    skippedHoldsContainer:
      '未寫入 "{name}"：該位置是一個群組或清單，外掛從不取代它們。',
    skippedInvalidName:
      '"{name}" 不是有效的屬性名稱：\'>\' 兩側的每一部分都需要名稱。請在外掛設定中修正。',
    ignoredInvalidFileTimes:
      "The file's creation or modification time could not be read.",
    ignoredNotMarkdown: 'Only Markdown notes get date properties.',
    excalidrawHasUnsavedChanges:
      'The drawing has unsaved changes - dates will update after Excalidraw saves it.',
    failedToUpdateWithReason: '更新日期失敗：{reason}',
    failedToUpdate: '更新日期失敗。',
    automaticDatesOn: '自動日期已開啟。',
    automaticDatesOff:
      '自動日期已關閉。日期現在僅能透過命令面板和批次工具變更。',
    automaticDatesPausedForMinutes:
      '自動日期已暫停 {minutes} 分鐘，將自動恢復。',
    automaticDatesResumed: 'Frontmatter Date Manager：自動日期已恢復。',
    nothingToPause: '自動日期已關閉，沒有可暫停的項目。',
    automaticDatesOffSkipped: '自動日期已關閉，因此未更新此筆記。',
    ignoredJustArrived:
      '此筆記剛剛從另一台裝置同步過來。現在寫入日期可能會使那邊仍在輸入的文字遺失。請一分鐘後再試。',
    syncedNoteKeptDate:
      'Frontmatter Date Manager，{file}：此筆記在另一台裝置上被編輯過，但尚未寫入那次編輯的日期。若要寫入該日期，請執行命令「{command}」。',
    syncNotRecognized:
      'Frontmatter Date Manager 無法在此版本的 Obsidian 中辨識透過 Obsidian Sync 傳來的筆記。為避免遺失文字，請在不編輯筆記的裝置上關閉自動日期，並向外掛作者回報。',
    malformedFrontmatter:
      'Frontmatter Date Manager 失敗\n此檔案的屬性格式不正確：{filePath}\n\n{message}',
  },
  bulkChrome: {
    summaryWillChange: '將變更 {changed} 個檔案',
    summarySkipped: '已略過 {skipped} 個',
    summaryErrors: '{errors} 個錯誤',
    pagerPrev: '上一頁',
    pagerNext: '下一頁',
    pageInfo: '第 {current} 頁，共 {total} 頁',
    downloadFullPreview: '下載完整預覽',
    downloadThisList: '下載此清單',
    downloadSuccess: '已下載 {count} 列為 {filename} 至您的下載資料夾。',
    downloadFailed: '無法下載預覽檔案。',
    failureColumnError: '錯誤',
    skippedColumnReason: '原因',
    skippedTableIntro: '{count} 個筆記已略過且未被變更:',
    valuesWillNotBeWrittenIntro:
      '將不會寫入的值：{count} 個。每則筆記的其餘部分將會寫入：',
    valuesNotWrittenIntro: '未寫入的值：{count} 個。每則筆記的其餘部分已寫入：',
    invalidPropertyNames:
      "無效的屬性名稱：{names}。'>' 兩側的每一部分都需要名稱 - 請在外掛設定中修正。",
    skippedUnsavedChanges:
      '該筆記在開啟的編輯器中有未儲存的變更。請儲存或關閉它，然後執行新的預覽。',
    skippedJustArrived:
      'Obsidian Sync 剛剛從另一台裝置傳來此筆記，或即將傳來。現在寫入可能會使那邊仍在輸入的文字遺失。請一分鐘後執行新的預覽。',
    skippedExcalidrawUnsaved:
      'The Excalidraw drawing has unsaved changes or is busy saving. Save or close it, then run a new preview.',
    progressCounter: '{count}/{max}',
  },
  settings: {
    validation: {
      propertyNameRequired: '請輸入屬性名稱。',
      counterNameCollision: '此名稱已被上面的另一個屬性使用。',
      invalidPath: "'>' 兩側的每一部分都需要名稱，例如 meta > updated。",
      dateNameCollision: '此外掛的另一個日期已在使用這個名稱。',
      nestingConflict:
        '這個名稱與此外掛的另一個屬性名稱互相巢狀（如 meta 和 meta > updated）。請使用互不包含的名稱。',
    },
    description: {
      syncIntro:
        '同步服務、備份工具和其他外掛經常在不變更內容的情況下重寫檔案，這會重設檔案在磁碟上的日期，導致無法判斷您實際上次編輯筆記的時間。',
      pluginIntro:
        '此外掛將建立日期與上次編輯日期直接寫入每篇筆記的屬性，並透過比對內容偵測真正的變更，因此您的日期反映的是實際的編輯，而非同步造成的假象。',
    },
    dates: {
      enableNoneHint: '請在上方至少開啟一個日期，以設定此外掛。',
      dotHint:
        "這是一個名稱中含有點的單一屬性。若要將它放入群組，請改用 '>'，例如 meta > updated。",
      automatic: {
        name: '自動日期',
        desc: '讓外掛自動將下方的日期保持在最新狀態：建立日期會在筆記首次編輯時新增，上次編輯日期會在每次編輯時更新，上次開啟日期會在您開啟筆記時新增。關閉後，日期僅能透過「更新目前檔案的日期」命令和批次工具變更。',
        offHint:
          '自動日期已關閉，因此上方的日期不會自動新增或更新。請在上方開啟「自動日期」，或使用「更新目前檔案的日期」命令或批次工具。',
      },
      created: {
        enableName: '追蹤建立日期',
        enableDesc:
          '為尚未擁有建立日期的筆記新增建立日期。此日期會在筆記首次編輯時新增。',
        propertyName: '建立日期屬性',
        propertyDesc:
          "儲存建立日期的屬性名稱。若要將它放入群組，請用 '>' 分隔層級，例如 meta > created。",
        propertyPlaceholder: 'Created',
      },
      updated: {
        enableName: '追蹤上次編輯日期',
        enableDesc: '每當您編輯筆記時更新此日期。',
        propertyName: '更新日期屬性',
        propertyDesc:
          "儲存上次編輯日期的屬性名稱。若要將它放入群組，請用 '>' 分隔層級，例如 meta > updated。",
        propertyPlaceholder: 'Updated',
      },
      updateCount: {
        enableName: '計算編輯次數',
        enableDesc:
          '新增一個數字屬性，每次編輯筆記時加一。這是大略的活動次數，並非精確的歷史紀錄。',
        propertyName: '編輯次數屬性',
        propertyDesc:
          "儲存編輯次數的屬性名稱。若要將它放入群組，請用 '>' 分隔層級，例如 meta > edits。",
      },
      renameAsEdit: {
        enableName: '將重新命名視為編輯',
        enableDesc:
          '在此裝置的 Obsidian 中重新命名筆記時，會像編輯內文一樣更新最後編輯日期。只移動到其他資料夾而不改名則不算。如果 Obsidian 詢問是否更新連結，日期會在你回答後寫入。當新檔案的延遲為 0 時，新筆記的首次命名也算在內。已在電腦上驗證，尚未在手機上驗證。',
      },
      viewed: {
        enableName: '追蹤上次開啟日期',
        enableDesc: '每次開啟筆記時儲存日期。',
        propertyName: '檢視日期屬性',
        propertyDesc:
          "儲存上次開啟日期的屬性名稱。若要將它放入群組，請用 '>' 分隔層級，例如 meta > viewed。",
        propertyPlaceholder: 'Viewed',
      },
    },
    formatting: {
      heading: '日期格式',
      dateFormat: {
        name: '日期格式',
        desc: '日期與時間寫入筆記的方式。',
        formatCodesLink: '查看可用的格式代碼',
        currentlyPreview: '目前：{preview}',
        invalidWithHint: '格式無效。{hint}',
        invalidFormat: '日期格式字串無效。',
        obsidianDefault:
          "Obsidian 預設：yyyy-MM-dd'T'HH:mm:ss（日期與時間，本機時區）",
      },
      timezone: {
        name: '時區',
        desc: '寫入日期時使用的時區。留空則使用您裝置的時區（{localTz}）。',
        placeholder: '本機（{localTz}）',
        resetTooltip: '重設為本機時區',
        invalidTimezone: '無法識別的時區名稱。',
      },
      numberProperties: {
        name: '純數字日期不加引號儲存',
        desc: '若您的日期格式只有數字（例如 unix 時間戳），將其寫成純數字（updated: 1712930400），而非加引號的文字（updated: "1712930400"）。當格式含有連字號或冒號時無效。',
      },
    },
    behavior: {
      heading: '行為',
      statusBarMode: {
        name: '狀態列指示器',
        desc: '何時在狀態列顯示自動日期是否已開啟。按一下指示器即可開啟或關閉。狀態列在行動裝置上無法使用。',
        optionAlways: '一律顯示',
        optionWhenInactive: '僅在關閉或暫停時',
        optionNever: '從不顯示',
      },
      minSeconds: {
        name: '更新之間的最小秒數',
        desc: '避免在您打字或在筆記之間切換時過於頻繁地更新日期。',
      },
      trackExcalidraw: {
        name: 'Include Excalidraw drawings',
        desc: 'Add dates to Excalidraw drawings like to any note. A drawing is never written to while it has unsaved changes, and the last-opened date is never written to drawings. Rename key and Reformat dates always cover every note.',
      },
      changeDetection: {
        name: '變更偵測（內容雜湊）',
        desc: '啟用後，只有在筆記內容確實變更時才寫入上次編輯日期，這可避免同步外掛造成的錯誤更新。',
      },
      hashTrackingMode: {
        name: '什麼算是變更',
        desc: '筆記的哪個部分算是變更。「僅正文」，編輯屬性（標籤、別名等）不會更新日期。「僅屬性」，編輯筆記正文不會更新日期。「兩者」，任何編輯都會更新日期。',
        optionBody: '僅筆記正文（預設）',
        optionFrontmatter: '僅屬性',
        optionBoth: '正文與屬性',
        changedNotice:
          '追蹤模式已變更。請重建雜湊快取（位於大量操作中），以保持日期準確。',
      },
      excludeKeys: {
        name: '略過這些屬性',
        desc: '編輯這些屬性不會更新日期。您可以一次新增多個，以逗號分隔。created、updated 和 viewed 屬性永遠會自動略過。',
        placeholder: '屬性名稱，例如 tags',
        addTooltip: '新增屬性',
        listHeading: '忽略的屬性',
        emptyState: '沒有被忽略的屬性。',
      },
    },
    filterRules: {
      name: '要略過的檔案與資料夾',
      pageDesc: '選擇永遠不會自動更新日期的檔案或資料夾。',
      ruleCount: '規則：{count}',
      descIntro: '選擇要保持原狀的檔案或資料夾（不自動更新日期）。',
      descOnePerLine: '每行一個模式。以下列字元開頭的行：',
      descCommentsAre: ' 是註解。以下列字元開頭：',
      descAddBack: ' 可將路徑重新加回。',
      descLastWins: '若有多行符合，以最後一行為準。',
      advancedSyntaxLink: '進階語法（gitignore 風格）',
      noRulesWarning: '未設定規則，所有筆記都會自動更新日期。',
      placeholderExcludeFolder: '# 排除資料夾',
      placeholderExcludeByPattern: '# 依模式排除',
      placeholderReinclude: '# 重新納入特定檔案',
      parseError: '第 {lineNumber} 行：{message} - "{text}"',
      previewButton: '預覽符合的檔案',
      previewSummary: '追蹤 {tracked} 篇筆記，略過 {excluded} 篇筆記',
      skippedFilesSummary: '已略過的檔案（{excluded}）',
      skippedMore: '...還有 {count} 個',
      reference: {
        summary: '模式語法參考',
        sectionBasics: '語法基礎',
        basicsCommentDesc: '以 # 開頭的行會被忽略',
        basicsBlankDesc: '空白行會被忽略',
        basicsExcludeDesc: '排除，templates/ 內的檔案會被略過',
        basicsReincludeDesc: '重新納入，以 ! 為前綴可取消排除',
        basicsLastWinsDesc: '當多條規則符合時，以最後一條為準',
        sectionExcludeFolder: '排除資料夾',
        excludeFolderAllFilesDesc: 'templates/ 內的所有檔案',
        excludeFolderSameEffectDesc: '效果相同（結尾的斜線為選用）',
        excludeFolderNestedDesc: '巢狀資料夾',
        sectionReinclude: '重新納入（取消排除）',
        reincludeExcludeWholeDesc: '排除整個資料夾',
        reincludeKeepDesc: '但繼續追蹤這個特定檔案',
        sectionWildcards: '萬用字元',
        wildcardStarDesc: '除 / 以外的任何字元',
        wildcardDoubleStarDesc: '包含 / 在內的任何字元（跨越資料夾）',
        wildcardQuestionDesc: '剛好一個字元',
        sectionWildcardExamples: '萬用字元範例',
        wildcardExCanvasRootDesc: '儲存庫根目錄中以 .canvas.md 結尾的檔案',
        wildcardExCanvasAnyDesc: '任何資料夾中以 .canvas.md 結尾的檔案',
        wildcardExDailyDesc: '像 daily/2024-01-01.md 這樣的檔案',
        wildcardExTwoCharDesc: 'notes/ 中兩個字元的檔名',
        sectionSpecificFiles: '特定檔案',
        specificFilesOneExactDesc: '一個確切的檔案',
        specificFilesRootDesc: '儲存庫根目錄中的檔案',
        sectionPathsWithSpaces: '含空格的路徑',
        pathsWithSpacesAsIsDesc: '直接照原樣寫出路徑',
        pathsWithSpacesNoQuotesDesc: '空格周圍不需要引號',
        sectionNonLatin: '非拉丁字元',
        nonLatinCyrillicDesc: '西里爾文資料夾名稱',
        nonLatinChineseDesc: '中文字元',
        nonLatinFullPathDesc: '完整的非拉丁路徑',
        sectionObsidianExamples: 'Obsidian 專屬範例',
        obsidianTemplateFolderDesc: '範本資料夾',
        obsidianDailyFolderDesc: '每日筆記資料夾',
        obsidianAttachmentsDesc: '附件／媒體資料夾',
        obsidianCanvasDesc: '所有畫布檔案',
        obsidianExcalidrawDesc:
          "Excalidraw drawings by file name (matches only the default suffix; the 'Include Excalidraw drawings' toggle is the reliable switch)",
        obsidianInboxDesc: '收件匣／草稿資料夾',
        obsidianArchiveDesc: '已封存的筆記',
        sectionAllowlist: '白名單模式（只追蹤特定資料夾）',
        allowlistExcludeEverythingDesc: '先排除所有內容',
        allowlistReincludeWantedDesc: '再只重新納入您想要的內容',
        allowlistReincludeAnotherDesc: '重新納入另一個資料夾',
        emptyNote: '當此欄位為空時，所有筆記都會自動更新日期。',
      },
    },
    inversions: {
      heading: '編輯日期早於建立日期',
      strategy: {
        name: '如何修正順序錯誤的日期',
        desc: '當上次編輯日期早於建立日期時該怎麼做。適用於自動編輯，並設定大量工具的預設值。',
        optionDisabled: '不修正（僅偵測）',
        optionCreatedToUpdated: '將建立日期設為上次編輯日期',
        optionUpdatedToCreated: '將上次編輯日期設為建立日期',
        optionMaxAll: '兩者都設為最近的日期',
      },
      tolerance: {
        name: '忽略細微差異（秒）',
        desc: '當間隔小於此值時忽略順序錯誤的日期。較小的值可隱藏細微的時鐘差異。',
      },
    },
    advanced: {
      pageName: '進階',
      pageDesc: '時間、快取和自動化選項。',
      newFileDelay: {
        name: '新檔案延遲',
        desc: '在為新建立的筆記標記日期前等待這麼多毫秒。有助於避免與範本外掛衝突。設為 0 可關閉。',
      },
      autoPopulateCache: {
        name: '啟動時自動填入快取',
        desc: '外掛載入時，為尚未擁有變更偵測資料的筆記建立該資料。於背景執行。',
      },
      maxCacheEntries: {
        name: '最大快取項目數',
        desc: '當快取超過此上限時，會移除最舊的未使用項目。0 = 無限制。',
      },
      skipRenameLinkUpdates: {
        name: '實驗性：重新命名筆記後不更新日期',
        desc: '實驗性功能。重新命名筆記時，連結到它的筆記會保留原有日期，而不是取得新日期。僅適用於 [[wikilink]] 樣式的連結，且僅在重新命名單一筆記（而非資料夾）時生效。在極少數情況下，你自己只修改連結的編輯可能不會更新日期。需要保持開啟「偵測真實內容變更」。',
      },
      postUpdateCommand: {
        name: '更新後執行命令',
        desc: '在日期更新後執行一個 Obsidian 命令。留空可關閉。',
        optionNone: '無',
      },
    },
    bulk: {
      heading: '大量操作',
      populate: {
        name: '依檔案自身的日期設定日期',
        desc: '依每個檔案在磁碟上自身的建立與修改日期填入建立日期與上次編輯日期。非常適合首次設定。',
        button: '填入日期',
      },
      rename: {
        name: '重新命名屬性',
        desc: '在所有筆記中將值從舊屬性名稱移到新屬性名稱。在上方變更屬性名稱後很有用。',
        button: '重新命名屬性',
      },
      reformat: {
        name: '重新格式化現有日期',
        desc: '找出以舊格式寫入的日期，並以您目前的格式重寫。在上方變更日期格式後很有用。',
        button: '重新格式化日期',
      },
      findInversions: {
        name: '尋找順序錯誤的日期',
        desc: '掃描您的筆記，列出上次編輯日期早於建立日期的筆記。接著您可以套用上方所選的修正方式。',
        button: '尋找順序錯誤的日期',
      },
      rebuildCache: {
        name: '重建雜湊快取',
        desc: '為您的所有筆記重新計算變更偵測資料（內容雜湊）。在上方變更何謂變更後很有用。',
        button: '重建快取',
      },
    },
  },
  modals: {
    populate: {
      configureTitle: '依檔案自身的日期設定日期',
      configureSubtitleLine1: '填入建立日期與上次編輯日期',
      configureSubtitleLine2: '依每個檔案在磁碟上自身的建立與修改日期。',
      modeName: '要設定哪些日期',
      modeDesc: '選擇要填入哪些日期。',
      modeOptionBoth: '建立與更新兩者',
      modeOptionCreated: '僅建立日期',
      modeOptionUpdated: '僅更新日期',
      overrideName: '已有日期的檔案',
      overrideDesc: '只填入缺少的日期，或覆寫現有的日期。',
      overrideOptionFillMissing: '只填入缺少的（安全）',
      overrideOptionOverwriteAll: '全部覆寫（取代現有的）',
      autoUpdateNoteTitle: '關於自動日期的注意事項：',
      autoUpdateNoteBody:
        '若自動日期一直處於開啟狀態，檔案在磁碟上自身的日期可能已反映外掛自己的編輯，而非原始日期。為求最佳結果，請在開啟自動日期前，或剛安裝外掛後使用此功能。',
      warningTitleCreatedUnreliable: '檔案的建立日期在某些平台上並不可靠',
      warningTitlePlatformNote: '平台注意事項',
      platformMacWin: 'macOS / Windows',
      platformMacWinNote: '真正的檔案建立日期',
      platformLinux: 'Linux',
      platformLinuxNote: '系統回報的是較晚的日期，而非真正的建立日期',
      platformAndroid: 'Android',
      platformAndroidNote: '視裝置而定，通常不可靠',
      platformIos: 'iOS',
      platformIosNote: '一般而言可靠',
      platformReliable: '可靠',
      platformUnreliable: '不可靠',
      platformLineName: '{name}: {prefix}',
      platformYourPlatformSuffix: '（您的平台）',
      syncNoteLine1: '已同步的儲存庫：檔案日期可能被同步服務重設',
      syncNoteLine2: '(Obsidian Sync, iCloud, Dropbox, Git).',
      syncNoteLine3: '上次編輯日期通常比建立日期更可靠。',
      recommendation: '建議：執行後檢查結果。請先做好備份。',
      overwriteWarning:
        '這會取代您筆記中現有的日期。此操作無法復原。請先做好備份。',
      noPropertyConfigured:
        '尚未為以下項目設定屬性名稱：{missing}。請檢查外掛設定。',
      previewTitle: '預覽：設定日期',
      noFilesNeedUpdating:
        '沒有需要更新的檔案。所有符合的檔案都已具備所要求的日期。',
      previewOverwriteWarning:
        '覆寫模式：現有的日期將被取代。此操作無法復原。請先做好備份。',
      settingDates: '正在設定日期…',
      stopped: '已停止。',
      doneWithErrorsSubtitle: '已更新 {processed} 個檔案。',
      doneTitle: '完成！已更新 {processed} 個檔案。',
    },
    rename: {
      configureTitle: '重新命名屬性',
      configureSubtitle: '在所有筆記中將值從一個屬性名稱移到另一個。',
      validationEnterOld: '請輸入舊屬性名稱以繼續。',
      validationEnterNew: '請輸入新屬性名稱以繼續。',
      validationMustDiffer: '舊屬性名稱與新屬性名稱必須不同。',
      oldKeyName: '舊屬性名稱',
      oldKeyDesc: '您筆記中目前使用的屬性名稱。',
      oldKeyPlaceholder: 'Date_created',
      newKeyName: '新屬性名稱',
      newKeyDesc: '要使用的新屬性名稱。',
      newKeyPlaceholder: 'Created',
      deleteOldName: '重新命名後刪除舊屬性',
      deleteOldDesc: '將值複製到新屬性後，移除舊屬性。',
      namesCannotBeEmpty: '屬性名稱不可為空。',
      previewTitle: '預覽：重新命名屬性',
      noNotesUseProperty: '沒有筆記使用屬性「{oldKey}」。',
      conflictWarning:
        '{conflicts} 篇筆記已有屬性「{newKey}」。現有的值將被覆寫。',
      columnArrowNew: '→ {newKey}',
      deleteWarning: '複製後將刪除舊屬性。此操作無法復原。請先做好備份。',
      renamingProperty: '正在重新命名屬性…',
      renameStopped: '重新命名已停止。',
      doneWithErrorsSubtitle: '已更新 {processed} 個檔案。',
      doneTitle: '完成！已更新 {processed} 個檔案。',
    },
    reformat: {
      configureTitle: '統一日期格式',
      configureSubtitle: '解析現有的日期值，並以設定中的目前格式重寫。',
      invalidFormat: '格式無效',
      targetFormatName: '目標格式',
      targetFormatDesc: '{currentFormat}',
      scopeName: '要重新格式化哪些欄位',
      scopeDesc: '選擇要統一哪些日期。',
      scopeOptionAll: '所有日期',
      scopeOptionCreated: '僅建立',
      scopeOptionUpdated: '僅更新',
      scopeOptionViewed: '僅檢視',
      autoDetectNote:
        '日期會從常見格式（ISO 8601、歐式、美式、數字日期）自動偵測，並以您目前的格式重寫。',
      noPropertyConfigured:
        '尚未為以下項目設定屬性名稱：{missing}。請檢查外掛設定。',
      previewTitle: '預覽：統一日期',
      noChangeAmbiguous:
        '目前沒有可轉換的內容。{ambiguousCount} 個日期可有兩種解讀方式，因此保持不變，請在上方選擇日／月順序以進行轉換。',
      noChangeDefault:
        '沒有需要重新格式化的檔案。所有日期已是目標格式，或無法解析。',
      errorWarningNoChange: '{errorCount} 個檔案的日期無法解析。',
      errorWarningWillSkip: '{errorCount} 個檔案的日期無法解析。這些將被略過。',
      checkNote: '標示 [check] 的列可有兩種解讀方式，請確認新日期看起來正確。',
      rewriteWarning:
        '這會就地重寫現有的日期值。此操作無法復原。請先做好備份。',
      ambiguityName: '可有兩種解讀方式的日期',
      ambiguityDesc:
        '{ambiguousCount} 個日期可能是日在前或月在前（例如 01/05/2024）。{detectedHint}',
      detectedHintMonthFirst: ' 您的系統建議月在前。',
      detectedHintDayFirst: ' 您的系統建議日在前。',
      ambiguityOptionSkip: '保持不明確的日期不變',
      ambiguityOptionDmy: '日在前（01/05 = 1 日，5 月）',
      ambiguityOptionMdy: '月在前（01/05 = 1 月，5 日）',
      cellCouldNotRead: '{oldValue}（無法讀取日期）',
      cellConversion: '{oldValue} → {newValue}{check}',
      cellNewValue: '{newValue}{check}',
      cellCheckSuffix: ' [check]',
      reformattingDates: '正在重新格式化日期…',
      reformatStopped: '重新格式化已停止。',
      doneWithErrorsSubtitle: '已更新 {processed} 個檔案。',
      doneTitle: '完成！已更新 {processed} 個檔案。',
    },
    inversions: {
      scanningTitle: '正在尋找順序錯誤的日期…',
      foundTitle: '找到 {count} 篇日期順序錯誤的筆記',
      foundSubtitle:
        '這些筆記的上次編輯日期早於建立日期。請在下方選擇如何修正，或關閉以手動檢查。',
      noneFound: '未找到順序錯誤的日期。',
      strategyName: '如何修正',
      strategyDesc: '選擇如何修正日期。',
      strategyOptionDisabled: '不修正（僅檢查）',
      strategyOptionCreatedToUpdated: '將建立日期設為上次編輯日期',
      strategyOptionUpdatedToCreated: '將上次編輯日期設為建立日期',
      strategyOptionMaxAll: '兩者都設為最近的日期',
      toleranceNote: '忽略小於 {tolerance} 秒的差異（於設定中設定）。',
      columnDelta: 'Δ',
      fixWarning: '這會修改 {count} 篇筆記。此操作無法復原。請先做好備份。',
      fixingDates: '正在修正日期…',
      stopped: '大量操作已停止。',
      fixedNotice: '已修正 {processed} 篇筆記。',
      doneWithErrorsSubtitle: '已修正 {processed} 篇筆記。',
      doneTitle: '完成！您可以安全地關閉此視窗。',
    },
    rebuildCache: {
      loadingFiles: '正在載入檔案…',
      confirmTitle: '為 {count} 個檔案重建變更偵測資料',
      confirmSubtitle:
        '這會重新計算用於偵測真正編輯的內容指紋（內容雜湊）。它不會變更您的筆記。',
      rebuilding: '正在重建…',
      stopped: '大量操作已停止。',
      doneWithErrorsSubtitle: '已處理 {processed} 個檔案。',
      doneTitle: '完成！您可以安全地關閉此視窗。',
    },
  },
};
