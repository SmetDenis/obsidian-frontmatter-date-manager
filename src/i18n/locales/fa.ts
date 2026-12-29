// Persian. Machine-generated baseline. Improvements welcome - see CONTRIBUTING.md.
import type { Strings } from '../index';

export const STRINGS_FA: Strings = {
  common: {
    run: 'اجرا',
    back: 'بازگشت',
    cancel: 'لغو',
    close: 'بستن',
    file: 'پرونده',
    created: 'ایجادشده',
    updated: 'به‌روزشده',
    viewed: 'مشاهده‌شده',
    createdKeyed: 'ایجادشده ({key})',
    updatedKeyed: 'به‌روزشده ({key})',
    viewedKeyed: 'مشاهده‌شده ({key})',
    scanAndPreview: 'پویش و پیش‌نمایش',
    scanningFiles: 'در حال پویش پرونده‌ها…',
    doneWithErrors: 'انجام شد. تعداد خطاها: {errors}.',
  },
  commands: {
    updateCurrentFile: 'به‌روزرسانی تاریخ‌ها در پرونده فعلی',
    toggleAutomaticDates: 'روشن یا خاموش کردن تاریخ‌های خودکار',
    pauseAutomaticDates: 'مکث تاریخ‌های خودکار به مدت 5 دقیقه',
  },
  statusBar: {
    on: 'FDM: روشن',
    off: 'FDM: خاموش',
    pausedWithMinutes: 'FDM: متوقف‌شده ({remaining} دقیقه)',
    tooltip:
      'Frontmatter Date Manager: برای روشن یا خاموش کردن تاریخ‌های خودکار کلیک کنید',
  },
  notices: {
    inversionDetectedAndFixed:
      'Frontmatter Date Manager: تاریخ‌های نامرتب شناسایی و اصلاح شدند. برای بررسی از «یافتن تاریخ‌های نامرتب» در تنظیمات استفاده کنید.',
    timestampsUpdated: 'تاریخ‌ها به‌روزرسانی شدند.',
    timestampsAlreadyCurrent: 'Timestamps are already up to date.',
    timestampsUpdateScheduled: 'Timestamps will update shortly.',
    ignoredExcalidraw:
      "Excalidraw drawings are excluded. Turn on 'Include Excalidraw drawings' in the plugin settings to add dates to them.",
    ignoredByFilterRule:
      "This file is excluded by a rule in 'Files and folders to skip'.",
    ignoredCanvas: 'Canvas files are not supported.',
    ignoredEmpty: 'This file is empty, so there is nothing to date.',
    ignoredUnchanged:
      'همه تاریخ‌ها از پیش پر شده‌اند و محتوای یادداشت از آخرین به‌روزرسانی تغییر نکرده است.',
    ignoredNoDateKeys:
      'No date property names are configured in the plugin settings.',
    ignoredInvalidPropertyName:
      "نام‌های ویژگی تاریخ در تنظیمات افزونه معتبر نیستند. هر بخش در دو طرف '>' باید نام داشته باشد، مثلاً meta > updated.",
    propertySkippedOnce:
      'Frontmatter Date Manager، {file}: {reason} تاریخ‌های دیگر طبق معمول نوشته می‌شوند. این پیام در هر نشست یک بار نمایش داده می‌شود.',
    skippedParentNotGroup:
      '"{name}" نوشته نشد: "{parent}" مقداری دارد که گروه نیست.',
    skippedSharedGroup:
      '"{name}" نوشته نشد: "{parent}" از راه یک ارجاع YAML (& و *) با ویژگی دیگری مشترک است و نوشتن در آن هر دو را تغییر می‌دهد.',
    skippedHoldsContainer:
      '"{name}" نوشته نشد: آنجا یک گروه یا فهرست است که افزونه هرگز آن را جایگزین نمی‌کند.',
    skippedInvalidName:
      '"{name}" نام ویژگی معتبری نیست: هر بخش در دو طرف \'>\' باید نام داشته باشد. آن را در تنظیمات افزونه اصلاح کنید.',
    ignoredInvalidFileTimes:
      "The file's creation or modification time could not be read.",
    ignoredNotMarkdown: 'Only Markdown notes get date properties.',
    excalidrawHasUnsavedChanges:
      'The drawing has unsaved changes - dates will update after Excalidraw saves it.',
    failedToUpdateWithReason: 'به‌روزرسانی تاریخ‌ها ناموفق بود: {reason}',
    failedToUpdate: 'به‌روزرسانی تاریخ‌ها ناموفق بود.',
    automaticDatesOn: 'تاریخ‌های خودکار روشن شدند.',
    automaticDatesOff:
      'تاریخ‌های خودکار خاموش شدند. اکنون تاریخ‌ها فقط از طریق پالت فرمان و ابزارهای گروهی تغییر می‌کنند.',
    automaticDatesPausedForMinutes:
      'تاریخ‌های خودکار به مدت {minutes} دقیقه متوقف شدند. خودشان از سر گرفته می‌شوند.',
    automaticDatesResumed:
      'Frontmatter Date Manager: تاریخ‌های خودکار از سر گرفته شدند.',
    nothingToPause:
      'تاریخ‌های خودکار خاموش هستند، پس چیزی برای مکث وجود ندارد.',
    automaticDatesOffSkipped:
      'تاریخ‌های خودکار خاموش هستند، پس این یادداشت به‌روزرسانی نشد.',
    ignoredJustArrived:
      'این یادداشت همین حالا از دستگاه دیگری رسیده است. نوشتن تاریخ در این لحظه می‌تواند متنی را که هنوز آنجا تایپ می‌شود از بین ببرد. یک دقیقه دیگر دوباره امتحان کنید.',
    syncedNoteKeptDate:
      'Frontmatter Date Manager، {file}: این یادداشت در دستگاه دیگری ویرایش شده، اما تاریخ آن ویرایش در آن ثبت نشده است. برای ثبت آن، فرمان "{command}" را اجرا کنید.',
    syncNotRecognized:
      'Frontmatter Date Manager در این نسخه از Obsidian نمی‌تواند یادداشت‌هایی را که از راه Obsidian Sync می‌رسند تشخیص دهد. برای از دست نرفتن متن، تاریخ‌های خودکار را در دستگاه‌هایی که در آن‌ها یادداشت ویرایش نمی‌کنید خاموش کنید و این را به سازنده افزونه گزارش دهید.',
    malformedFrontmatter:
      'Frontmatter Date Manager ناموفق بود\nویژگی‌های نادرست در این پرونده: {filePath}\n\n{message}',
  },
  bulkChrome: {
    summaryWillChange: 'تعداد پرونده‌هایی که تغییر می‌کنند: {changed}',
    summarySkipped: 'رد شده: {skipped}',
    summaryErrors: 'تعداد خطاها: {errors}',
    pagerPrev: 'قبلی',
    pagerNext: 'بعدی',
    pageInfo: 'صفحه {current} از {total}',
    downloadFullPreview: 'دانلود پیش‌نمایش کامل',
    downloadThisList: 'دانلود این فهرست',
    downloadSuccess:
      'تعداد {count} ردیف به‌صورت {filename} در پوشه دانلودهای شما دانلود شد.',
    downloadFailed: 'دانلود پرونده پیش‌نمایش ممکن نشد.',
    failureColumnError: 'خطا',
    skippedColumnReason: 'دلیل',
    skippedTableIntro: '{count} یادداشت رد شد و بدون تغییر باقی ماند:',
    valuesWillNotBeWrittenIntro:
      'مقدارهایی که نوشته نمی‌شوند: {count}. بقیهٔ هر یادداشت نوشته می‌شود:',
    valuesNotWrittenIntro:
      'مقدارهایی که نوشته نشدند: {count}. بقیهٔ هر یادداشت نوشته شد:',
    invalidPropertyNames:
      "نام ویژگی نامعتبر: {names}. هر بخش در دو طرف '>' باید نام داشته باشد - آن را در تنظیمات افزونه اصلاح کنید.",
    skippedUnsavedChanges:
      'این یادداشت تغییرات ذخیره‌نشده‌ای در یک ویرایشگر باز دارد. آن را ذخیره یا ببندید، سپس پیش‌نمایش جدیدی اجرا کنید.',
    skippedJustArrived:
      'Obsidian Sync همین حالا این یادداشت را از دستگاه دیگری آورده یا در حال آوردن آن است. نوشتن در این لحظه می‌تواند متنی را که هنوز آنجا تایپ می‌شود از بین ببرد. یک دقیقه دیگر پیش‌نمایش جدیدی اجرا کنید.',
    skippedExcalidrawUnsaved:
      'The Excalidraw drawing has unsaved changes or is busy saving. Save or close it, then run a new preview.',
    progressCounter: '{count}/{max}',
  },
  settings: {
    validation: {
      propertyNameRequired: 'نام یک ویژگی را وارد کنید.',
      counterNameCollision:
        'این نام قبلاً توسط ویژگی دیگری در بالا استفاده شده است.',
      invalidPath:
        "هر بخش در دو طرف '>' باید نام داشته باشد، مثلاً meta > updated.",
      dateNameCollision:
        'تاریخ دیگری از این افزونه از قبل از این نام استفاده می‌کند.',
      nestingConflict:
        'این نام و نام ویژگی دیگری از این افزونه درون یکدیگرند (مانند meta و meta > updated). از نام‌هایی استفاده کنید که یکدیگر را در بر نمی‌گیرند.',
    },
    description: {
      syncIntro:
        'سرویس‌های همگام‌سازی، ابزارهای پشتیبان‌گیری و افزونه‌های دیگر اغلب پرونده‌ها را بدون تغییر محتوا بازنویسی می‌کنند و این کار تاریخ‌های پرونده روی دیسک را بازنشانی می‌کند. در نتیجه تشخیص اینکه واقعاً آخرین بار چه زمانی یادداشتی را ویرایش کرده‌اید ناممکن می‌شود.',
      pluginIntro:
        'این افزونه تاریخ‌های ایجاد و آخرین ویرایش را مستقیماً در ویژگی‌های هر یادداشت می‌نویسد و با مقایسه محتوا تغییرات واقعی را تشخیص می‌دهد، پس تاریخ‌های شما ویرایش‌های واقعی را بازتاب می‌دهند، نه نتیجه همگام‌سازی را.',
    },
    dates: {
      enableNoneHint:
        'برای راه‌اندازی افزونه، دست‌کم یکی از تاریخ‌های بالا را روشن کنید.',
      dotHint:
        "این یک ویژگی با نقطه در نامش است. برای قرار دادن آن درون یک گروه، به جای آن از '>' استفاده کنید، مثلاً meta > updated.",
      automatic: {
        name: 'تاریخ‌های خودکار',
        desc: 'اجازه بده افزونه تاریخ‌های زیر را خودش به‌روز نگه دارد: تاریخ ایجاد در نخستین ویرایش یادداشت افزوده می‌شود، تاریخ آخرین ویرایش در هر ویرایش، و تاریخ آخرین بازکردن هنگام بازکردن یادداشت. وقتی خاموش باشد، تاریخ‌ها فقط از طریق فرمان «به‌روزرسانی تاریخ‌ها در پرونده فعلی» و ابزارهای گروهی تغییر می‌کنند.',
        offHint:
          'تاریخ‌های خودکار خاموش هستند، پس تاریخ‌های بالا خودشان افزوده یا به‌روز نمی‌شوند. «تاریخ‌های خودکار» را در بالا روشن کنید، یا از فرمان «به‌روزرسانی تاریخ‌ها در پرونده فعلی» یا ابزارهای گروهی استفاده کنید.',
      },
      created: {
        enableName: 'ردیابی تاریخ ایجاد',
        enableDesc:
          'افزودن تاریخ ایجاد به یادداشت‌هایی که هنوز آن را ندارند. در نخستین ویرایش یادداشت افزوده می‌شود.',
        propertyName: 'ویژگی تاریخ ایجاد',
        propertyDesc:
          "نام ویژگی‌ای که تاریخ ایجاد در آن ذخیره می‌شود. برای قرار دادن آن درون یک گروه، سطح‌ها را با '>' جدا کنید، مثلاً meta > created.",
        propertyPlaceholder: 'Created',
      },
      updated: {
        enableName: 'ردیابی تاریخ آخرین ویرایش',
        enableDesc:
          'هر بار که یادداشت را ویرایش می‌کنید این تاریخ را به‌روز کن.',
        propertyName: 'ویژگی به‌روزرسانی',
        propertyDesc:
          "نام ویژگی‌ای که تاریخ آخرین ویرایش در آن ذخیره می‌شود. برای قرار دادن آن درون یک گروه، سطح‌ها را با '>' جدا کنید، مثلاً meta > updated.",
        propertyPlaceholder: 'Updated',
      },
      updateCount: {
        enableName: 'شمارش ویرایش‌ها',
        enableDesc:
          'افزودن یک ویژگی عددی که هر بار یادداشتی را ویرایش می‌کنید یک واحد بالا می‌رود. یک شمارنده تقریبی فعالیت، نه یک تاریخچه دقیق.',
        propertyName: 'ویژگی شمار ویرایش‌ها',
        propertyDesc:
          "نام ویژگی‌ای که شمار ویرایش‌ها در آن ذخیره می‌شود. برای قرار دادن آن درون یک گروه، سطح‌ها را با '>' جدا کنید، مثلاً meta > edits.",
      },
      renameAsEdit: {
        enableName: 'تغییر نام را ویرایش به شمار آور',
        enableDesc:
          'تغییر نام یادداشت در Obsidian روی این دستگاه، مانند ویرایش متن، تاریخ آخرین ویرایش را به‌روز می‌کند. جابه‌جایی به پوشه‌ای دیگر بدون تغییر نام حساب نمی‌شود. اگر Obsidian بپرسد که پیوندها به‌روز شوند یا نه، تاریخ پس از پاسخ شما ثبت می‌شود. اگر تأخیر فایل‌های جدید 0 باشد، نخستین نام یادداشت تازه هم حساب می‌شود. روی رایانه بررسی شده، روی تلفن هنوز نه.',
      },
      viewed: {
        enableName: 'ردیابی تاریخ آخرین بازکردن',
        enableDesc: 'ذخیره تاریخ هر بار که یادداشت را باز می‌کنید.',
        propertyName: 'ویژگی مشاهده',
        propertyDesc:
          "نام ویژگی‌ای که تاریخ آخرین بازکردن در آن ذخیره می‌شود. برای قرار دادن آن درون یک گروه، سطح‌ها را با '>' جدا کنید، مثلاً meta > viewed.",
        propertyPlaceholder: 'Viewed',
      },
    },
    formatting: {
      heading: 'قالب‌بندی تاریخ',
      dateFormat: {
        name: 'قالب تاریخ',
        desc: 'چگونگی نوشته‌شدن تاریخ‌ها و زمان‌ها در یادداشت‌های شما.',
        formatCodesLink: 'مشاهده کدهای قالب موجود',
        currentlyPreview: 'اکنون: {preview}',
        invalidWithHint: 'قالب نامعتبر است. {hint}',
        invalidFormat: 'رشته قالب تاریخ نامعتبر است.',
        obsidianDefault:
          "قالب پیش‌فرض Obsidian: yyyy-MM-dd'T'HH:mm:ss (تاریخ و زمان، منطقه زمانی محلی)",
      },
      timezone: {
        name: 'منطقه زمانی',
        desc: 'منطقه زمانی‌ای که هنگام نوشتن تاریخ‌ها به کار می‌رود. برای استفاده از منطقه زمانی دستگاه خود ({localTz}) آن را خالی بگذارید.',
        placeholder: 'محلی ({localTz})',
        resetTooltip: 'بازنشانی به منطقه زمانی محلی',
        invalidTimezone: 'نام منطقه زمانی ناشناخته است.',
      },
      numberProperties: {
        name: 'ذخیره تاریخ‌های فقط عددی بدون نقل‌قول',
        desc: 'اگر قالب تاریخ شما فقط رقم است (مانند unix timestamp)، آن را به‌صورت یک عدد ساده (updated: 1712930400) بنویس به‌جای متن درون نقل‌قول (updated: "1712930400"). وقتی قالب شما خط تیره یا دونقطه دارد، اثری ندارد.',
      },
    },
    behavior: {
      heading: 'رفتار',
      statusBarMode: {
        name: 'نشانگر نوار وضعیت',
        desc: 'چه زمانی در نوار وضعیت نشان داده شود که تاریخ‌های خودکار روشن هستند یا نه. برای روشن یا خاموش کردن آن‌ها روی نشانگر کلیک کنید. نوار وضعیت در موبایل در دسترس نیست.',
        optionAlways: 'همیشه',
        optionWhenInactive: 'فقط وقتی خاموش یا متوقف است',
        optionNever: 'هرگز',
      },
      minSeconds: {
        name: 'حداقل ثانیه بین به‌روزرسانی‌ها',
        desc: 'از به‌روزرسانی بیش از حد تاریخ هنگام تایپ یا جابه‌جایی میان یادداشت‌ها جلوگیری می‌کند.',
      },
      trackExcalidraw: {
        name: 'Include Excalidraw drawings',
        desc: 'Add dates to Excalidraw drawings like to any note. A drawing is never written to while it has unsaved changes, and the last-opened date is never written to drawings. Rename key and Reformat dates always cover every note.',
      },
      changeDetection: {
        name: 'تشخیص تغییر (هش‌کردن محتوا)',
        desc: 'در صورت فعال بودن، تاریخ آخرین ویرایش فقط زمانی نوشته می‌شود که محتوای یادداشت واقعاً تغییر کند. این از به‌روزرسانی‌های نادرست افزونه‌های همگام‌سازی جلوگیری می‌کند.',
      },
      hashTrackingMode: {
        name: 'چه چیزی تغییر به شمار می‌رود',
        desc: 'کدام بخش از یک یادداشت تغییر به شمار می‌رود. «فقط بدنه» - ویرایش ویژگی‌ها (برچسب‌ها، نام‌های مستعار و غیره) تاریخ را به‌روز نمی‌کند. «فقط ویژگی‌ها» - ویرایش متن یادداشت تاریخ را به‌روز نمی‌کند. «هر دو» - هر ویرایشی تاریخ را به‌روز می‌کند.',
        optionBody: 'فقط بدنه یادداشت (پیش‌فرض)',
        optionFrontmatter: 'فقط ویژگی‌ها',
        optionBoth: 'بدنه و ویژگی‌ها',
        changedNotice:
          'حالت ردیابی تغییر کرد. حافظه پنهان هش‌ها را (در عملیات گروهی) بازسازی کنید تا تاریخ‌ها دقیق بمانند.',
      },
      excludeKeys: {
        name: 'این ویژگی‌ها را نادیده بگیر',
        desc: 'ویرایش این ویژگی‌ها تاریخ را به‌روز نمی‌کند. می‌توانید چند مورد را یک‌جا با جداکردن آن‌ها با ویرگول اضافه کنید. ویژگی‌های created، updated و viewed همیشه به‌طور خودکار نادیده گرفته می‌شوند.',
        placeholder: 'نام ویژگی مانند tags',
        addTooltip: 'افزودن ویژگی',
        listHeading: 'ویژگی‌های نادیده‌گرفته‌شده',
        emptyState: 'هیچ ویژگی نادیده‌گرفته‌شده‌ای وجود ندارد.',
      },
    },
    filterRules: {
      name: 'پرونده‌ها و پوشه‌هایی که باید رد شوند',
      pageDesc:
        'پرونده‌ها یا پوشه‌هایی را انتخاب کنید که هرگز به‌روزرسانی خودکار تاریخ دریافت نمی‌کنند.',
      ruleCount: 'قواعد: {count}',
      descIntro:
        'پرونده‌ها یا پوشه‌هایی را انتخاب کنید که بدون تغییر بمانند (بدون به‌روزرسانی خودکار تاریخ). ',
      descOnePerLine: 'هر الگو در یک خط. خط‌هایی که با ',
      descCommentsAre: ' آغاز می‌شوند توضیح هستند. خطی را با ',
      descAddBack: ' آغاز کنید تا یک مسیر را بازگردانید. ',
      descLastWins: 'اگر چند خط مطابقت داشته باشند، آخرین خط برنده است.',
      advancedSyntaxLink: 'نحو پیشرفته (به سبک gitignore)',
      noRulesWarning:
        'هیچ قاعده‌ای تنظیم نشده است - همه یادداشت‌ها به‌روزرسانی خودکار تاریخ می‌گیرند.',
      placeholderExcludeFolder: '# Exclude a folder',
      placeholderExcludeByPattern: '# Exclude by pattern',
      placeholderReinclude: '# Re-include a specific file',
      parseError: 'خط {lineNumber}: {message} - "{text}"',
      previewButton: 'پیش‌نمایش پرونده‌های منطبق',
      previewSummary: '{tracked} یادداشت ردیابی‌شده، {excluded} یادداشت رد شده',
      skippedFilesSummary: 'پرونده‌های رد شده ({excluded})',
      skippedMore: '...و {count} مورد دیگر',
      reference: {
        summary: 'مرجع نحو الگو',
        sectionBasics: 'اصول نحو',
        basicsCommentDesc: 'خط‌هایی که با # آغاز می‌شوند نادیده گرفته می‌شوند',
        basicsBlankDesc: 'خط‌های خالی نادیده گرفته می‌شوند',
        basicsExcludeDesc: 'استثنا - پرونده‌های درون templates/ رد می‌شوند',
        basicsReincludeDesc: 'بازگرداندن - با پیشوند ! استثنا را خنثی کنید',
        basicsLastWinsDesc:
          'وقتی چند قاعده مطابقت دارند، آخرین قاعده برنده است',
        sectionExcludeFolder: 'استثنا کردن یک پوشه',
        excludeFolderAllFilesDesc: 'همه پرونده‌های درون templates/',
        excludeFolderSameEffectDesc: 'همان اثر (اسلش پایانی اختیاری است)',
        excludeFolderNestedDesc: 'پوشه تودرتو',
        sectionReinclude: 'بازگرداندن (خنثی‌کردن یک استثنا)',
        reincludeExcludeWholeDesc: 'استثنا کردن کل پوشه',
        reincludeKeepDesc: 'اما همچنان ردیابی این پرونده مشخص را ادامه بده',
        sectionWildcards: 'نشانگرهای جایگزین',
        wildcardStarDesc: 'هر نویسه‌ای به‌جز /',
        wildcardDoubleStarDesc:
          'هر نویسه‌ای از جمله / (از پوشه‌ها عبور می‌کند)',
        wildcardQuestionDesc: 'دقیقاً یک نویسه',
        sectionWildcardExamples: 'نمونه‌های نشانگر جایگزین',
        wildcardExCanvasRootDesc:
          'پرونده‌هایی که به .canvas.md ختم می‌شوند در ریشه خزانه',
        wildcardExCanvasAnyDesc:
          'پرونده‌هایی که به .canvas.md ختم می‌شوند در هر پوشه‌ای',
        wildcardExDailyDesc: 'پرونده‌هایی مانند daily/2024-01-01.md',
        wildcardExTwoCharDesc: 'نام پرونده‌های دونویسه‌ای در notes/',
        sectionSpecificFiles: 'پرونده‌های مشخص',
        specificFilesOneExactDesc: 'یک پرونده دقیق',
        specificFilesRootDesc: 'یک پرونده در ریشه خزانه',
        sectionPathsWithSpaces: 'مسیرهای دارای فاصله',
        pathsWithSpacesAsIsDesc: 'فقط مسیر را همان‌طور که هست بنویسید',
        pathsWithSpacesNoQuotesDesc: 'نیازی به نقل‌قول دور فاصله‌ها نیست',
        sectionNonLatin: 'نویسه‌های غیرلاتین',
        nonLatinCyrillicDesc: 'نام پوشه سیریلیک',
        nonLatinChineseDesc: 'نویسه‌های چینی',
        nonLatinFullPathDesc: 'مسیر کامل غیرلاتین',
        sectionObsidianExamples: 'نمونه‌های ویژه Obsidian',
        obsidianTemplateFolderDesc: 'پوشه قالب',
        obsidianDailyFolderDesc: 'پوشه یادداشت‌های روزانه',
        obsidianAttachmentsDesc: 'پوشه پیوست‌ها / رسانه',
        obsidianCanvasDesc: 'همه پرونده‌های بوم',
        obsidianExcalidrawDesc:
          "Excalidraw drawings by file name (matches only the default suffix; the 'Include Excalidraw drawings' toggle is the reliable switch)",
        obsidianInboxDesc: 'پوشه صندوق ورودی / چرک‌نویس',
        obsidianArchiveDesc: 'یادداشت‌های بایگانی‌شده',
        sectionAllowlist: 'حالت فهرست مجاز (ردیابی فقط پوشه‌های مشخص)',
        allowlistExcludeEverythingDesc: 'نخست، همه چیز را استثنا کنید',
        allowlistReincludeWantedDesc: 'سپس فقط آنچه می‌خواهید را بازگردانید',
        allowlistReincludeAnotherDesc: 'بازگرداندن یک پوشه دیگر',
        emptyNote:
          'وقتی این فیلد خالی باشد، همه یادداشت‌ها به‌روزرسانی خودکار تاریخ می‌گیرند.',
      },
    },
    inversions: {
      heading: 'تاریخ ویرایش پیش از تاریخ ایجاد',
      strategy: {
        name: 'نحوه اصلاح تاریخ‌های نامرتب',
        desc: 'وقتی تاریخ آخرین ویرایش پیش از تاریخ ایجاد است چه کاری انجام شود. برای ویرایش‌های خودکار اعمال می‌شود و مقدار پیش‌فرض ابزار گروهی را تعیین می‌کند.',
        optionDisabled: 'اصلاح نکن (فقط شناسایی)',
        optionCreatedToUpdated:
          'تاریخ ایجاد را برابر تاریخ آخرین ویرایش قرار بده',
        optionUpdatedToCreated:
          'تاریخ آخرین ویرایش را برابر تاریخ ایجاد قرار بده',
        optionMaxAll: 'هر دو را روی تازه‌ترین تاریخ قرار بده',
      },
      tolerance: {
        name: 'نادیده‌گرفتن تفاوت‌های جزئی (ثانیه)',
        desc: 'وقتی فاصله کمتر از این مقدار است، تاریخ‌های نامرتب را نادیده بگیر. مقدار کوچک، تفاوت‌های جزئی ساعت را پنهان می‌کند.',
      },
    },
    advanced: {
      pageName: 'پیشرفته',
      pageDesc: 'گزینه‌های زمان‌بندی، حافظه پنهان و خودکارسازی.',
      newFileDelay: {
        name: 'تأخیر برای پرونده جدید',
        desc: 'پیش از ثبت تاریخ روی یادداشتی که تازه ساخته شده، این تعداد میلی‌ثانیه صبر کن. به جلوگیری از تداخل با افزونه‌های قالب کمک می‌کند. برای خاموش‌کردن روی 0 بگذارید.',
      },
      autoPopulateCache: {
        name: 'پر کردن خودکار حافظه پنهان هنگام راه‌اندازی',
        desc: 'هنگام بارگذاری افزونه، داده‌های تشخیص تغییر را برای یادداشت‌هایی که هنوز آن را ندارند بساز. در پس‌زمینه اجرا می‌شود.',
      },
      maxCacheEntries: {
        name: 'حداکثر مدخل‌های حافظه پنهان',
        desc: 'وقتی حافظه پنهان از این حد فراتر رود، قدیمی‌ترین مدخل‌های بلااستفاده حذف می‌شوند. 0 = بدون محدودیت.',
      },
      skipRenameLinkUpdates: {
        name: 'آزمایشی: به‌روزرسانی نکردن تاریخ پس از تغییر نام یادداشت',
        desc: 'قابلیت آزمایشی. وقتی نام یک یادداشت را تغییر می‌دهید، یادداشت‌هایی که به آن پیوند دارند تاریخ فعلی خود را نگه می‌دارند و تاریخ تازه‌ای نمی‌گیرند. فقط با پیوندهای به سبک [[wikilink]] و هنگام تغییر نام یک یادداشت (نه یک پوشه) کار می‌کند. در موارد نادر، ویرایش خودتان که فقط یک پیوند را تغییر می‌دهد ممکن است تاریخ را به‌روز نکند. نیازمند روشن ماندن «تشخیص تغییرات واقعی محتوا» است.',
      },
      postUpdateCommand: {
        name: 'فرمان پس از به‌روزرسانی',
        desc: 'پس از به‌روزرسانی یک تاریخ، یک فرمان Obsidian را اجرا کن. برای خاموش‌کردن خالی بگذارید.',
        optionNone: 'هیچ‌کدام',
      },
    },
    bulk: {
      heading: 'عملیات گروهی',
      populate: {
        name: 'تنظیم تاریخ‌ها از تاریخ‌های خود پرونده',
        desc: 'تاریخ‌های ایجاد و آخرین ویرایش را از تاریخ‌های ایجاد و تغییر خود هر پرونده روی دیسک پر کن. عالی برای راه‌اندازی نخستین‌بار.',
        button: 'پر کردن تاریخ‌ها',
      },
      rename: {
        name: 'تغییر نام یک ویژگی',
        desc: 'مقادیر را از یک نام ویژگی قدیمی به نامی جدید در همه یادداشت‌ها منتقل کن. پس از تغییر نام ویژگی در بالا کاربردی است.',
        button: 'تغییر نام ویژگی',
      },
      reformat: {
        name: 'قالب‌بندی دوباره تاریخ‌های موجود',
        desc: 'تاریخ‌های نوشته‌شده در قالب قدیمی را بیاب و آن‌ها را در قالب فعلی شما بازنویسی کن. پس از تغییر قالب تاریخ در بالا کاربردی است.',
        button: 'قالب‌بندی دوباره تاریخ‌ها',
      },
      findInversions: {
        name: 'یافتن تاریخ‌های نامرتب',
        desc: 'یادداشت‌های خود را پویش کن و آن‌هایی را که تاریخ آخرین ویرایش پیش از تاریخ ایجاد دارند فهرست کن. سپس می‌توانید اصلاحی را که در بالا انتخاب کردید اعمال کنید.',
        button: 'یافتن تاریخ‌های نامرتب',
      },
      rebuildCache: {
        name: 'بازسازی حافظه پنهان هش‌ها',
        desc: 'داده‌های تشخیص تغییر (هش‌های محتوا) را برای همه یادداشت‌های شما دوباره محاسبه کن. پس از تغییر آنچه در بالا تغییر به شمار می‌رود کاربردی است.',
        button: 'بازسازی حافظه پنهان',
      },
    },
  },
  modals: {
    populate: {
      configureTitle: 'تنظیم تاریخ‌ها از تاریخ‌های خود پرونده',
      configureSubtitleLine1: 'پر کردن تاریخ‌های ایجاد و آخرین ویرایش',
      configureSubtitleLine2:
        'از تاریخ‌های ایجاد و تغییر خود هر پرونده روی دیسک.',
      modeName: 'کدام تاریخ‌ها تنظیم شوند',
      modeDesc: 'انتخاب کنید کدام تاریخ‌ها پر شوند.',
      modeOptionBoth: 'هم ایجاد و هم به‌روزرسانی',
      modeOptionCreated: 'فقط تاریخ‌های ایجاد',
      modeOptionUpdated: 'فقط تاریخ‌های به‌روزرسانی',
      overrideName: 'پرونده‌هایی که از پیش تاریخ دارند',
      overrideDesc:
        'فقط تاریخ‌های موجودنبوده را پر کن، یا تاریخ‌های موجود را بازنویسی کن.',
      overrideOptionFillMissing: 'فقط موارد موجودنبوده (ایمن)',
      overrideOptionOverwriteAll: 'بازنویسی همه (موجودها را جایگزین می‌کند)',
      autoUpdateNoteTitle: 'یادداشتی درباره تاریخ‌های خودکار:',
      autoUpdateNoteBody:
        'اگر تاریخ‌های خودکار روشن بوده باشند، تاریخ‌های خود پرونده روی دیسک ممکن است از پیش ویرایش‌های خود افزونه را بازتاب دهند، نه تاریخ‌های اصلی را. برای بهترین نتیجه، از این ویژگی پیش از روشن‌کردن تاریخ‌های خودکار یا درست پس از نصب افزونه استفاده کنید.',
      warningTitleCreatedUnreliable:
        'تاریخ ایجاد پرونده در برخی سکوها قابل اعتماد نیست',
      warningTitlePlatformNote: 'یادداشت درباره سکو',
      platformMacWin: 'macOS / Windows',
      platformMacWinNote: 'تاریخ ایجاد واقعی پرونده',
      platformLinux: 'Linux',
      platformLinuxNote:
        'سیستم تاریخی دیرتر را گزارش می‌کند، نه تاریخ ایجاد واقعی را',
      platformAndroid: 'Android',
      platformAndroidNote: 'به دستگاه بستگی دارد، اغلب قابل اعتماد نیست',
      platformIos: 'iOS',
      platformIosNote: 'به‌طور کلی قابل اعتماد است',
      platformReliable: 'قابل اعتماد',
      platformUnreliable: 'غیرقابل اعتماد',
      platformLineName: '{name}: {prefix}',
      platformYourPlatformSuffix: ' (سکوی شما)',
      syncNoteLine1:
        'خزانه‌های همگام‌شده: تاریخ‌های پرونده ممکن است توسط سرویس‌های همگام‌سازی بازنشانی شوند',
      syncNoteLine2: '(Obsidian Sync, iCloud, Dropbox, Git).',
      syncNoteLine3:
        'تاریخ آخرین ویرایش معمولاً از تاریخ ایجاد قابل اعتمادتر است.',
      recommendation:
        'توصیه: نتایج را پس از اجرا بررسی کنید. ابتدا یک پشتیبان بگیرید.',
      overwriteWarning:
        'این کار تاریخ‌های موجود در یادداشت‌های شما را جایگزین می‌کند. قابل بازگشت نیست. ابتدا یک پشتیبان بگیرید.',
      noPropertyConfigured:
        'هیچ نام ویژگی‌ای برای {missing} پیکربندی نشده است. تنظیمات افزونه را بررسی کنید.',
      previewTitle: 'پیش‌نمایش: تنظیم تاریخ‌ها',
      noFilesNeedUpdating:
        'هیچ پرونده‌ای نیاز به به‌روزرسانی ندارد. همه پرونده‌های واجد شرایط از پیش تاریخ‌های درخواست‌شده را دارند.',
      previewOverwriteWarning:
        'حالت بازنویسی: تاریخ‌های موجود جایگزین خواهند شد. قابل بازگشت نیست. ابتدا یک پشتیبان بگیرید.',
      settingDates: 'در حال تنظیم تاریخ‌ها…',
      stopped: 'متوقف شد.',
      doneWithErrorsSubtitle: 'تعداد پرونده‌های به‌روزشده: {processed}.',
      doneTitle: 'انجام شد! تعداد پرونده‌های به‌روزشده: {processed}.',
    },
    rename: {
      configureTitle: 'تغییر نام یک ویژگی',
      configureSubtitle:
        'انتقال مقادیر از یک نام ویژگی به نامی دیگر در همه یادداشت‌ها.',
      validationEnterOld: 'برای ادامه، نام ویژگی قدیمی را وارد کنید.',
      validationEnterNew: 'برای ادامه، نام ویژگی جدید را وارد کنید.',
      validationMustDiffer: 'نام ویژگی قدیمی و جدید باید متفاوت باشند.',
      oldKeyName: 'نام ویژگی قدیمی',
      oldKeyDesc: 'نام ویژگی‌ای که اکنون در یادداشت‌های شما استفاده می‌شود.',
      oldKeyPlaceholder: 'Date_created',
      newKeyName: 'نام ویژگی جدید',
      newKeyDesc: 'نام ویژگی جدیدی که باید استفاده شود.',
      newKeyPlaceholder: 'Created',
      deleteOldName: 'حذف ویژگی قدیمی پس از تغییر نام',
      deleteOldDesc: 'حذف ویژگی قدیمی پس از کپی مقدار آن به ویژگی جدید.',
      namesCannotBeEmpty: 'نام ویژگی‌ها نمی‌توانند خالی باشند.',
      previewTitle: 'پیش‌نمایش: تغییر نام ویژگی',
      noNotesUseProperty: 'هیچ یادداشتی از ویژگی "{oldKey}" استفاده نمی‌کند.',
      conflictWarning:
        'تعداد {conflicts} یادداشت از پیش ویژگی "{newKey}" را دارند. مقدار موجود بازنویسی خواهد شد.',
      columnArrowNew: '→ {newKey}',
      deleteWarning:
        'ویژگی قدیمی پس از کپی حذف خواهد شد. قابل بازگشت نیست. ابتدا یک پشتیبان بگیرید.',
      renamingProperty: 'در حال تغییر نام ویژگی…',
      renameStopped: 'تغییر نام متوقف شد.',
      doneWithErrorsSubtitle: 'تعداد پرونده‌های به‌روزشده: {processed}.',
      doneTitle: 'انجام شد! تعداد پرونده‌های به‌روزشده: {processed}.',
    },
    reformat: {
      configureTitle: 'یکسان‌سازی قالب تاریخ',
      configureSubtitle:
        'تجزیه مقادیر تاریخ موجود و بازنویسی آن‌ها با استفاده از قالب فعلی در تنظیمات.',
      invalidFormat: 'قالب نامعتبر',
      targetFormatName: 'قالب هدف',
      targetFormatDesc: '{currentFormat}',
      scopeName: 'کدام فیلدها قالب‌بندی دوباره شوند',
      scopeDesc: 'انتخاب کنید کدام تاریخ‌ها یکسان‌سازی شوند.',
      scopeOptionAll: 'همه تاریخ‌ها',
      scopeOptionCreated: 'فقط ایجاد',
      scopeOptionUpdated: 'فقط به‌روزرسانی',
      scopeOptionViewed: 'فقط مشاهده',
      autoDetectNote:
        'تاریخ‌ها به‌طور خودکار از قالب‌های رایج (ISO 8601، اروپایی، آمریکایی، تاریخ‌های عددی) شناسایی و در قالب فعلی شما بازنویسی می‌شوند.',
      noPropertyConfigured:
        'هیچ نام ویژگی‌ای برای {missing} پیکربندی نشده است. تنظیمات افزونه را بررسی کنید.',
      previewTitle: 'پیش‌نمایش: یکسان‌سازی تاریخ‌ها',
      noChangeAmbiguous:
        'هنوز چیزی برای تبدیل وجود ندارد. تعداد {ambiguousCount} تاریخ را می‌توان به دو شکل خواند و بدون تغییر مانده‌اند. برای تبدیل آن‌ها در بالا ترتیب روز/ماه را انتخاب کنید.',
      noChangeDefault:
        'هیچ پرونده‌ای نیاز به قالب‌بندی دوباره ندارد. همه تاریخ‌ها از پیش در قالب هدف هستند یا تجزیه نشدند.',
      errorWarningNoChange:
        'تعداد {errorCount} پرونده تاریخ‌هایی دارند که تجزیه نشدند.',
      errorWarningWillSkip:
        'تعداد {errorCount} پرونده تاریخ‌هایی دارند که تجزیه نشدند. این‌ها رد خواهند شد.',
      checkNote:
        'ردیف‌های نشان‌دار [check] را می‌توان به دو شکل خواند. تأیید کنید که تاریخ جدید درست به نظر می‌رسد.',
      rewriteWarning:
        'این کار مقادیر تاریخ موجود را در همان جا بازنویسی می‌کند. قابل بازگشت نیست. ابتدا یک پشتیبان بگیرید.',
      ambiguityName: 'تاریخ‌هایی که می‌توان به دو شکل خواند',
      ambiguityDesc:
        'تعداد {ambiguousCount} تاریخ می‌تواند به‌صورت روز-اول یا ماه-اول باشد (مثلاً 01/05/2024).{detectedHint}',
      detectedHintMonthFirst: ' سیستم شما ماه را اول پیشنهاد می‌دهد.',
      detectedHintDayFirst: ' سیستم شما روز را اول پیشنهاد می‌دهد.',
      ambiguityOptionSkip: 'تاریخ‌های نامشخص را بدون تغییر بگذار',
      ambiguityOptionDmy: 'روز اول (01/05 = روز 1، ماه 5)',
      ambiguityOptionMdy: 'ماه اول (01/05 = ماه 1، روز 5)',
      cellCouldNotRead: '{oldValue} (نتوانست تاریخ را بخواند)',
      cellConversion: '{oldValue} → {newValue}{check}',
      cellNewValue: '{newValue}{check}',
      cellCheckSuffix: ' [check]',
      reformattingDates: 'در حال قالب‌بندی دوباره تاریخ‌ها…',
      reformatStopped: 'قالب‌بندی دوباره متوقف شد.',
      doneWithErrorsSubtitle: 'تعداد پرونده‌های به‌روزشده: {processed}.',
      doneTitle: 'انجام شد! تعداد پرونده‌های به‌روزشده: {processed}.',
    },
    inversions: {
      scanningTitle: 'در حال یافتن تاریخ‌های نامرتب…',
      foundTitle: 'تعداد یادداشت‌های دارای تاریخ‌های نامرتب یافت‌شده: {count}',
      foundSubtitle:
        'این یادداشت‌ها تاریخ آخرین ویرایش زودتر از تاریخ ایجاد دارند. در پایین انتخاب کنید چگونه اصلاح شوند، یا برای بررسی دستی ببندید.',
      noneFound: 'هیچ تاریخ نامرتبی یافت نشد.',
      strategyName: 'نحوه اصلاح',
      strategyDesc: 'انتخاب کنید تاریخ‌ها چگونه اصلاح شوند.',
      strategyOptionDisabled: 'اصلاح نکن (فقط بررسی)',
      strategyOptionCreatedToUpdated:
        'تاریخ ایجاد را برابر تاریخ آخرین ویرایش قرار بده',
      strategyOptionUpdatedToCreated:
        'تاریخ آخرین ویرایش را برابر تاریخ ایجاد قرار بده',
      strategyOptionMaxAll: 'هر دو را روی تازه‌ترین تاریخ قرار بده',
      toleranceNote:
        'تفاوت‌های کمتر از {tolerance} ثانیه نادیده گرفته می‌شوند (در تنظیمات تعیین شده است).',
      columnDelta: 'Δ',
      fixWarning:
        'این کار {count} یادداشت را تغییر می‌دهد. قابل بازگشت نیست. ابتدا یک پشتیبان بگیرید.',
      fixingDates: 'در حال اصلاح تاریخ‌ها…',
      stopped: 'عملیات گروهی متوقف شد.',
      fixedNotice: 'تعداد یادداشت‌های اصلاح‌شده: {processed}.',
      doneWithErrorsSubtitle: 'تعداد یادداشت‌های اصلاح‌شده: {processed}.',
      doneTitle: 'انجام شد! این پنجره را با خیال راحت می‌توانید ببندید.',
    },
    rebuildCache: {
      loadingFiles: 'در حال بارگذاری پرونده‌ها…',
      confirmTitle: 'بازسازی داده‌های تشخیص تغییر برای {count} پرونده',
      confirmSubtitle:
        'این کار اثرانگشت‌های محتوا (هش‌های محتوا) را که برای تشخیص ویرایش‌های واقعی به کار می‌روند دوباره محاسبه می‌کند. یادداشت‌های شما را تغییر نمی‌دهد.',
      rebuilding: 'در حال بازسازی…',
      stopped: 'عملیات گروهی متوقف شد.',
      doneWithErrorsSubtitle: 'تعداد پرونده‌های پردازش‌شده: {processed}.',
      doneTitle: 'انجام شد! این پنجره را با خیال راحت می‌توانید ببندید.',
    },
  },
};
