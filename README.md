<a href="https://ihshamim.github.io/Uttara-University-UUCSE67/"><img src="./campus.svg" width="100%" alt="Uttara University logo and campus · Open the CSE 67 Evening student portal"></a>

<p align="center">
  <a href="https://ihshamim.github.io/Uttara-University-UUCSE67/"><img src="./open-portal.svg" width="222" height="54" alt="Open student portal"></a>
  <a href="https://www.appsheet.com/start/4c016327-ba3c-45d6-abef-1b029d12acb2#view=Main%20Menu"><img src="./open-appsheet.svg" width="222" height="54" alt="AppSheet"></a>
  <a href="https://erp.uttara.ac.bd/"><img src="./open-erp.svg" width="222" height="54" alt="My UU ERP"></a>
</p>

A student-run portal for Uttara University’s **67th evening batch of B.Sc. in Computer Science and Engineering**. Check your class schedule, find a course or reach your advisor in English or বাংলা.

## Academic desk

| Resource | What you’ll find |
| :--- | :--- |
| [Class routine](https://www.appsheet.com/start/4c016327-ba3c-45d6-abef-1b029d12acb2#view=Class%20Routine) | ক্লাসের সময়সূচি |
| [Special notices](https://www.appsheet.com/start/4c016327-ba3c-45d6-abef-1b029d12acb2#view=Notice) | বিশেষ নোটিশ |
| [Courses](https://www.appsheet.com/start/4c016327-ba3c-45d6-abef-1b029d12acb2#view=Courses) | কোর্সের তালিকা |
| [Academic calendar](https://www.appsheet.com/start/4c016327-ba3c-45d6-abef-1b029d12acb2#view=Calender) | একাডেমিক ক্যালেন্ডার |

## People and services

| Directory | Student services |
| :--- | :--- |
| [Students](https://www.appsheet.com/start/4c016327-ba3c-45d6-abef-1b029d12acb2#view=Student%20Details) | [My UU ERP](https://erp.uttara.ac.bd/) |
| [Faculty members](https://www.appsheet.com/start/4c016327-ba3c-45d6-abef-1b029d12acb2#view=Faculty%20Members) | [University website](https://www.uttara.ac.bd/) |
| [Advisors](https://www.appsheet.com/start/4c016327-ba3c-45d6-abef-1b029d12acb2#view=Advisors) | [Telegram for app users](https://t.me/UUCSE67) |
| [Community](https://www.appsheet.com/start/4c016327-ba3c-45d6-abef-1b029d12acb2#view=Community) | [Install on mobile](https://www.appsheet.com/newshortcut/4c016327-ba3c-45d6-abef-1b029d12acb2) |

## Finding a resource

**বাংলা** · সার্চ বক্সে `রুটিন` বা `নোটিশ` লিখুন। শিক্ষক বা উপদেষ্টা খুঁজতে **পরিচিতি** চাপুন। ফোনে অ্যাপ যোগ করতে **সেবা → মোবাইলে ইনস্টল** বেছে নিন।

**English** · Search for `routine` or `notice` in either language. Choose **People** for faculty and advisors or **Services** for ERP and mobile installation.

Use **Preview here** to open AppSheet inside the portal. If sign-in stalls, select **Open in new tab**. Access to individual records depends on your AppSheet account.

<details>
<summary><strong>Development and layout checks</strong></summary>

Serve the repository root with `python -m http.server 8000`. Open [localhost](http://localhost:8000/) or use the [responsive layout check](https://ihshamim.github.io/Uttara-University-UUCSE67/responsive.html) to compare screen sizes. Test both languages, both themes and a search with no matches.

| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Navigation, bilingual labels, search keywords and links |
| [portal.css](portal.css) | Layout, local fonts, themes and reduced-motion styles |
| [portal.js](portal.js) | Search, filters, saved preferences and on-demand preview |
| [campus.svg](campus.svg) | Animated README banner with the university logo and campus photograph |

Keep the AppSheet view ID `Calender` unchanged. Update the asset query strings in the HTML when publishing CSS or JavaScript changes. Keep student records and credentials out of the repository.

</details>

---

[University logo](https://www.uttara.ac.bd/wp-content/uploads/2024/10/UU-New-logo-mobile-version.png) and [campus photograph](https://www.uttara.ac.bd/wp-content/uploads/2025/12/Uttara_University_Iconic_Campus.webp) courtesy of Uttara University.

Maintained by [IH Shamim](https://ihshamim.pro.bd/) · [Credits](CREDITS.txt) · [License](LICENSE)
