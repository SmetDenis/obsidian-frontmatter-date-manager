// Arabic. Machine-generated baseline. Improvements welcome - see CONTRIBUTING.md.
import type { Strings } from '../index';

export const STRINGS_AR: Strings = {
  common: {
    run: 'تشغيل',
    back: 'رجوع',
    cancel: 'إلغاء',
    close: 'إغلاق',
    file: 'ملف',
    created: 'تاريخ الإنشاء',
    updated: 'تاريخ التعديل',
    viewed: 'تاريخ العرض',
    createdKeyed: 'تاريخ الإنشاء ({key})',
    updatedKeyed: 'تاريخ التعديل ({key})',
    viewedKeyed: 'تاريخ العرض ({key})',
    scanAndPreview: 'فحص ومعاينة',
    scanningFiles: 'جارٍ فحص الملفات…',
    doneWithErrors: 'تم. عدد الأخطاء: {errors}.',
  },
  commands: {
    updateCurrentFile: 'تحديث التواريخ في الملف الحالي',
    toggleAutomaticDates: 'تشغيل أو إيقاف التواريخ التلقائية',
    pauseAutomaticDates: 'إيقاف التواريخ التلقائية مؤقتًا لمدة 5 دقائق',
  },
  statusBar: {
    on: 'FDM: تشغيل',
    off: 'FDM: إيقاف',
    pausedWithMinutes: 'FDM: متوقف مؤقتًا ({remaining}د)',
    tooltip:
      'Frontmatter Date Manager: انقر لتشغيل أو إيقاف التواريخ التلقائية',
  },
  notices: {
    inversionDetectedAndFixed:
      'Frontmatter Date Manager: تم اكتشاف تواريخ بترتيب غير صحيح وإصلاحها. استخدم "البحث عن التواريخ ذات الترتيب غير الصحيح" في الإعدادات للمراجعة.',
    timestampsUpdated: 'تم تحديث التواريخ.',
    timestampsAlreadyCurrent: 'Timestamps are already up to date.',
    timestampsUpdateScheduled: 'Timestamps will update shortly.',
    ignoredExcalidraw:
      "Excalidraw drawings are excluded. Turn on 'Include Excalidraw drawings' in the plugin settings to add dates to them.",
    ignoredByFilterRule:
      "This file is excluded by a rule in 'Files and folders to skip'.",
    ignoredCanvas: 'Canvas files are not supported.',
    ignoredEmpty: 'This file is empty, so there is nothing to date.',
    ignoredUnchanged:
      'جميع التواريخ مكتملة بالفعل، ولم تتغيّر الملاحظة منذ آخر تحديث.',
    ignoredNoDateKeys:
      'No date property names are configured in the plugin settings.',
    ignoredInvalidPropertyName:
      "أسماء خصائص التاريخ في إعدادات الإضافة غير صالحة. يحتاج كل جزء حول '>' إلى اسم، مثل meta > updated.",
    propertySkippedOnce:
      'Frontmatter Date Manager، {file}: {reason} تُكتب التواريخ الأخرى كالمعتاد. تظهر هذه الرسالة مرة واحدة في كل جلسة.',
    skippedParentNotGroup:
      'لم تُكتب "{name}": تحتوي "{parent}" على قيمة ليست مجموعة.',
    skippedSharedGroup:
      'لم تُكتب "{name}": "{parent}" مشتركة مع خاصية أخرى عبر مرجع YAML (& و *)، والكتابة فيها ستغيّر الاثنتين.',
    skippedHoldsContainer:
      'لم تُكتب "{name}": توجد هناك مجموعة أو قائمة، ولا تستبدلها الإضافة أبدًا.',
    skippedInvalidName:
      '"{name}" ليس اسم خاصية صالحًا: يحتاج كل جزء حول \'>\' إلى اسم. صحّحه في إعدادات الإضافة.',
    ignoredInvalidFileTimes:
      "The file's creation or modification time could not be read.",
    ignoredNotMarkdown: 'Only Markdown notes get date properties.',
    excalidrawHasUnsavedChanges:
      'The drawing has unsaved changes - dates will update after Excalidraw saves it.',
    failedToUpdateWithReason: 'تعذّر تحديث التواريخ: {reason}',
    failedToUpdate: 'تعذّر تحديث التواريخ.',
    automaticDatesOn: 'تم تشغيل التواريخ التلقائية.',
    automaticDatesOff:
      'تم إيقاف التواريخ التلقائية. الآن لا تتغيّر التواريخ إلا عبر لوحة الأوامر والأدوات الجماعية.',
    automaticDatesPausedForMinutes:
      'تم إيقاف التواريخ التلقائية مؤقتًا لمدة {minutes} دقيقة. ستُستأنف تلقائيًا.',
    automaticDatesResumed:
      'Frontmatter Date Manager: تم استئناف التواريخ التلقائية.',
    nothingToPause: 'التواريخ التلقائية متوقفة، فلا يوجد شيء لإيقافه مؤقتًا.',
    automaticDatesOffSkipped:
      'التواريخ التلقائية متوقفة، لذا لم يتم تحديث هذه الملاحظة.',
    ignoredJustArrived:
      'وصلت هذه الملاحظة للتو من جهاز آخر. قد تؤدي كتابة تاريخ الآن إلى ضياع نص لا يزال يُكتب هناك. أعد المحاولة بعد دقيقة.',
    syncedNoteKeptDate:
      'Frontmatter Date Manager، {file}: عُدّلت هذه الملاحظة على جهاز آخر، ولم يُكتب فيها تاريخ ذلك التعديل. لكتابته، شغّل الأمر "{command}".',
    syncNotRecognized:
      'لا يستطيع Frontmatter Date Manager التعرّف على الملاحظات التي تصل عبر Obsidian Sync في هذا الإصدار من Obsidian. لتجنّب فقدان النص، أوقف التواريخ التلقائية على الأجهزة التي لا تعدّل فيها الملاحظات، وأبلغ مطوّر الإضافة بذلك.',
    malformedFrontmatter:
      'فشل Frontmatter Date Manager\nخصائص غير صالحة في هذا الملف: {filePath}\n\n{message}',
  },
  bulkChrome: {
    summaryWillChange: 'عدد الملفات التي ستتغيّر: {changed}',
    summarySkipped: 'تم التخطّي: {skipped}',
    summaryErrors: 'عدد الأخطاء: {errors}',
    pagerPrev: 'السابق',
    pagerNext: 'التالي',
    pageInfo: 'الصفحة {current} من {total}',
    downloadFullPreview: 'تنزيل المعاينة الكاملة',
    downloadThisList: 'تنزيل هذه القائمة',
    downloadSuccess:
      'تم تنزيل عدد الصفوف: {count}. الملف {filename} في مجلد التنزيلات.',
    downloadFailed: 'تعذّر تنزيل ملف المعاينة.',
    failureColumnError: 'خطأ',
    skippedColumnReason: 'السبب',
    skippedTableIntro: 'تم تخطي {count} ملاحظة/ملاحظات وتُركت دون تغيير:',
    valuesWillNotBeWrittenIntro:
      'قيم لن تُكتب: {count}. ستُكتب بقية كل ملاحظة:',
    valuesNotWrittenIntro: 'قيم لم تُكتب: {count}. كُتبت بقية كل ملاحظة:',
    invalidPropertyNames:
      "اسم خاصية غير صالح: {names}. يحتاج كل جزء حول '>' إلى اسم - صحّحه في إعدادات الإضافة.",
    skippedUnsavedChanges:
      'تحتوي الملاحظة على تغييرات غير محفوظة في محرر مفتوح. احفظها أو أغلقها، ثم شغّل معاينة جديدة.',
    skippedJustArrived:
      'جلب Obsidian Sync هذه الملاحظة للتو من جهاز آخر أو يوشك على جلبها. قد تؤدي الكتابة الآن إلى ضياع نص لا يزال يُكتب هناك. شغّل معاينة جديدة بعد دقيقة.',
    skippedExcalidrawUnsaved:
      'The Excalidraw drawing has unsaved changes or is busy saving. Save or close it, then run a new preview.',
    progressCounter: '{count}/{max}',
  },
  settings: {
    validation: {
      propertyNameRequired: 'أدخل اسم خاصية.',
      counterNameCollision: 'هذا الاسم مستخدم بالفعل بواسطة خاصية أخرى أعلاه.',
      invalidPath: "يحتاج كل جزء حول '>' إلى اسم، مثل meta > updated.",
      dateNameCollision: 'يستخدم تاريخ آخر لهذه الإضافة هذا الاسم بالفعل.',
      nestingConflict:
        'هذا الاسم واسم خاصية آخر لهذه الإضافة متداخلان (مثل meta و meta > updated). استخدم أسماء لا يحتوي أحدها على الآخر.',
    },
    description: {
      syncIntro:
        'كثيرًا ما تعيد خدمات المزامنة وأدوات النسخ الاحتياطي والإضافات الأخرى كتابة الملفات دون تغيير محتواها، وهذا يعيد ضبط تواريخ الملف على القرص. ونتيجة لذلك يصبح من المستحيل معرفة متى عدّلت الملاحظة فعليًا آخر مرة.',
      pluginIntro:
        'تكتب هذه الإضافة تاريخ الإنشاء وتاريخ آخر تعديل مباشرة في خصائص كل ملاحظة، وتكتشف التغييرات الحقيقية بمقارنة المحتوى، لتعكس تواريخك التعديلات الفعلية لا آثار المزامنة.',
    },
    dates: {
      enableNoneHint: 'فعّل تاريخًا واحدًا على الأقل أعلاه لإعداد الإضافة.',
      dotHint:
        "هذه خاصية واحدة في اسمها نقطة. لوضعها داخل مجموعة، استخدم '>' بدلًا من ذلك، مثل meta > updated.",
      automatic: {
        name: 'التواريخ التلقائية',
        desc: 'دع الإضافة تُبقي التواريخ أدناه محدّثة من تلقاء نفسها: يُضاف تاريخ الإنشاء عند أول تعديل للملاحظة، ويُحدَّث تاريخ آخر تعديل عند كل تعديل، ويُضاف تاريخ آخر فتح عند فتح الملاحظة. عند الإيقاف، لا تتغيّر التواريخ إلا عبر أمر "تحديث التواريخ في الملف الحالي" والأدوات الجماعية.',
        offHint:
          'التواريخ التلقائية متوقفة، لذا لا تُضاف التواريخ أعلاه أو تُحدَّث من تلقاء نفسها. فعّل "التواريخ التلقائية" أعلاه، أو استخدم أمر "تحديث التواريخ في الملف الحالي" أو الأدوات الجماعية.',
      },
      created: {
        enableName: 'تتبّع تاريخ الإنشاء',
        enableDesc:
          'إضافة تاريخ إنشاء للملاحظات التي ليس لها واحد بعد. يُضاف عند أول تعديل للملاحظة.',
        propertyName: 'خاصية تاريخ الإنشاء',
        propertyDesc:
          "اسم الخاصية التي يُحفظ فيها تاريخ الإنشاء. لوضعها داخل مجموعة، افصل المستويات بـ '>'، مثل meta > created.",
        propertyPlaceholder: 'Created',
      },
      updated: {
        enableName: 'تتبّع تاريخ آخر تعديل',
        enableDesc: 'تحديث هذا التاريخ في كل مرة تعدّل فيها الملاحظة.',
        propertyName: 'خاصية تاريخ التعديل',
        propertyDesc:
          "اسم الخاصية التي يُحفظ فيها تاريخ آخر تعديل. لوضعها داخل مجموعة، افصل المستويات بـ '>'، مثل meta > updated.",
        propertyPlaceholder: 'Updated',
      },
      updateCount: {
        enableName: 'عدّ التعديلات',
        enableDesc:
          'إضافة خاصية رقمية تزيد بمقدار واحد في كل مرة تعدّل فيها الملاحظة. عدّاد نشاط تقريبي وليس سجلًا دقيقًا.',
        propertyName: 'خاصية عدّاد التعديلات',
        propertyDesc:
          "اسم الخاصية التي يُحفظ فيها عدّاد التعديلات. لوضعها داخل مجموعة، افصل المستويات بـ '>'، مثل meta > edits.",
      },
      renameAsEdit: {
        enableName: 'احتساب إعادة التسمية تعديلًا',
        enableDesc:
          'إعادة تسمية ملاحظة في Obsidian على هذا الجهاز تُحدّث تاريخ آخر تعديل، تمامًا مثل تعديل نصها. أما نقلها إلى مجلد آخر دون تغيير اسمها فلا يُحتسب. إذا سأل Obsidian عن تحديث الروابط، فسيظهر التاريخ بعد إجابتك. وعندما تكون مهلة الملفات الجديدة 0، يُحتسب أيضًا أول اسم لملاحظة جديدة. جرى التحقق على الحاسوب، وليس على الهواتف بعد.',
      },
      viewed: {
        enableName: 'تتبّع تاريخ آخر فتح',
        enableDesc: 'حفظ التاريخ في كل مرة تفتح فيها الملاحظة.',
        propertyName: 'خاصية تاريخ الفتح',
        propertyDesc:
          "اسم الخاصية التي يُحفظ فيها تاريخ آخر فتح. لوضعها داخل مجموعة، افصل المستويات بـ '>'، مثل meta > viewed.",
        propertyPlaceholder: 'Viewed',
      },
    },
    formatting: {
      heading: 'تنسيق التاريخ',
      dateFormat: {
        name: 'تنسيق التاريخ',
        desc: 'كيفية كتابة التواريخ والأوقات في ملاحظاتك.',
        formatCodesLink: 'عرض رموز التنسيق المتاحة',
        currentlyPreview: 'حاليًا: {preview}',
        invalidWithHint: 'تنسيق غير صالح. {hint}',
        invalidFormat: 'سلسلة تنسيق تاريخ غير صالحة.',
        obsidianDefault:
          "تنسيق Obsidian الافتراضي: yyyy-MM-dd'T'HH:mm:ss (التاريخ والوقت، المنطقة الزمنية المحلية)",
      },
      timezone: {
        name: 'المنطقة الزمنية',
        desc: 'المنطقة الزمنية المستخدمة عند كتابة التواريخ. اتركها فارغة لاستخدام المنطقة الزمنية لجهازك ({localTz}).',
        placeholder: 'المحلية ({localTz})',
        resetTooltip: 'إعادة الضبط إلى المنطقة الزمنية المحلية',
        invalidTimezone: 'اسم منطقة زمنية غير معروف.',
      },
      numberProperties: {
        name: 'حفظ التواريخ الرقمية فقط بدون علامات اقتباس',
        desc: 'إذا كان تنسيق التاريخ أرقامًا فقط (مثل طابع unix الزمني)، فاكتبه كرقم عادي (updated: 1712930400) بدلًا من نص بين علامات اقتباس (updated: "1712930400"). لا تأثير لذلك عندما يحتوي التنسيق على شرطات أو نقطتين.',
      },
    },
    behavior: {
      heading: 'السلوك',
      statusBarMode: {
        name: 'مؤشر شريط الحالة',
        desc: 'متى يُعرض في شريط الحالة ما إذا كانت التواريخ التلقائية مفعّلة. انقر على المؤشر لتشغيلها أو إيقافها. شريط الحالة غير متاح على الجوال.',
        optionAlways: 'دائمًا',
        optionWhenInactive: 'فقط عند الإيقاف أو التوقف المؤقت',
        optionNever: 'أبدًا',
      },
      minSeconds: {
        name: 'الحد الأدنى للثواني بين التحديثات',
        desc: 'يمنع تحديث التاريخ بكثرة أثناء الكتابة أو التنقّل بين الملاحظات.',
      },
      trackExcalidraw: {
        name: 'Include Excalidraw drawings',
        desc: 'Add dates to Excalidraw drawings like to any note. A drawing is never written to while it has unsaved changes, and the last-opened date is never written to drawings. Rename key and Reformat dates always cover every note.',
      },
      changeDetection: {
        name: 'اكتشاف التغييرات (تجزئة المحتوى)',
        desc: 'عند التفعيل، يُكتب تاريخ آخر تعديل فقط عندما يتغيّر محتوى الملاحظة فعليًا، وهذا يمنع التحديثات الزائفة الناتجة عن إضافات المزامنة.',
      },
      hashTrackingMode: {
        name: 'ما الذي يُعدّ تغييرًا',
        desc: 'أي جزء من الملاحظة يُعدّ تغييرًا. "النص فقط": تعديل الخصائص (الوسوم والأسماء البديلة وغيرها) لن يحدّث التاريخ. "الخصائص فقط": تعديل نص الملاحظة لن يحدّث التاريخ. "كلاهما": أي تعديل يحدّث التاريخ.',
        optionBody: 'نص الملاحظة فقط (افتراضي)',
        optionFrontmatter: 'الخصائص فقط',
        optionBoth: 'النص والخصائص',
        changedNotice:
          'تم تغيير وضع التتبّع. أعد بناء ذاكرة التجزئة المؤقتة (من العمليات الجماعية) لتبقى التواريخ دقيقة.',
      },
      excludeKeys: {
        name: 'تجاهل هذه الخصائص',
        desc: 'تعديل هذه الخصائص لن يحدّث التاريخ. يمكنك إضافة عدة خصائص دفعة واحدة مفصولة بفواصل. تُتجاهَل الخصائص created وupdated وviewed دائمًا تلقائيًا.',
        placeholder: 'اسم خاصية مثل tags',
        addTooltip: 'إضافة خاصية',
        listHeading: 'الخصائص المتجاهَلة',
        emptyState: 'لا توجد خصائص متجاهَلة.',
      },
    },
    filterRules: {
      name: 'الملفات والمجلدات المراد تخطّيها',
      pageDesc:
        'اختر الملفات أو المجلدات التي لا يتم تحديث تواريخها تلقائيًا أبدًا.',
      ruleCount: 'قواعد: {count}',
      descIntro:
        'اختر الملفات أو المجلدات التي تريد تركها دون تغيير (بدون تحديث تلقائي للتواريخ). ',
      descOnePerLine: 'نمط واحد في كل سطر. الأسطر التي تبدأ بـ ',
      descCommentsAre: ' هي تعليقات. ابدأ سطرًا بـ ',
      descAddBack: ' لإعادة إضافة مسار. ',
      descLastWins: 'إذا تطابق عدة أسطر، فإن الأخير هو الذي يسود.',
      advancedSyntaxLink: 'صياغة متقدمة (بأسلوب gitignore)',
      noRulesWarning:
        'لا توجد قواعد، تحصل جميع الملاحظات على تحديث تلقائي للتواريخ.',
      placeholderExcludeFolder: '# استبعاد مجلد',
      placeholderExcludeByPattern: '# استبعاد بنمط',
      placeholderReinclude: '# إعادة تضمين ملف محدد',
      parseError: 'السطر {lineNumber}: {message} - "{text}"',
      previewButton: 'معاينة الملفات المطابقة',
      previewSummary: 'الملاحظات المتتبَّعة: {tracked}، المتخطّاة: {excluded}',
      skippedFilesSummary: 'الملفات المتخطّاة ({excluded})',
      skippedMore: '...و{count} أخرى',
      reference: {
        summary: 'مرجع صياغة الأنماط',
        sectionBasics: 'أساسيات الصياغة',
        basicsCommentDesc: 'تُتجاهَل الأسطر التي تبدأ بـ #',
        basicsBlankDesc: 'تُتجاهَل الأسطر الفارغة',
        basicsExcludeDesc: 'استبعاد، يتم تخطّي الملفات داخل templates/',
        basicsReincludeDesc:
          'إعادة التضمين، استخدم البادئة ! للتراجع عن الاستبعاد',
        basicsLastWinsDesc: 'عند تطابق عدة قواعد، تسود القاعدة الأخيرة',
        sectionExcludeFolder: 'استبعاد مجلد',
        excludeFolderAllFilesDesc: 'جميع الملفات داخل templates/',
        excludeFolderSameEffectDesc:
          'نفس التأثير (الشرطة المائلة الختامية اختيارية)',
        excludeFolderNestedDesc: 'مجلد متداخل',
        sectionReinclude: 'إعادة التضمين (التراجع عن الاستبعاد)',
        reincludeExcludeWholeDesc: 'استبعاد المجلد بأكمله',
        reincludeKeepDesc: 'لكن استمر في تتبّع هذا الملف المحدد',
        sectionWildcards: 'أحرف البدل',
        wildcardStarDesc: 'أي أحرف باستثناء /',
        wildcardDoubleStarDesc: 'أي أحرف بما في ذلك / (يعبر المجلدات)',
        wildcardQuestionDesc: 'حرف واحد بالضبط',
        sectionWildcardExamples: 'أمثلة على أحرف البدل',
        wildcardExCanvasRootDesc:
          'الملفات المنتهية بـ .canvas.md في جذر الخزنة',
        wildcardExCanvasAnyDesc: 'الملفات المنتهية بـ .canvas.md في أي مجلد',
        wildcardExDailyDesc: 'ملفات مثل daily/2024-01-01.md',
        wildcardExTwoCharDesc: 'أسماء ملفات من حرفين في notes/',
        sectionSpecificFiles: 'ملفات محددة',
        specificFilesOneExactDesc: 'ملف واحد بالضبط',
        specificFilesRootDesc: 'ملف في جذر الخزنة',
        sectionPathsWithSpaces: 'المسارات التي تحتوي على مسافات',
        pathsWithSpacesAsIsDesc: 'اكتب المسار كما هو فحسب',
        pathsWithSpacesNoQuotesDesc: 'لا حاجة لعلامات اقتباس حول المسافات',
        sectionNonLatin: 'الأحرف غير اللاتينية',
        nonLatinCyrillicDesc: 'اسم مجلد بالحروف السيريلية',
        nonLatinChineseDesc: 'أحرف صينية',
        nonLatinFullPathDesc: 'مسار كامل غير لاتيني',
        sectionObsidianExamples: 'أمثلة خاصة بـ Obsidian',
        obsidianTemplateFolderDesc: 'مجلد القوالب',
        obsidianDailyFolderDesc: 'مجلد الملاحظات اليومية',
        obsidianAttachmentsDesc: 'مجلد المرفقات / الوسائط',
        obsidianCanvasDesc: 'جميع ملفات الكانفاس',
        obsidianExcalidrawDesc:
          "Excalidraw drawings by file name (matches only the default suffix; the 'Include Excalidraw drawings' toggle is the reliable switch)",
        obsidianInboxDesc: 'مجلد الوارد / المسودات',
        obsidianArchiveDesc: 'الملاحظات المؤرشفة',
        sectionAllowlist: 'وضع القائمة المسموح بها (تتبّع مجلدات محددة فقط)',
        allowlistExcludeEverythingDesc: 'أولًا، استبعد كل شيء',
        allowlistReincludeWantedDesc: 'ثم أعد تضمين ما تريده فقط',
        allowlistReincludeAnotherDesc: 'إعادة تضمين مجلد آخر',
        emptyNote:
          'عندما يكون هذا الحقل فارغًا، تحصل جميع الملاحظات على تحديث تلقائي للتواريخ.',
      },
    },
    inversions: {
      heading: 'تاريخ التعديل أقدم من تاريخ الإنشاء',
      strategy: {
        name: 'كيفية إصلاح التواريخ ذات الترتيب غير الصحيح',
        desc: 'ما الذي يجب فعله عندما يكون تاريخ آخر تعديل أقدم من تاريخ الإنشاء. ينطبق على التعديلات التلقائية، ويحدّد القيمة الافتراضية للأداة الجماعية.',
        optionDisabled: 'عدم الإصلاح (الكشف فقط)',
        optionCreatedToUpdated: 'تعيين تاريخ الإنشاء ليساوي تاريخ آخر تعديل',
        optionUpdatedToCreated: 'تعيين تاريخ آخر تعديل ليساوي تاريخ الإنشاء',
        optionMaxAll: 'تعيين كليهما إلى أحدث تاريخ',
      },
      tolerance: {
        name: 'تجاهل الفروق الطفيفة (بالثواني)',
        desc: 'تجاهل التواريخ ذات الترتيب غير الصحيح عندما يكون الفارق أصغر من هذه القيمة. القيمة الصغيرة تُخفي فروق الساعة الطفيفة.',
      },
    },
    advanced: {
      pageName: 'متقدّم',
      pageDesc: 'خيارات التوقيت والتخزين المؤقت والأتمتة.',
      newFileDelay: {
        name: 'تأخير الملفات الجديدة',
        desc: 'انتظر هذا العدد من المللي ثانية قبل وضع تاريخ على ملاحظة منشأة حديثًا. يساعد على تجنّب التعارض مع إضافات القوالب. اضبطها على 0 للإيقاف.',
      },
      autoPopulateCache: {
        name: 'تعبئة الذاكرة المؤقتة عند بدء التشغيل',
        desc: 'عند تحميل الإضافة، يتم بناء بيانات اكتشاف التغييرات للملاحظات التي لا تملكها بعد. يعمل في الخلفية.',
      },
      maxCacheEntries: {
        name: 'الحد الأقصى لمدخلات الذاكرة المؤقتة',
        desc: 'عندما تتجاوز الذاكرة المؤقتة هذا الحد، تُزال أقدم المدخلات غير المستخدمة. 0 = بلا حد.',
      },
      skipRenameLinkUpdates: {
        name: 'تجريبي: عدم تحديث التاريخ بعد إعادة تسمية ملاحظة',
        desc: 'ميزة تجريبية. عند إعادة تسمية ملاحظة، تحتفظ الملاحظات التي ترتبط بها بتاريخها الحالي بدلاً من الحصول على تاريخ جديد. تعمل فقط مع الروابط بنمط [[wikilink]] وعند إعادة تسمية ملاحظة واحدة، وليس مجلداً. في حالات نادرة قد لا يؤدي تعديلك الذي يغيّر رابطاً فقط إلى تحديث التاريخ. يتطلب إبقاء "اكتشاف تغييرات المحتوى الحقيقية" مفعّلاً.',
      },
      postUpdateCommand: {
        name: 'أمر بعد التحديث',
        desc: 'تشغيل أمر Obsidian بعد تحديث التاريخ. اتركه فارغًا للإيقاف.',
        optionNone: 'بلا',
      },
    },
    bulk: {
      heading: 'العمليات الجماعية',
      populate: {
        name: 'تعيين التواريخ من تواريخ الملف نفسه',
        desc: 'تعبئة تاريخي الإنشاء وآخر تعديل من تاريخي إنشاء وتعديل كل ملف على القرص. ممتاز للإعداد لأول مرة.',
        button: 'تعبئة التواريخ',
      },
      rename: {
        name: 'إعادة تسمية خاصية',
        desc: 'نقل القيم من اسم خاصية قديم إلى اسم جديد في كل الملاحظات. مفيد بعد تغيير اسم خاصية أعلاه.',
        button: 'إعادة تسمية الخاصية',
      },
      reformat: {
        name: 'إعادة تنسيق التواريخ الموجودة',
        desc: 'البحث عن التواريخ المكتوبة بتنسيق قديم وإعادة كتابتها بتنسيقك الحالي. مفيد بعد تغيير تنسيق التاريخ أعلاه.',
        button: 'إعادة تنسيق التواريخ',
      },
      findInversions: {
        name: 'البحث عن التواريخ ذات الترتيب غير الصحيح',
        desc: 'افحص ملاحظاتك واعرض تلك التي يكون فيها تاريخ آخر تعديل أقدم من تاريخ الإنشاء. ثم يمكنك تطبيق الإصلاح الذي اخترته أعلاه.',
        button: 'البحث عن التواريخ ذات الترتيب غير الصحيح',
      },
      rebuildCache: {
        name: 'إعادة بناء ذاكرة التجزئة المؤقتة',
        desc: 'إعادة حساب بيانات اكتشاف التغييرات (تجزئات المحتوى) لجميع ملاحظاتك. مفيد بعد تغيير ما يُعدّ تغييرًا أعلاه.',
        button: 'إعادة بناء الذاكرة المؤقتة',
      },
    },
  },
  modals: {
    populate: {
      configureTitle: 'تعيين التواريخ من تواريخ الملف نفسه',
      configureSubtitleLine1: 'تعبئة تاريخي الإنشاء وآخر تعديل',
      configureSubtitleLine2: 'من تاريخي إنشاء وتعديل كل ملف على القرص.',
      modeName: 'أي التواريخ يتم تعيينها',
      modeDesc: 'اختر التواريخ المراد تعبئتها.',
      modeOptionBoth: 'كلا تاريخي الإنشاء والتعديل',
      modeOptionCreated: 'تواريخ الإنشاء فقط',
      modeOptionUpdated: 'تواريخ التعديل فقط',
      overrideName: 'الملفات التي لها تواريخ بالفعل',
      overrideDesc: 'تعبئة التواريخ المفقودة فقط، أو الكتابة فوق الموجودة.',
      overrideOptionFillMissing: 'تعبئة المفقود فقط (آمن)',
      overrideOptionOverwriteAll: 'الكتابة فوق الكل (يستبدل الموجود)',
      autoUpdateNoteTitle: 'ملاحظة حول التواريخ التلقائية:',
      autoUpdateNoteBody:
        'إذا كانت التواريخ التلقائية مفعّلة، فقد تعكس تواريخ الملف على القرص بالفعل تعديلات الإضافة نفسها لا التواريخ الأصلية. للحصول على أفضل النتائج، استخدم هذه الميزة قبل تفعيل التواريخ التلقائية أو مباشرة بعد تثبيت الإضافة.',
      warningTitleCreatedUnreliable:
        'تاريخ إنشاء الملف غير موثوق على بعض المنصّات',
      warningTitlePlatformNote: 'ملاحظة حول المنصّة',
      platformMacWin: 'macOS / Windows',
      platformMacWinNote: 'تاريخ إنشاء الملف الحقيقي',
      platformLinux: 'Linux',
      platformLinuxNote: 'يبلّغ النظام عن تاريخ لاحق لا تاريخ الإنشاء الحقيقي',
      platformAndroid: 'Android',
      platformAndroidNote: 'يعتمد على الجهاز، وغالبًا غير موثوق',
      platformIos: 'iOS',
      platformIosNote: 'موثوق عمومًا',
      platformReliable: 'موثوق',
      platformUnreliable: 'غير موثوق',
      platformLineName: '{name}: {prefix}',
      platformYourPlatformSuffix: ' (منصّتك)',
      syncNoteLine1:
        'القباب المتزامنة: قد تُعاد ضبط تواريخ الملفات بواسطة خدمات المزامنة',
      syncNoteLine2: '(Obsidian Sync, iCloud, Dropbox, Git).',
      syncNoteLine3: 'تاريخ آخر تعديل عادةً أكثر موثوقية من تاريخ الإنشاء.',
      recommendation:
        'توصية: راجع النتائج بعد التشغيل. اعمل نسخة احتياطية أولًا.',
      overwriteWarning:
        'سيؤدي هذا إلى استبدال التواريخ الموجودة في ملاحظاتك. لا يمكن التراجع عن هذا. اعمل نسخة احتياطية أولًا.',
      noPropertyConfigured:
        'لم يُضبط اسم خاصية لـ: {missing}. تحقّق من إعدادات الإضافة.',
      previewTitle: 'معاينة: تعيين التواريخ',
      noFilesNeedUpdating:
        'لا توجد ملفات تحتاج إلى تحديث. جميع الملفات المؤهَّلة لديها التواريخ المطلوبة بالفعل.',
      previewOverwriteWarning:
        'وضع الكتابة فوق: ستُستبدل التواريخ الموجودة. لا يمكن التراجع عن هذا. اعمل نسخة احتياطية أولًا.',
      settingDates: 'جارٍ تعيين التواريخ…',
      stopped: 'تم الإيقاف.',
      doneWithErrorsSubtitle: 'عدد الملفات المحدَّثة: {processed}.',
      doneTitle: 'تم! عدد الملفات المحدَّثة: {processed}.',
    },
    rename: {
      configureTitle: 'إعادة تسمية خاصية',
      configureSubtitle: 'نقل القيم من اسم خاصية إلى آخر في كل الملاحظات.',
      validationEnterOld: 'أدخل اسم الخاصية القديم للمتابعة.',
      validationEnterNew: 'أدخل اسم الخاصية الجديد للمتابعة.',
      validationMustDiffer: 'يجب أن يختلف اسما الخاصية القديم والجديد.',
      oldKeyName: 'اسم الخاصية القديم',
      oldKeyDesc: 'اسم الخاصية المستخدم حاليًا في ملاحظاتك.',
      oldKeyPlaceholder: 'Date_created',
      newKeyName: 'اسم الخاصية الجديد',
      newKeyDesc: 'اسم الخاصية الجديد المراد استخدامه.',
      newKeyPlaceholder: 'Created',
      deleteOldName: 'حذف الخاصية القديمة بعد إعادة التسمية',
      deleteOldDesc: 'إزالة الخاصية القديمة بعد نسخ قيمتها إلى الجديدة.',
      namesCannotBeEmpty: 'لا يمكن أن تكون أسماء الخصائص فارغة.',
      previewTitle: 'معاينة: إعادة تسمية الخاصية',
      noNotesUseProperty: 'لا توجد ملاحظات تستخدم الخاصية "{oldKey}".',
      conflictWarning:
        '{conflicts} ملاحظة لديها الخاصية "{newKey}" بالفعل. ستُستبدل القيمة الموجودة.',
      columnArrowNew: '→ {newKey}',
      deleteWarning:
        'ستُحذف الخاصية القديمة بعد النسخ. لا يمكن التراجع عن هذا. اعمل نسخة احتياطية أولًا.',
      renamingProperty: 'جارٍ إعادة تسمية الخاصية…',
      renameStopped: 'تم إيقاف إعادة التسمية.',
      doneWithErrorsSubtitle: 'عدد الملفات المحدَّثة: {processed}.',
      doneTitle: 'تم! عدد الملفات المحدَّثة: {processed}.',
    },
    reformat: {
      configureTitle: 'توحيد تنسيق التاريخ',
      configureSubtitle:
        'تحليل قيم التواريخ الموجودة وإعادة كتابتها بالتنسيق الحالي من الإعدادات.',
      invalidFormat: 'تنسيق غير صالح',
      targetFormatName: 'التنسيق المستهدف',
      targetFormatDesc: '{currentFormat}',
      scopeName: 'أي الحقول يُعاد تنسيقها',
      scopeDesc: 'اختر التواريخ المراد توحيدها.',
      scopeOptionAll: 'جميع التواريخ',
      scopeOptionCreated: 'الإنشاء فقط',
      scopeOptionUpdated: 'التعديل فقط',
      scopeOptionViewed: 'العرض فقط',
      autoDetectNote:
        'تُكتشف التواريخ تلقائيًا من التنسيقات الشائعة (ISO 8601، الأوروبي، الأمريكي، التواريخ الرقمية) ويُعاد كتابتها بتنسيقك الحالي.',
      noPropertyConfigured:
        'لم يُضبط اسم خاصية لـ: {missing}. تحقّق من إعدادات الإضافة.',
      previewTitle: 'معاينة: توحيد التواريخ',
      noChangeAmbiguous:
        'لا شيء للتحويل بعد. يمكن قراءة {ambiguousCount} تاريخ بطريقتين وتُركت دون تغيير، اختر ترتيب اليوم/الشهر أعلاه لتحويلها.',
      noChangeDefault:
        'لا توجد ملفات تحتاج إلى إعادة تنسيق. جميع التواريخ بالتنسيق المستهدف بالفعل أو تعذّر تحليلها.',
      errorWarningNoChange: '{errorCount} ملف لديه تواريخ تعذّر تحليلها.',
      errorWarningWillSkip:
        '{errorCount} ملف لديه تواريخ تعذّر تحليلها. سيتم تخطّيها.',
      checkNote:
        'الصفوف المعلَّمة بـ [check] يمكن قراءتها بطريقتين، تأكّد من أن التاريخ الجديد يبدو صحيحًا.',
      rewriteWarning:
        'هذا يعيد كتابة قيم التواريخ الموجودة في مكانها. لا يمكن التراجع عن هذا. اعمل نسخة احتياطية أولًا.',
      ambiguityName: 'تواريخ يمكن قراءتها بطريقتين',
      ambiguityDesc:
        'يمكن أن يعني {ambiguousCount} تاريخ اليوم أولًا أو الشهر أولًا (مثل 01/05/2024).{detectedHint}',
      detectedHintMonthFirst: ' يقترح نظامك الشهر أولًا.',
      detectedHintDayFirst: ' يقترح نظامك اليوم أولًا.',
      ambiguityOptionSkip: 'ترك التواريخ غير الواضحة دون تغيير',
      ambiguityOptionDmy: 'اليوم أولًا (01/05 = اليوم 1، الشهر 5)',
      ambiguityOptionMdy: 'الشهر أولًا (01/05 = الشهر 1، اليوم 5)',
      cellCouldNotRead: '{oldValue} (تعذّرت قراءة التاريخ)',
      cellConversion: '{oldValue} → {newValue}{check}',
      cellNewValue: '{newValue}{check}',
      cellCheckSuffix: ' [check]',
      reformattingDates: 'جارٍ إعادة تنسيق التواريخ…',
      reformatStopped: 'تم إيقاف إعادة التنسيق.',
      doneWithErrorsSubtitle: 'عدد الملفات المحدَّثة: {processed}.',
      doneTitle: 'تم! عدد الملفات المحدَّثة: {processed}.',
    },
    inversions: {
      scanningTitle: 'جارٍ البحث عن التواريخ ذات الترتيب غير الصحيح…',
      foundTitle: 'عدد الملاحظات ذات التواريخ غير المرتبة: {count}',
      foundSubtitle:
        'هذه الملاحظات لديها تاريخ آخر تعديل أقدم من تاريخ الإنشاء. اختر كيفية إصلاحها أدناه، أو أغلق للمراجعة يدويًا.',
      noneFound: 'لم يُعثر على تواريخ ذات ترتيب غير صحيح.',
      strategyName: 'كيفية الإصلاح',
      strategyDesc: 'اختر كيفية تصحيح التواريخ.',
      strategyOptionDisabled: 'عدم الإصلاح (المراجعة فقط)',
      strategyOptionCreatedToUpdated:
        'تعيين تاريخ الإنشاء ليساوي تاريخ آخر تعديل',
      strategyOptionUpdatedToCreated:
        'تعيين تاريخ آخر تعديل ليساوي تاريخ الإنشاء',
      strategyOptionMaxAll: 'تعيين كليهما إلى أحدث تاريخ',
      toleranceNote:
        'يتم تجاهل الفروق الأقل من {tolerance} ثانية (مضبوطة في الإعدادات).',
      columnDelta: 'Δ',
      fixWarning:
        'سيؤدي هذا إلى تعديل {count} ملاحظة. لا يمكن التراجع عن هذا. اعمل نسخة احتياطية أولًا.',
      fixingDates: 'جارٍ إصلاح التواريخ…',
      stopped: 'تم إيقاف العملية الجماعية.',
      fixedNotice: 'عدد الملاحظات المُصلَحة: {processed}.',
      doneWithErrorsSubtitle: 'عدد الملاحظات المُصلَحة: {processed}.',
      doneTitle: 'تم! يمكنك إغلاق هذه النافذة بأمان.',
    },
    rebuildCache: {
      loadingFiles: 'جارٍ تحميل الملفات…',
      confirmTitle: 'إعادة بناء بيانات اكتشاف التغييرات لـ {count} ملف',
      confirmSubtitle:
        'هذا يعيد حساب بصمات المحتوى (تجزئات المحتوى) المستخدمة لاكتشاف التعديلات الحقيقية. لا يغيّر ملاحظاتك.',
      rebuilding: 'جارٍ إعادة البناء…',
      stopped: 'تم إيقاف العملية الجماعية.',
      doneWithErrorsSubtitle: 'عدد الملفات المعالَجة: {processed}.',
      doneTitle: 'تم! يمكنك إغلاق هذه النافذة بأمان.',
    },
  },
};
