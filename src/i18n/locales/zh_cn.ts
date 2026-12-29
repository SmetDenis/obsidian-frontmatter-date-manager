// src/i18n/locales/zh_cn.ts
// Chinese (Simplified). Machine-generated baseline. Improvements welcome - see CONTRIBUTING.md.
// Keep {token} placeholders byte-identical to English. No em/en dashes.
// Every key is declared (completeness is enforced by the Strings type and by
// i18n.test.ts). Pure-identifier / symbol leaves (OS names, the Delta glyph,
// '{currentFormat}') intentionally mirror the English value verbatim.
import type { Strings } from '../index';

export const STRINGS_ZH_CN: Strings = {
  common: {
    run: '运行',
    back: '返回',
    cancel: '取消',
    close: '关闭',
    file: '文件',
    created: '创建',
    updated: '修改',
    viewed: '查看',
    createdKeyed: '创建（{key}）',
    updatedKeyed: '修改（{key}）',
    viewedKeyed: '查看（{key}）',
    scanAndPreview: '扫描并预览',
    scanningFiles: '正在扫描文件…',
    doneWithErrors: '完成，出现 {errors} 个错误。',
  },
  commands: {
    updateCurrentFile: '更新当前文件的日期',
    toggleAutomaticDates: '开启或关闭自动日期',
    pauseAutomaticDates: '暂停自动日期 5 分钟',
  },
  statusBar: {
    on: 'FDM：开启',
    off: 'FDM：关闭',
    pausedWithMinutes: 'FDM：已暂停（{remaining} 分钟）',
    tooltip: 'Frontmatter Date Manager：点击开启或关闭自动日期',
  },
  notices: {
    inversionDetectedAndFixed:
      'Frontmatter Date Manager：检测到并已修复顺序错误的日期。请在设置中使用“查找顺序错误的日期”进行核查。',
    timestampsUpdated: '日期已更新。',
    timestampsAlreadyCurrent: 'Timestamps are already up to date.',
    timestampsUpdateScheduled: 'Timestamps will update shortly.',
    ignoredExcalidraw:
      "Excalidraw drawings are excluded. Turn on 'Include Excalidraw drawings' in the plugin settings to add dates to them.",
    ignoredByFilterRule:
      "This file is excluded by a rule in 'Files and folders to skip'.",
    ignoredCanvas: 'Canvas files are not supported.',
    ignoredEmpty: 'This file is empty, so there is nothing to date.',
    ignoredUnchanged: '所有日期均已填写，且笔记自上次更新以来未发生变化。',
    ignoredNoDateKeys:
      'No date property names are configured in the plugin settings.',
    ignoredInvalidPropertyName:
      "插件设置中的日期属性名称无效。'>' 两侧的每一部分都需要名称，例如 meta > updated。",
    propertySkippedOnce:
      'Frontmatter Date Manager，{file}：{reason} 其他日期照常写入。此消息每个会话只显示一次。',
    skippedParentNotGroup: '未写入 "{name}"："{parent}" 中的值不是分组。',
    skippedSharedGroup:
      '未写入 "{name}"："{parent}" 通过 YAML 引用（& 和 *）与另一个属性共用，写入会同时改变两者。',
    skippedHoldsContainer:
      '未写入 "{name}"：该位置是一个分组或列表，插件从不替换它们。',
    skippedInvalidName:
      '"{name}" 不是有效的属性名称：\'>\' 两侧的每一部分都需要名称。请在插件设置中修正。',
    ignoredInvalidFileTimes:
      "The file's creation or modification time could not be read.",
    ignoredNotMarkdown: 'Only Markdown notes get date properties.',
    excalidrawHasUnsavedChanges:
      'The drawing has unsaved changes - dates will update after Excalidraw saves it.',
    failedToUpdateWithReason: '更新日期失败：{reason}',
    failedToUpdate: '更新日期失败。',
    automaticDatesOn: '自动日期已开启。',
    automaticDatesOff:
      '自动日期已关闭。现在只能通过命令面板和批量工具更改日期。',
    automaticDatesPausedForMinutes:
      '自动日期已暂停 {minutes} 分钟，将自动恢复。',
    automaticDatesResumed: 'Frontmatter Date Manager：自动日期已恢复。',
    nothingToPause: '自动日期已关闭，没有可暂停的内容。',
    automaticDatesOffSkipped: '自动日期已关闭，因此未更新此笔记。',
    ignoredJustArrived:
      '此笔记刚刚从另一台设备同步过来。现在写入日期可能会使那边仍在输入的文字丢失。请一分钟后重试。',
    syncedNoteKeptDate:
      'Frontmatter Date Manager，{file}：此笔记在另一台设备上被编辑过，但尚未写入那次编辑的日期。要写入该日期，请运行命令“{command}”。',
    syncNotRecognized:
      'Frontmatter Date Manager 无法在此版本的 Obsidian 中识别通过 Obsidian Sync 传来的笔记。为避免丢失文字，请在不编辑笔记的设备上关闭自动日期，并向插件作者反馈。',
    malformedFrontmatter:
      'Frontmatter Date Manager 失败\n该文件的属性格式有误：{filePath}\n\n{message}',
  },
  bulkChrome: {
    summaryWillChange: '将更改 {changed} 个文件',
    summarySkipped: '已跳过 {skipped} 个',
    summaryErrors: '{errors} 个错误',
    pagerPrev: '上一页',
    pagerNext: '下一页',
    pageInfo: '第 {current} 页，共 {total} 页',
    downloadFullPreview: '下载完整预览',
    downloadThisList: '下载此列表',
    downloadSuccess: '已下载 {count} 行，文件 {filename} 已保存到下载文件夹。',
    downloadFailed: '无法下载预览文件。',
    failureColumnError: '错误',
    skippedColumnReason: '原因',
    skippedTableIntro: '{count} 个笔记已跳过且未被更改:',
    valuesWillNotBeWrittenIntro:
      '将不会写入的值：{count} 个。每个笔记的其余部分将会写入：',
    valuesNotWrittenIntro: '未写入的值：{count} 个。每个笔记的其余部分已写入：',
    invalidPropertyNames:
      "无效的属性名称：{names}。'>' 两侧的每一部分都需要名称 - 请在插件设置中修正。",
    skippedUnsavedChanges:
      '该笔记在打开的编辑器中有未保存的更改。请保存或关闭它，然后运行新的预览。',
    skippedJustArrived:
      'Obsidian Sync 刚刚从另一台设备传来此笔记，或即将传来。现在写入可能会使那边仍在输入的文字丢失。请一分钟后运行新的预览。',
    skippedExcalidrawUnsaved:
      'The Excalidraw drawing has unsaved changes or is busy saving. Save or close it, then run a new preview.',
    progressCounter: '{count}/{max}',
  },
  settings: {
    validation: {
      propertyNameRequired: '请输入属性名称。',
      counterNameCollision: '该名称已被上面的另一个属性使用。',
      invalidPath: "'>' 两侧的每一部分都需要名称，例如 meta > updated。",
      dateNameCollision: '此插件的另一个日期已在使用该名称。',
      nestingConflict:
        '该名称与此插件的另一个属性名称互相嵌套（如 meta 和 meta > updated）。请使用互不包含的名称。',
    },
    description: {
      syncIntro:
        '同步服务、备份工具和其他插件经常在不改变内容的情况下重写文件，这会重置文件在磁盘上的日期。结果你无法判断自己上次实际编辑笔记的时间。',
      pluginIntro:
        '本插件将创建日期和最后编辑日期直接写入每条笔记的属性，并通过比较内容来识别真实改动，因此你的日期反映的是真实编辑，而不是同步产生的痕迹。',
    },
    dates: {
      enableNoneHint: '请至少开启上方的一项日期来设置插件。',
      dotHint:
        "这是一个名称中带点的单个属性。若要将其放入分组，请改用 '>'，例如 meta > updated。",
      automatic: {
        name: '自动日期',
        desc: '让插件自动保持以下日期为最新：创建日期在笔记首次编辑时添加，最后编辑日期在每次编辑时更新，最后打开日期在打开笔记时添加。关闭后，日期只能通过“更新当前文件的日期”命令和批量工具更改。',
        offHint:
          '自动日期已关闭，因此上方的日期不会自动添加或更新。请在上方开启“自动日期”，或使用“更新当前文件的日期”命令或批量工具。',
      },
      created: {
        enableName: '跟踪创建日期',
        enableDesc:
          '为还没有创建日期的笔记添加创建日期。该日期在笔记首次编辑时添加。',
        propertyName: '创建日期属性',
        propertyDesc:
          "保存创建日期的属性名。若要将其放入分组，请用 '>' 分隔层级，例如 meta > created。",
        propertyPlaceholder: 'Created',
      },
      updated: {
        enableName: '跟踪最后编辑日期',
        enableDesc: '每次编辑笔记时更新此日期。',
        propertyName: '修改日期属性',
        propertyDesc:
          "保存最后编辑日期的属性名。若要将其放入分组，请用 '>' 分隔层级，例如 meta > updated。",
        propertyPlaceholder: 'Updated',
      },
      updateCount: {
        enableName: '统计编辑次数',
        enableDesc:
          '添加一个数字属性，每次编辑笔记时加一。这是一个大致的活跃度计数，而非精确的历史记录。',
        propertyName: '编辑次数属性',
        propertyDesc:
          "保存编辑次数的属性名。若要将其放入分组，请用 '>' 分隔层级，例如 meta > edits。",
      },
      renameAsEdit: {
        enableName: '将重命名视为编辑',
        enableDesc:
          '在此设备的 Obsidian 中重命名笔记时，会像编辑正文一样更新最后编辑日期。仅移动到其他文件夹而不改名则不算。如果 Obsidian 询问是否更新链接，日期会在你回答后写入。当新文件延迟为 0 时，新笔记的首次命名也算在内。已在电脑上验证，尚未在手机上验证。',
      },
      viewed: {
        enableName: '跟踪最后打开日期',
        enableDesc: '每次打开笔记时保存日期。',
        propertyName: '查看日期属性',
        propertyDesc:
          "保存最后打开日期的属性名。若要将其放入分组，请用 '>' 分隔层级，例如 meta > viewed。",
        propertyPlaceholder: 'Viewed',
      },
    },
    formatting: {
      heading: '日期格式',
      dateFormat: {
        name: '日期格式',
        desc: '日期和时间写入笔记的方式。',
        formatCodesLink: '查看可用的格式代码',
        currentlyPreview: '当前：{preview}',
        invalidWithHint: '格式无效。{hint}',
        invalidFormat: '日期格式字符串无效。',
        obsidianDefault:
          "Obsidian 默认：yyyy-MM-dd'T'HH:mm:ss（日期和时间，本地时区）",
      },
      timezone: {
        name: '时区',
        desc: '写入日期时使用的时区。留空则使用你设备的时区（{localTz}）。',
        placeholder: '本地（{localTz}）',
        resetTooltip: '重置为本地时区',
        invalidTimezone: '无法识别的时区名称。',
      },
      numberProperties: {
        name: '将纯数字日期保存为不带引号',
        desc: '如果你的日期格式只有数字（例如 unix 时间戳），就把它写成普通数字（updated: 1712930400），而不是带引号的文本（updated: "1712930400"）。当格式包含连字符或冒号时无效。',
      },
    },
    behavior: {
      heading: '行为',
      statusBarMode: {
        name: '状态栏指示器',
        desc: '何时在状态栏显示自动日期是否开启。点击指示器可将其开启或关闭。状态栏在移动端不可用。',
        optionAlways: '始终',
        optionWhenInactive: '仅在关闭或暂停时',
        optionNever: '从不',
      },
      minSeconds: {
        name: '更新之间的最少秒数',
        desc: '避免在你打字或在笔记之间切换时过于频繁地更新日期。',
      },
      trackExcalidraw: {
        name: 'Include Excalidraw drawings',
        desc: 'Add dates to Excalidraw drawings like to any note. A drawing is never written to while it has unsaved changes, and the last-opened date is never written to drawings. Rename key and Reformat dates always cover every note.',
      },
      changeDetection: {
        name: '改动检测（内容哈希）',
        desc: '启用后，只有当笔记内容真正发生变化时才写入最后编辑日期，这可以防止同步插件造成的错误更新。',
      },
      hashTrackingMode: {
        name: '什么算作改动',
        desc: '笔记的哪一部分算作改动。“仅正文”：编辑属性（标签、别名等）不会更新日期。“仅属性”：编辑笔记正文不会更新日期。“两者”：任何编辑都会更新日期。',
        optionBody: '仅笔记正文（默认）',
        optionFrontmatter: '仅属性',
        optionBoth: '正文和属性',
        changedNotice:
          '跟踪模式已更改。请重建哈希缓存（在批量操作中），以保持日期准确。',
      },
      excludeKeys: {
        name: '忽略这些属性',
        desc: '编辑这些属性不会更新日期。你可以用逗号分隔一次添加多个。created、updated 和 viewed 属性始终会被自动忽略。',
        placeholder: '属性名，例如 tags',
        addTooltip: '添加属性',
        listHeading: '忽略的属性',
        emptyState: '没有被忽略的属性。',
      },
    },
    filterRules: {
      name: '要跳过的文件和文件夹',
      pageDesc: '选择永远不会自动更新日期的文件或文件夹。',
      ruleCount: '规则：{count}',
      descIntro: '选择不需要处理的文件或文件夹（不自动更新日期）。',
      descOnePerLine: '每行一个模式。以下列字符开头的行 ',
      descCommentsAre: ' 是注释。在行首加上 ',
      descAddBack: ' 可以把路径重新加回。',
      descLastWins: '如果有多行匹配，以最后一行为准。',
      advancedSyntaxLink: '高级语法（gitignore 风格）',
      noRulesWarning: '未设置规则，所有笔记都会自动更新日期。',
      placeholderExcludeFolder: '# 排除一个文件夹',
      placeholderExcludeByPattern: '# 按模式排除',
      placeholderReinclude: '# 重新加入某个文件',
      parseError: '第 {lineNumber} 行：{message} - "{text}"',
      previewButton: '预览匹配的文件',
      previewSummary: '跟踪 {tracked} 条笔记，跳过 {excluded} 条笔记',
      skippedFilesSummary: '跳过的文件（{excluded}）',
      skippedMore: '...还有 {count} 个',
      reference: {
        summary: '模式语法参考',
        sectionBasics: '语法基础',
        basicsCommentDesc: '以 # 开头的行会被忽略',
        basicsBlankDesc: '空行会被忽略',
        basicsExcludeDesc: '排除，templates/ 内的文件会被跳过',
        basicsReincludeDesc: '重新加入，以 ! 为前缀可撤销排除',
        basicsLastWinsDesc: '当有多条规则匹配时，以最后一条为准',
        sectionExcludeFolder: '排除一个文件夹',
        excludeFolderAllFilesDesc: 'templates/ 内的所有文件',
        excludeFolderSameEffectDesc: '效果相同（末尾斜杠可选）',
        excludeFolderNestedDesc: '嵌套文件夹',
        sectionReinclude: '重新加入（撤销排除）',
        reincludeExcludeWholeDesc: '排除整个文件夹',
        reincludeKeepDesc: '但继续跟踪这个特定文件',
        sectionWildcards: '通配符',
        wildcardStarDesc: '除 / 以外的任意字符',
        wildcardDoubleStarDesc: '包括 / 在内的任意字符（跨文件夹）',
        wildcardQuestionDesc: '正好一个字符',
        sectionWildcardExamples: '通配符示例',
        wildcardExCanvasRootDesc: '仓库根目录下以 .canvas.md 结尾的文件',
        wildcardExCanvasAnyDesc: '任意文件夹中以 .canvas.md 结尾的文件',
        wildcardExDailyDesc: '形如 daily/2024-01-01.md 的文件',
        wildcardExTwoCharDesc: 'notes/ 中两个字符的文件名',
        sectionSpecificFiles: '特定文件',
        specificFilesOneExactDesc: '一个确切的文件',
        specificFilesRootDesc: '仓库根目录下的文件',
        sectionPathsWithSpaces: '含空格的路径',
        pathsWithSpacesAsIsDesc: '直接照原样写路径',
        pathsWithSpacesNoQuotesDesc: '空格周围不需要引号',
        sectionNonLatin: '非拉丁字符',
        nonLatinCyrillicDesc: '西里尔字母文件夹名',
        nonLatinChineseDesc: '中文字符',
        nonLatinFullPathDesc: '完整的非拉丁路径',
        sectionObsidianExamples: 'Obsidian 专用示例',
        obsidianTemplateFolderDesc: '模板文件夹',
        obsidianDailyFolderDesc: '日记文件夹',
        obsidianAttachmentsDesc: '附件 / 媒体文件夹',
        obsidianCanvasDesc: '所有画布文件',
        obsidianExcalidrawDesc:
          "Excalidraw drawings by file name (matches only the default suffix; the 'Include Excalidraw drawings' toggle is the reliable switch)",
        obsidianInboxDesc: '收件箱 / 草稿文件夹',
        obsidianArchiveDesc: '已归档的笔记',
        sectionAllowlist: '白名单模式（只跟踪特定文件夹）',
        allowlistExcludeEverythingDesc: '首先，排除一切',
        allowlistReincludeWantedDesc: '然后只重新加入你想要的',
        allowlistReincludeAnotherDesc: '重新加入另一个文件夹',
        emptyNote: '当此字段为空时，所有笔记都会自动更新日期。',
      },
    },
    inversions: {
      heading: '修改日期早于创建日期',
      strategy: {
        name: '如何修复顺序错误的日期',
        desc: '当最后编辑日期早于创建日期时该怎么做。适用于自动编辑，并为批量工具设定默认值。',
        optionDisabled: '不修复（仅检测）',
        optionCreatedToUpdated: '将创建日期设为最后编辑日期',
        optionUpdatedToCreated: '将最后编辑日期设为创建日期',
        optionMaxAll: '将两者都设为最近的日期',
      },
      tolerance: {
        name: '忽略微小差异（秒）',
        desc: '当差距小于此值时，忽略顺序错误的日期。较小的值可隐藏微小的时钟差异。',
      },
    },
    advanced: {
      pageName: '高级',
      pageDesc: '时间、缓存和自动化选项。',
      newFileDelay: {
        name: '新文件延迟',
        desc: '在为新建笔记写入日期之前等待这么多毫秒。有助于避免与模板插件冲突。设为 0 即可关闭。',
      },
      autoPopulateCache: {
        name: '启动时自动填充缓存',
        desc: '插件加载时，为还没有改动检测数据的笔记建立该数据。在后台运行。',
      },
      maxCacheEntries: {
        name: '最大缓存条目数',
        desc: '当缓存超过此上限时，会移除最久未使用的条目。0 = 不限制。',
      },
      skipRenameLinkUpdates: {
        name: '实验性：重命名笔记后不更新日期',
        desc: '实验性功能。重命名笔记时，链接到它的笔记会保留原有日期，而不是获得新日期。仅适用于 [[wikilink]] 样式的链接，且仅在重命名单个笔记（而非文件夹）时生效。在极少数情况下，你自己只修改链接的编辑可能不会更新日期。需要保持开启“检测真实内容变更”。',
      },
      postUpdateCommand: {
        name: '更新后运行的命令',
        desc: '在日期更新后运行一个 Obsidian 命令。留空即可关闭。',
        optionNone: '无',
      },
    },
    bulk: {
      heading: '批量操作',
      populate: {
        name: '根据文件自身的日期设置日期',
        desc: '根据每个文件在磁盘上自身的创建和修改日期填写创建日期和最后编辑日期。非常适合首次设置。',
        button: '填写日期',
      },
      rename: {
        name: '重命名属性',
        desc: '在所有笔记中把值从旧属性名移到新属性名。在上方更改属性名之后很有用。',
        button: '重命名属性',
      },
      reformat: {
        name: '重新格式化现有日期',
        desc: '找到以旧格式书写的日期，并以你当前的格式重写它们。在上方更改日期格式之后很有用。',
        button: '重新格式化日期',
      },
      findInversions: {
        name: '查找顺序错误的日期',
        desc: '扫描你的笔记，列出最后编辑日期早于创建日期的笔记。然后你可以应用上方选择的修复方式。',
        button: '查找顺序错误的日期',
      },
      rebuildCache: {
        name: '重建哈希缓存',
        desc: '为你所有的笔记重新计算改动检测数据（内容哈希）。在上方更改“什么算作改动”之后很有用。',
        button: '重建缓存',
      },
    },
  },
  modals: {
    populate: {
      configureTitle: '根据文件自身的日期设置日期',
      configureSubtitleLine1: '填写创建日期和最后编辑日期',
      configureSubtitleLine2: '取自每个文件在磁盘上自身的创建和修改日期。',
      modeName: '设置哪些日期',
      modeDesc: '选择要填写哪些日期。',
      modeOptionBoth: '创建和修改都设置',
      modeOptionCreated: '仅创建日期',
      modeOptionUpdated: '仅修改日期',
      overrideName: '已经有日期的文件',
      overrideDesc: '只填写缺失的日期，或覆盖已有的日期。',
      overrideOptionFillMissing: '仅填写缺失（安全）',
      overrideOptionOverwriteAll: '全部覆盖（替换已有的）',
      autoUpdateNoteTitle: '关于自动日期的说明：',
      autoUpdateNoteBody:
        '如果自动日期一直处于开启状态，文件在磁盘上自身的日期可能已经反映的是插件自己的编辑，而非原始日期。为获得最佳效果，请在开启自动日期之前，或安装插件后立即使用此功能。',
      warningTitleCreatedUnreliable: '文件的创建日期在某些平台上不可靠',
      warningTitlePlatformNote: '平台说明',
      platformMacWin: 'macOS / Windows',
      platformMacWinNote: '真实的文件创建日期',
      platformLinux: 'Linux',
      platformLinuxNote: '系统报告的是较晚的日期，而非真实的创建日期',
      platformAndroid: 'Android',
      platformAndroidNote: '取决于设备，往往不可靠',
      platformIos: 'iOS',
      platformIosNote: '通常可靠',
      platformReliable: '可靠',
      platformUnreliable: '不可靠',
      platformLineName: '{name}: {prefix}',
      platformYourPlatformSuffix: '（你的平台）',
      syncNoteLine1: '已同步的仓库：文件日期可能被同步服务重置',
      syncNoteLine2: '(Obsidian Sync, iCloud, Dropbox, Git).',
      syncNoteLine3: '最后编辑日期通常比创建日期更可靠。',
      recommendation: '建议：运行后核查结果。请先做好备份。',
      overwriteWarning:
        '这将替换你笔记中已有的日期。此操作无法撤销。请先做好备份。',
      noPropertyConfigured: '未为以下项配置属性名：{missing}。请检查插件设置。',
      previewTitle: '预览：设置日期',
      noFilesNeedUpdating:
        '没有文件需要更新。所有符合条件的文件都已有请求的日期。',
      previewOverwriteWarning:
        '覆盖模式：已有的日期将被替换。此操作无法撤销。请先做好备份。',
      settingDates: '正在设置日期…',
      stopped: '已停止。',
      doneWithErrorsSubtitle: '已更新 {processed} 个文件。',
      doneTitle: '完成！已更新 {processed} 个文件。',
    },
    rename: {
      configureTitle: '重命名属性',
      configureSubtitle: '在所有笔记中把值从一个属性名移到另一个属性名。',
      validationEnterOld: '请输入旧属性名以继续。',
      validationEnterNew: '请输入新属性名以继续。',
      validationMustDiffer: '旧属性名和新属性名必须不同。',
      oldKeyName: '旧属性名',
      oldKeyDesc: '当前在你笔记中使用的属性名。',
      oldKeyPlaceholder: 'Date_created',
      newKeyName: '新属性名',
      newKeyDesc: '要使用的新属性名。',
      newKeyPlaceholder: 'Created',
      deleteOldName: '重命名后删除旧属性',
      deleteOldDesc: '把值复制到新属性后删除旧属性。',
      namesCannotBeEmpty: '属性名不能为空。',
      previewTitle: '预览：重命名属性',
      noNotesUseProperty: '没有笔记使用属性 "{oldKey}"。',
      conflictWarning:
        '{conflicts} 条笔记已经有属性 "{newKey}"。已有的值将被覆盖。',
      columnArrowNew: '→ {newKey}',
      deleteWarning: '复制后旧属性将被删除。此操作无法撤销。请先做好备份。',
      renamingProperty: '正在重命名属性…',
      renameStopped: '重命名已停止。',
      doneWithErrorsSubtitle: '已更新 {processed} 个文件。',
      doneTitle: '完成！已更新 {processed} 个文件。',
    },
    reformat: {
      configureTitle: '统一日期格式',
      configureSubtitle: '解析现有的日期值，并用设置中的当前格式重写它们。',
      invalidFormat: '格式无效',
      targetFormatName: '目标格式',
      targetFormatDesc: '{currentFormat}',
      scopeName: '重新格式化哪些字段',
      scopeDesc: '选择要统一哪些日期。',
      scopeOptionAll: '所有日期',
      scopeOptionCreated: '仅创建',
      scopeOptionUpdated: '仅修改',
      scopeOptionViewed: '仅查看',
      autoDetectNote:
        '日期会从常见格式（ISO 8601、欧洲格式、美国格式、数字日期）中自动识别，并以你当前的格式重写。',
      noPropertyConfigured: '未为以下项配置属性名：{missing}。请检查插件设置。',
      previewTitle: '预览：统一日期',
      noChangeAmbiguous:
        '暂时没有可转换的内容。{ambiguousCount} 个日期可以有两种读法，因此保持不变。请在上方选择日/月顺序来转换它们。',
      noChangeDefault:
        '没有文件需要重新格式化。所有日期都已经是目标格式，或者无法解析。',
      errorWarningNoChange: '{errorCount} 个文件含有无法解析的日期。',
      errorWarningWillSkip:
        '{errorCount} 个文件含有无法解析的日期。这些将被跳过。',
      checkNote: '标记为 [check] 的行可以有两种读法，请确认新日期看起来正确。',
      rewriteWarning:
        '这会就地重写已有的日期值。此操作无法撤销。请先做好备份。',
      ambiguityName: '可以有两种读法的日期',
      ambiguityDesc:
        '{ambiguousCount} 个日期可能表示日在前或月在前（例如 01/05/2024）。{detectedHint}',
      detectedHintMonthFirst: ' 你的系统建议月在前。',
      detectedHintDayFirst: ' 你的系统建议日在前。',
      ambiguityOptionSkip: '保持不明确的日期不变',
      ambiguityOptionDmy: '日在前（01/05 = 1 日，5 月）',
      ambiguityOptionMdy: '月在前（01/05 = 1 月，5 日）',
      cellCouldNotRead: '{oldValue}（无法读取日期）',
      cellConversion: '{oldValue} → {newValue}{check}',
      cellNewValue: '{newValue}{check}',
      cellCheckSuffix: ' [check]',
      reformattingDates: '正在重新格式化日期…',
      reformatStopped: '重新格式化已停止。',
      doneWithErrorsSubtitle: '已更新 {processed} 个文件。',
      doneTitle: '完成！已更新 {processed} 个文件。',
    },
    inversions: {
      scanningTitle: '正在查找顺序错误的日期…',
      foundTitle: '找到 {count} 条日期顺序错误的笔记',
      foundSubtitle:
        '这些笔记的最后编辑日期早于创建日期。请在下方选择如何修复，或关闭以手动核查。',
      noneFound: '未找到顺序错误的日期。',
      strategyName: '如何修复',
      strategyDesc: '选择如何修正日期。',
      strategyOptionDisabled: '不修复（仅核查）',
      strategyOptionCreatedToUpdated: '将创建日期设为最后编辑日期',
      strategyOptionUpdatedToCreated: '将最后编辑日期设为创建日期',
      strategyOptionMaxAll: '将两者都设为最近的日期',
      toleranceNote: '忽略小于 {tolerance} 秒的差异（在设置中配置）。',
      columnDelta: 'Δ',
      fixWarning: '这将修改 {count} 条笔记。此操作无法撤销。请先做好备份。',
      fixingDates: '正在修复日期…',
      stopped: '批量操作已停止。',
      fixedNotice: '已修复 {processed} 条笔记。',
      doneWithErrorsSubtitle: '已修复 {processed} 条笔记。',
      doneTitle: '完成！你可以安全地关闭此窗口。',
    },
    rebuildCache: {
      loadingFiles: '正在加载文件…',
      confirmTitle: '为 {count} 个文件重建改动检测数据',
      confirmSubtitle:
        '这会重新计算用于检测真实编辑的内容指纹（内容哈希）。它不会改变你的笔记。',
      rebuilding: '正在重建…',
      stopped: '批量操作已停止。',
      doneWithErrorsSubtitle: '已处理 {processed} 个文件。',
      doneTitle: '完成！你可以安全地关闭此窗口。',
    },
  },
};
